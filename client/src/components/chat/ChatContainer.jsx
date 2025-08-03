import { useEffect, useMemo, useRef, useState } from "react";
import { useAuthStore, useChatStore } from "../../store";
import ChatHeader from "../chat/ChatHeader";
import MessageInput from "../chat/MessageInput";
import MessageSkeleton from "../skeletons/MessageSkeleton";
import { DEFAULT_IMG } from "../../contants";
import { FormatDate } from "../../lib/utils";
import { Reply } from "lucide-react";

function ChatContainer() {
  const authUser = useAuthStore((state) => state.authUser);
  const selectedContact = useChatStore((state) => state.selectedContact);
  const getMessages = useChatStore((state) => state.getMessages);
  const isChatLoading = useChatStore((state) => state.isChatLoading);
  const messages = useChatStore((state) => state.messages);
  const subscribeToNewMessage = useChatStore(
    (state) => state.subscribeToNewMessage
  );
  const unSubscribeToNewMessage = useChatStore(
    (state) => state.unSubscribeToNewMessage
  );

  const scrollRef = useRef(null);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // change the title of the page
  useEffect(() => {
    if (!selectedContact) return;
    document.title = `${selectedContact.username}`;
    return () => (document.title = "Chat");
  }, [selectedContact]);

  useEffect(() => {
    if (!selectedContact) return;
    getMessages(selectedContact._id);
    subscribeToNewMessage();

    return () => unSubscribeToNewMessage();
  }, [
    selectedContact,
    getMessages,
    subscribeToNewMessage,
    unSubscribeToNewMessage,
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const receiverImg = useMemo(() => {
    return selectedContact?.profilePicture || DEFAULT_IMG;
  }, [selectedContact]);

  const handleMessageClick = (messageId) => {
    setSelectedMessage(selectedMessage === messageId ? null : messageId);
  };

  const handleReply = (message) => {
    // Future implementation for reply feature
    console.log("Reply to message:", message);
  };

  if (isChatLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto h-screen">
        <ChatHeader />
        <MessageSkeleton size={6} />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-auto relative h-screen lg:h-auto">
      <ChatHeader />

      <div
        ref={scrollRef}
        className="flex-1 overflow-auto p-2 lg:p-4 mb-16 lg:mb-10 space-y-2 lg:space-y-4"
        style={{
          backgroundImage: `url('/chat-bg.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {messages.map((msg) => (
          <div key={msg._id} className="relative">
            <div
              className={`chat ${
                msg.senderId === authUser._id ? "chat-end" : "chat-start"
              } pb-2 lg:pb-4 cursor-pointer`}
              onClick={() => handleMessageClick(msg._id)}
            >
              {/* Only show avatar for received messages (left side) */}
              {msg.senderId !== authUser._id && (
                <div className="chat-image avatar">
                  <div className="w-7 h-7 lg:w-10 lg:h-10 rounded-full">
                    <img alt="user" src={receiverImg} />
                  </div>
                </div>
              )}

              {/* Show date/time only when message is selected */}
              {selectedMessage === msg._id && (
                <div className="chat-header text-xs opacity-70 mb-1">
                  {FormatDate(msg.createdAt)}
                </div>
              )}

              {/* MESSAGE BUBBLE - CUSTOMIZE THIS SECTION */}
              <div
                className={`chat-bubble flex-col ${
                  msg.senderId === authUser._id
                    ? "chat-bubble-primary"
                    : "bg-base-200"
                } rounded-2xl shadow-sm max-w-[280px] lg:max-w-none relative`}
              >
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="attachment"
                    className="max-w-full w-auto h-auto rounded-lg mb-2"
                    style={{ maxHeight: "300px", objectFit: "cover" }}
                  />
                )}
                {msg.text && (
                  <p className="text-sm lg:text-base leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>
                )}
              </div>
            </div>

            {/* Reply button - shown when message is selected */}
            {selectedMessage === msg._id && (
              <div
                className={`absolute top-full ${
                  msg.senderId === authUser._id ? "right-0" : "left-0"
                } mt-1 z-10`}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReply(msg);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-base-100 hover:bg-base-200 rounded-full shadow-lg border border-base-300 text-xs transition-colors"
                >
                  <Reply className="w-3 h-3" />
                  Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <MessageInput />
    </div>
  );
}

export default ChatContainer;
