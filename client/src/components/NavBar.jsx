import {
  Pause,
  Play,
  User,
  LogOut,
  Palette,
  Menu,
  X,
  Handshake,
  UserPlus,
  UserMinus,
} from "lucide-react";
import usePreference from "../store/usePreference";
import { Logo } from "./ui/Logo";
import { useAuthStore, useChatStore } from "../store";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function NavBar() {
  const AuthUser = useAuthStore((state) => state.authUser);
  const logout = useAuthStore((state) => state.logout);
  const toggleParticle = usePreference((state) => state.toggleParticle);
  const selectedContact = useChatStore((state) => state.selectedContact);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  const navigate = useNavigate();
  const location = useLocation();

  // Update mobile state on window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setShowMobileMenu(false); // Close mobile menu on desktop
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("resize-navbar", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("resize-navbar", handleResize);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setShowMobileMenu(false);
  }, [location.pathname]);

  // Don't render navbar on mobile when chat is selected and on home page
  if (isMobile && selectedContact && location.pathname === "/") {
    return null;
  }

  const handleMenuAction = (action) => {
    setShowMobileMenu(false);
    // Small delay to let menu close before opening modal
    setTimeout(() => {
      if (action === "requests") {
        document.getElementById("requests-modal")?.showModal();
      } else if (action === "add-contact") {
        document.getElementById("new-contact")?.showModal();
      } else if (action === "blocked") {
        document.getElementById("blocked-modal")?.showModal();
      }
    }, 100);
  };

  return (
    <>
      <div className="navbar fixed top-0 left-0 right-0 z-50 gap-2 bg-base-100/95 lg:bg-base-300/70 backdrop-blur-sm border-b lg:border-b-0 border-base-300 safe-area-top">
        {/* Mobile menu button - Left */}
        <div className="navbar-start lg:hidden">
          <button
            className="btn btn-ghost btn-circle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Logo - Desktop */}
        <div className="navbar-start hidden lg:flex flex-1 gap-2 items-center justify-baseline">
          <Logo onClick={() => navigate("/")} />
          <span
            className="font-bold text-2xl text-primary hover:cursor-pointer"
            onClick={() => navigate("/")}
          >
            <span className="hidden sm:inline">Chat</span>
          </span>
        </div>

        {/* Logo - Mobile (centered) */}
        <div className="navbar-center lg:hidden">
          <Logo onClick={() => navigate("/")} />
          <span
            className="font-bold text-xl text-primary hover:cursor-pointer ml-2"
            onClick={() => navigate("/")}
          >
            Chat
          </span>
        </div>

        {/* Desktop buttons */}
        <div className="navbar-end hidden lg:flex gap-2">
          {/* particle play and pause */}
          {!AuthUser && (
            <div className="flex-none mr-5">
              <label
                title="toggle particles"
                className="swap swap-rotate hover:cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="theme-controller"
                  onClick={toggleParticle}
                />
                <Play className="swap-on size-8 text-primary fill-primary" />
                <Pause className="swap-off size-8 text-primary fill-primary" />
              </label>
            </div>
          )}

          {/* Contact management buttons - Desktop only */}
          {AuthUser && (
            <>
              <button
                title="Contact requests"
                className="btn btn-primary btn-soft rounded-md relative"
                onClick={() => handleMenuAction("requests")}
              >
                <Handshake className="size-5" />
                <span className="hidden xl:inline">Requests</span>
                {AuthUser?.requests?.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-success text-success-content rounded-full text-xs flex items-center justify-center">
                    {AuthUser.requests.length}
                  </span>
                )}
              </button>

              <button
                title="Add new contact"
                className="btn btn-primary btn-soft rounded-md"
                onClick={() => handleMenuAction("add-contact")}
              >
                <UserPlus className="size-5" />
                <span className="hidden xl:inline">Add</span>
              </button>

              <button
                title="Blocked contacts"
                className="btn btn-primary btn-soft rounded-md hover:btn-error"
                onClick={() => handleMenuAction("blocked")}
              >
                <UserMinus className="size-5" />
                <span className="hidden xl:inline">Blocked</span>
              </button>
            </>
          )}

          {/* themes */}
          <button
            title="change theme"
            className="btn btn-primary btn-soft rounded-md"
            onClick={() => navigate("/settings")}
          >
            <Palette className="size-5" />
            <span className="hidden sm:inline">themes</span>
          </button>

          {/* profile */}
          {AuthUser && (
            <button
              title="show profile"
              onClick={() => navigate("/profile")}
              className="btn btn-primary btn-soft rounded-md"
            >
              <User className="size-5" />
              <span className="hidden sm:inline">profile</span>
            </button>
          )}

          {/* logout */}
          {AuthUser && (
            <button
              title="logout"
              onClick={logout}
              className="btn btn-primary hover:btn-error btn-soft rounded-md"
            >
              <LogOut className="size-5" />
              <span className="hidden sm:inline">logout</span>
            </button>
          )}
        </div>

        {/* Mobile menu indicator - Right */}
        <div className="navbar-end lg:hidden">
          {AuthUser?.requests?.length > 0 && (
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          )}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {showMobileMenu && (
        <div className="fixed top-16 left-0 right-0 bg-base-100/95 backdrop-blur-md border-b border-base-300 lg:hidden z-40 safe-area-top">
          <div className="flex flex-col p-4 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {/* Current page indicator */}
            <div className="text-xs text-base-content/60 uppercase tracking-wide border-b border-base-300 pb-2">
              {location.pathname === "/"
                ? "Chat"
                : location.pathname === "/profile"
                ? "Profile"
                : location.pathname === "/settings"
                ? "Settings"
                : "Menu"}
            </div>

            {/* Navigation items */}
            <button
              className={`btn btn-ghost justify-start ${
                location.pathname === "/" ? "btn-active" : ""
              }`}
              onClick={() => {
                navigate("/");
                setShowMobileMenu(false);
              }}
            >
              <span>💬</span>
              <span>Chat</span>
            </button>

            {/* Contact Management Section */}
            {AuthUser && (
              <div className="space-y-2">
                <div className="text-xs text-base-content/60 uppercase tracking-wide pt-2">
                  Contacts
                </div>

                <button
                  className="btn btn-ghost justify-start w-full"
                  onClick={() => handleMenuAction("requests")}
                >
                  <Handshake className="w-5 h-5" />
                  <span>Requests</span>
                  {AuthUser?.requests?.length > 0 && (
                    <span className="badge badge-success badge-sm ml-auto">
                      {AuthUser.requests.length}
                    </span>
                  )}
                </button>

                <button
                  className="btn btn-ghost justify-start w-full"
                  onClick={() => handleMenuAction("add-contact")}
                >
                  <UserPlus className="w-5 h-5" />
                  <span>Add Contact</span>
                </button>

                <button
                  className="btn btn-ghost justify-start w-full hover:btn-error"
                  onClick={() => handleMenuAction("blocked")}
                >
                  <UserMinus className="w-5 h-5" />
                  <span>Blocked Contacts</span>
                </button>
              </div>
            )}

            {/* App Settings Section */}
            <div className="space-y-2">
              <div className="text-xs text-base-content/60 uppercase tracking-wide pt-2 border-t border-base-300">
                Settings
              </div>

              {/* particle toggle - mobile */}
              {!AuthUser && (
                <div className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                  <span className="text-sm">Particles</span>
                  <label className="cursor-pointer">
                    <input
                      type="checkbox"
                      className="toggle toggle-primary toggle-sm"
                      onClick={toggleParticle}
                    />
                  </label>
                </div>
              )}

              {/* themes - mobile */}
              <button
                className={`btn btn-ghost justify-start w-full ${
                  location.pathname === "/settings" ? "btn-active" : ""
                }`}
                onClick={() => {
                  navigate("/settings");
                  setShowMobileMenu(false);
                }}
              >
                <Palette className="w-5 h-5" />
                <span>Themes</span>
              </button>

              {/* profile - mobile */}
              {AuthUser && (
                <button
                  className={`btn btn-ghost justify-start w-full ${
                    location.pathname === "/profile" ? "btn-active" : ""
                  }`}
                  onClick={() => {
                    navigate("/profile");
                    setShowMobileMenu(false);
                  }}
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </button>
              )}
            </div>

            {/* logout - mobile */}
            {AuthUser && (
              <div className="pt-3 border-t border-base-300 mt-3">
                <button
                  onClick={() => {
                    logout();
                    setShowMobileMenu(false);
                  }}
                  className="btn btn-error btn-soft justify-start w-full"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Overlay to close mobile menu */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 bg-black/20 lg:hidden z-30 mobile-menu-overlay"
          onClick={() => setShowMobileMenu(false)}
          style={{ top: "64px" }} // Start below navbar
        />
      )}
    </>
  );
}

export default NavBar;
