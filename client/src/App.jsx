import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import "./index.css";
import {
  HomePage,
  LoginPage,
  ProfilePage,
  SettingsPage,
  SignUpPage,
} from "./pages";
import { useAuthStore, useChatStore, usePreferenceStore } from "./store";
import MyToaster from "./components/Toaster";
import NewContactModel from "./components/modals/NewContactModal";
import RequestsModal from "./components/modals/RequestsModal";
import BlockedModal from "./components/modals/BlockedModal";

function App() {
  const { authUser, isCheckingAuth, checkAuth } = useAuthStore();
  const { selectedContact } = useChatStore();
  const initTheme = usePreferenceStore((state) => state.initTheme);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();

  // Check if we should show navbar
  const shouldShowNavbar = () => {
    // Always show on desktop
    if (window.innerWidth >= 1024) return true;

    // On mobile, hide navbar only when on home page and chat is selected
    if (location.pathname === "/" && selectedContact) return false;

    // Show navbar on all other pages and when no chat is selected
    return true;
  };

  useEffect(() => {
    if (!isOnline) {
      toast.error("You are offline");
    }
    const handleOnline = () => {
      setIsOnline(true);
      toast.success("You are online");
    };
    const handleOffline = () => {
      setIsOnline(false);
      toast.error("You are offline");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [isOnline]);

  useEffect(() => {
    checkAuth();
    initTheme();
  }, [checkAuth, initTheme]);

  // Listen for window resize to update navbar visibility
  useEffect(() => {
    const handleResize = () => {
      // Force re-render when window size changes
      window.dispatchEvent(new Event("resize-navbar"));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isCheckingAuth && !authUser) {
    return (
      <div className="flex items-center justify-center h-screen transition-colors">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Conditionally render NavBar based on mobile/desktop and chat state */}
      {shouldShowNavbar() && <NavBar />}

      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to={"/login"} />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignUpPage /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route
          path="/settings"
          element={authUser ? <SettingsPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>

      {/* Modals - these should always be available */}
      <BlockedModal />
      <RequestsModal />
      <NewContactModel />
      <MyToaster />
    </div>
  );
}

export default App;
