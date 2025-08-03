import { useAuthStore, useChatStore, useUserStore } from "../store";
import { EllipsisVertical, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { DEFAULT_IMG } from "../contants";

// sidebar for chat , contains list of users
function ChatSidebar() {
  const authUser = useAuthStore((state) => state.authUser);
  const contacts = useChatStore((state) => state.contacts);
  const getContacts = useChatStore((state) => state.getContacts);
  const isContactsLoading = useChatStore((state) => state.isContactsLoading);
  const selectedContact = useChatStore((state) => state.selectedContact);
  const setSelectedContact = useChatStore((state) => state.setSelectedContact);
  const onlineUsers = useAuthStore((state) => state.onlineUsers);
  const messages = useChatStore((state) => state.messages);
  const [showOnline, setShowOnline] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUser = useMemo(() => {
    let filtered = contacts.filter((user) => user.blocked === false);

    // Filter by online status
    if (showOnline) {
      filtered = filtered.filter((user) => onlineUsers.includes(user._id));
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [contacts, showOnline, searchTerm, onlineUsers]);

  useEffect(() => {
    if (!authUser) return;
    getContacts();
  }, [authUser]);

  const handleContactSelect = (user) => {
    setSelectedContact(user);
  };

  // Get last message for a user
  const getLastMessage = (userId) => {
    // This would ideally come from your backend/store
    // For now, we'll simulate it with the current messages if it's the selected contact
    if (selectedContact?._id === userId && messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.text) {
        return lastMsg.text.length > 30
          ? lastMsg.text.substring(0, 30) + "..."
          : lastMsg.text;
      }
      if (lastMsg.image) {
        return "📷 Photo";
      }
    }
    return "No messages yet";
  };

  // Get last message time
  const getLastMessageTime = (userId) => {
    // This would ideally come from your backend/store
    if (selectedContact?._id === userId && messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      const date = new Date(lastMsg.createdAt);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffMinutes = Math.floor(diffTime / (1000 * 60));
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffMinutes < 1) return "now";
      if (diffMinutes < 60) return `${diffMinutes}m`;
      if (diffHours < 24) return `${diffHours}h`;
      if (diffDays < 7) return `${diffDays}d`;
      return date.toLocaleDateString();
    }
    return "";
  };

  if (isContactsLoading) {
    return (
      <aside className="w-full lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
        <SidebarSkeleton />
        <SidebarSkeleton />
        <SidebarSkeleton />
        <SidebarSkeleton />
      </aside>
    );
  }

  return (
    <aside className="h-full w-full lg:w-72 border-r border-base-300 bg-base-100 lg:bg-base-200 flex flex-col transition-all duration-200">
      {/* Header */}
      <div className="border-b border-base-300 w-full p-3 lg:p-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl lg:text-lg font-bold">Chats</h1>
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">({contacts.length})</span>
            <label className="label hidden lg:flex items-center gap-2">
              <span className="text-xs">Online</span>
              <input
                type="checkbox"
                onChange={(e) => setShowOnline(e.target.checked)}
                className="toggle toggle-success toggle-sm"
              />
            </label>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-base-200 lg:bg-base-100 border border-base-300 focus:outline-none focus:border-primary text-sm"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
        </div>

        {/* Mobile online filter */}
        {/* <div className="lg:hidden mt-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              onChange={(e) => setShowOnline(e.target.checked)}
              className="toggle toggle-success toggle-sm"
            />
            <span>Show online only</span>
          </label>
        </div> */}
      </div>

      {/* Contacts List */}
      <div className="overflow-y-auto w-full flex-1">
        {filteredUser.length === 0 && showOnline && (
          <div className="p-4 text-center text-zinc-500">No online users</div>
        )}

        {filteredUser.length === 0 && searchTerm && !showOnline && (
          <div className="p-4 text-center text-zinc-500">No contacts found</div>
        )}

        {filteredUser.map((user) => (
          <div
            key={user._id}
            onClick={() => handleContactSelect(user)}
            className={`flex items-center gap-3 p-3 lg:p-4 hover:bg-base-200 lg:hover:bg-base-300 cursor-pointer transition-colors group ${
              selectedContact?._id === user._id
                ? "bg-base-200 lg:bg-base-300"
                : ""
            }`}
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="avatar">
                <div className="w-12 lg:w-12 rounded-full">
                  <img
                    src={user.profilePicture || DEFAULT_IMG}
                    alt={user.username}
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Online indicator */}
              {onlineUsers.includes(user._id) && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full status-online"></div>
              )}
            </div>

            {/* User info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-base lg:text-sm truncate">
                  {user.username}
                </h3>
                <span className="text-xs text-base-content/50 flex-shrink-0">
                  {getLastMessageTime(user._id)}
                </span>
              </div>

              {/* Last message preview */}
              <p className="text-xs lg:text-xs text-base-content/60 truncate">
                {getLastMessage(user._id)}
              </p>
            </div>

            {/* Unread message indicator (you can implement this based on your backend) */}
            {/* Uncomment and modify based on your unread message logic */}
            {/* {user.unreadCount > 0 && (
              <div className="flex-shrink-0">
                <span className="badge badge-primary badge-sm">
                  {user.unreadCount}
                </span>
              </div>
            )} */}
          </div>
        ))}
      </div>
    </aside>
  );
}

export default ChatSidebar;
