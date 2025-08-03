import { Image, Send, X, Smile, Paperclip } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useChatStore } from "../../store";

function MessageInput() {
  const sendMessage = useChatStore((state) => state.sendMessage);
  const isSendingMessage = useChatStore((state) => state.isSendingMessage);

  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const imageInputRef = useRef(null);

  // send message on enter (only on desktop)
  const handleKeyDown = (e) => {
    // Only on desktop (lg and above)
    if (window.innerWidth >= 1024 && e.key === "Enter" && text.trim()) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const handleImageSelect = (e) => {
    const file = imageInputRef.current.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    let message = {};
    if (text) message.text = text;
    if (imagePreview) message.image = imagePreview;

    try {
      await sendMessage(message);
      // clear input
      setText("");
      setImagePreview(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to send message");
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  return (
    <div className="fixed lg:absolute bottom-0 left-0 right-0 px-3 py-2 lg:p-4 w-full flex-none bg-base-100/95 lg:bg-base-200/70 lg:backdrop-blur-2xl border-t border-base-300">
      {/* image preview */}
      {imagePreview && (
        <div className="absolute bottom-full left-3 mb-2">
          <div className="relative w-20 h-20 lg:w-32 lg:h-32 bg-white rounded-xl overflow-hidden shadow-lg">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <button
              className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black/80 transition-colors"
              onClick={removeImage}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Attachment button - mobile only */}
        <button
          className="lg:hidden p-2 text-primary hover:text-primary/80 transition-colors"
          onClick={() => imageInputRef.current?.click()}
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* message input */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Type a message"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full px-4 py-2.5 lg:py-2 rounded-full lg:rounded-lg bg-base-200 lg:bg-base-100 border-0 lg:border lg:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-xs lg:text-base placeholder:text-xs lg:placeholder:text-sm placeholder:text-base-content/60"
            style={{ fontSize: "12px" }}
          />

          {/* Emoji button - mobile */}
          <button className="lg:hidden absolute right-3 top-1/2 transform -translate-y-1/2 text-base-content/60 hover:text-primary transition-colors">
            <Smile className="w-4 h-4" />
          </button>
        </div>

        {/* Image button - desktop only */}
        <button
          className={`hidden lg:flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors ${
            imagePreview ? "hidden" : ""
          }`}
          onClick={() => imageInputRef.current?.click()}
        >
          <Image className="w-5 h-5" />
        </button>

        {/* Send button */}
        <button
          className={`flex items-center justify-center w-10 h-10 lg:w-10 lg:h-10 rounded-full lg:rounded-lg text-white transition-all ${
            (!text.trim() && !imagePreview) || isSendingMessage
              ? "bg-base-300 cursor-not-allowed"
              : "bg-primary hover:bg-primary/90 active:scale-95"
          }`}
          onClick={handleSendMessage}
          disabled={(!text.trim() && !imagePreview) || isSendingMessage}
        >
          <Send className="w-4 h-4 lg:w-5 lg:h-5" />
        </button>

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
          ref={imageInputRef}
        />
      </div>
    </div>
  );
}

export default MessageInput;
