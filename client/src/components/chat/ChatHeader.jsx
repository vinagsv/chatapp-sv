import { ArrowLeft, MoreVertical, Phone, Video } from "lucide-react";
import { useAuthStore, useChatStore } from "../../store";
import { DEFAULT_IMG } from "../../contants";
import { useState, useEffect } from "react";

const ChatHeader = () => {
  const selectedContact = useChatStore((state) => state.selectedContact);
  const setSelectedContact = useChatStore((state) => state.setSelectedContact);
  const { onlineUsers } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);
  const [lastSeen, setLastSeen] = useState("");

  const isOnline = onlineUsers.includes(selectedContact._id);

  // Calculate last seen (you'll need to implement this based on your backend)
  useEffect(() => {
    if (!isOnline && selectedContact.lastSeen) {
      const lastSeenDate = new Date(selectedContact.lastSeen);
      const now = new Date();
      const diffInMinutes = Math.floor((now - lastSeenDate) / (1000 * 60));

      if (diffInMinutes < 1) {
        setLastSeen("just now");
      } else if (diffInMinutes < 60) {
        setLastSeen(`${diffInMinutes} minutes ago`);
      } else if (diffInMinutes < 1440) {
        const hours = Math.floor(diffInMinutes / 60);
        setLastSeen(`${hours} hour${hours > 1 ? "s" : ""} ago`);
      } else {
        const days = Math.floor(diffInMinutes / 1440);
        setLastSeen(`${days} day${days > 1 ? "s" : ""} ago`);
      }
    }
  }, [isOnline, selectedContact.lastSeen]);

  const handleBackClick = () => {
    // On mobile, go back to contacts list
    if (window.innerWidth < 1024) {
      setSelectedContact(null);
    }
  };

  const handleMenuToggle = () => {
    setShowMenu(!showMenu);
  };

  const handleChangeBackground = () => {
    // Implement background change functionality
    const backgrounds = [
      "/chat-bg-1.jpg",
      "/chat-bg-2.jpg",
      "/chat-bg-3.jpg",
      "/chat-bg-default.jpg",
    ];

    // You can implement a modal or cycle through backgrounds
    console.log("Change background functionality");
    setShowMenu(false);
  };

  const handleViewContact = () => {
    // Navigate to contact profile
    console.log("View contact profile");
    setShowMenu(false);
  };

  const handleClearChat = () => {
    // Implement clear chat functionality
    console.log("Clear chat");
    setShowMenu(false);
  };

  return (
    <div className="p-3 lg:p-1 border-b border-base-300 bg-base-100 relative z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Back button - only visible on mobile */}
          <button
            onClick={handleBackClick}
            className="lg:hidden p-1 hover:bg-base-200 rounded-full"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          {/* Avatar - NO GREEN BUBBLE INSIDE */}
          <div className="avatar">
            <div className="size-10 lg:size-10 rounded-full">
              <img
                src={selectedContact.profilePicture || DEFAULT_IMG}
                alt={selectedContact.username}
                className="rounded-full"
              />
              {/* Removed the online indicator from here */}
            </div>
          </div>

          {/* User info */}
          <div className="flex-1">
            <h3 className="font-medium text-base lg:text-lg">
              {selectedContact.username}
            </h3>
            <p className="text-xs lg:text-sm text-base-content/70">
              {isOnline ? (
                <span className="text-green-500 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Online
                </span>
              ) : (
                <span>last seen {lastSeen}</span>
              )}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          {/* Video call button - hide on mobile */}
          <button className="hidden lg:block p-2 hover:bg-base-200 rounded-full">
            <Video className="w-5 h-5" />
          </button>

          {/* Voice call button - hide on mobile */}
          <button className="hidden lg:block p-2 hover:bg-base-200 rounded-full">
            <Phone className="w-5 h-5" />
          </button>

          {/* Menu button */}
          <div className="relative">
            <button
              onClick={handleMenuToggle}
              className="p-2 hover:bg-base-200 rounded-full"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {/* Dropdown menu */}
            {showMenu && (
              <div className="absolute right-0 top-12 w-48 bg-base-100 border border-base-300 rounded-lg shadow-lg py-2 z-20">
                <button
                  onClick={handleViewContact}
                  className="w-full text-left px-4 py-2 hover:bg-base-200 text-sm"
                >
                  View contact
                </button>
                <button
                  onClick={handleChangeBackground}
                  className="w-full text-left px-4 py-2 hover:bg-base-200 text-sm"
                >
                  Change wallpaper
                </button>
                <button
                  onClick={handleClearChat}
                  className="w-full text-left px-4 py-2 hover:bg-base-200 text-sm text-error"
                >
                  Clear chat
                </button>
              </div>
            )}
          </div>

          {/* Close button - only on desktop */}
          <button
            onClick={() => setSelectedContact(null)}
            className="hidden lg:block p-1 hover:bg-base-200 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Overlay to close menu when clicking outside */}
      {showMenu && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
};

export default ChatHeader;
