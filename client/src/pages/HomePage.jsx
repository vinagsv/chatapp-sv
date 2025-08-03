import { useEffect } from "react";
import { useAuthStore, useChatStore } from "../store";
import ChatSidebar from "../components/Sidebar";
import ChatContainer from "../components/chat/ChatContainer";
import NoChatSelected from "../components/chat/NoChatSelected";

function HomePage() {
  const authUser = useAuthStore((state) => state.authUser);
  const selectedContact = useChatStore((state) => state.selectedContact);
  const connectSocket = useAuthStore((state) => state.connectSocket);

  useEffect(() => {
    if (authUser) connectSocket();
  }, [authUser, connectSocket]);

  if (!authUser) {
    return <div>Loading...</div>; // This shouldn't happen due to route protection
  }

  return (
    <div className="h-screen bg-base-200 relative overflow-hidden">
      {/* Main content container */}
      <div
        className={`flex h-full max-w-7xl mx-auto bg-base-100 ${
          // Add top padding only when navbar is visible
          selectedContact && window.innerWidth < 1024 ? "" : "pt-16 lg:pt-16"
        }`}
      >
        {/* Sidebar Container */}
        {/* Mobile: Show sidebar only when no chat selected */}
        {/* Desktop: Always show sidebar */}
        <div
          className={`${
            selectedContact ? "hidden lg:flex" : "flex"
          } flex-col h-full transition-all duration-300 ease-in-out`}
        >
          <ChatSidebar />
        </div>

        {/* Chat Container */}
        {/* Mobile: Show chat only when contact selected */}
        {/* Desktop: Show chat or NoChatSelected */}
        <div
          className={`${
            selectedContact ? "flex" : "hidden lg:flex"
          } flex-1 flex-col h-full transition-all duration-300 ease-in-out`}
        >
          {selectedContact ? (
            <ChatContainer />
          ) : (
            // Only show NoChatSelected on desktop
            <div className="hidden lg:flex flex-1">
              <NoChatSelected />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
