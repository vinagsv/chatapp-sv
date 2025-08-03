import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Parti from "../components/ui/Particles";
import { useAuthStore } from "../store";
import usePreference from "../store/usePreference";

function LoginPage() {
  const particle = usePreference((state) => state.particle);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const validate = () => {
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!formData.password.trim()) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");
    return true;
  };

  const login = useAuthStore((state) => state.login);
  const isLoggingIn = useAuthStore((state) => state.isLoggingIn);
  const handleSubmit = (e) => {
    e.preventDefault();
    const success = validate();
    if (success) login(formData);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      {/* Particle js */}
      {particle && <Parti />}

      {/* Main Content - login Card */}
      <main className="card w-full max-w-sm sm:max-w-md shadow-lg bg-base-300/30 backdrop-blur-sm z-10">
        <form
          className="card-body p-6 sm:p-8 space-y-6"
          onSubmit={handleSubmit}
        >
          <h1 className="card-title text-2xl sm:text-3xl font-bold mb-4 justify-center text-center">
            Login
          </h1>

          {/* Email Input */}
          <div className="form-control">
            <label className="label sr-only" htmlFor="email">
              Email
            </label>
            <label
              htmlFor="email"
              className="input input-ghost w-full border-primary/40 rounded-md flex items-center gap-3 h-12 sm:h-14"
            >
              <Mail className="size-5 text-base-content/40 flex-shrink-0" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter your email"
                className="flex-1 text-base"
                required
                autoComplete="email"
              />
            </label>
          </div>

          {/* Password Input */}
          <div className="form-control">
            <label className="label sr-only" htmlFor="password">
              Password
            </label>
            <label
              htmlFor="password"
              className="input input-ghost w-full border-primary/40 rounded-md flex items-center gap-3 h-12 sm:h-14"
            >
              <Lock className="size-5 text-base-content/40 flex-shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Enter your password"
                className="flex-1 text-base"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="flex-shrink-0 p-1 -m-1 touch-manipulation"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="size-5 text-base-content/40" />
                ) : (
                  <Eye className="size-5 text-base-content/40" />
                )}
              </button>
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn btn-soft btn-primary w-full rounded-md h-12 sm:h-14 text-base touch-manipulation"
            disabled={isLoggingIn}
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="size-5 animate-spin mr-2" />
                Logging in...
              </>
            ) : (
              "Log in"
            )}
          </button>
        </form>

        {/* Signup Link */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8">
          <p className="text-center text-sm sm:text-base text-base-content/70">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="link link-primary font-medium touch-manipulation inline-block py-1"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
