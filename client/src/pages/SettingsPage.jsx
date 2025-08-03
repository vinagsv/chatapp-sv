import { THEMES } from "../contants/themes";
import { usePreferenceStore } from "../store";
import { Send, Check, Palette, Leaf, Moon } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going? 😊", isSent: false },
  {
    id: 2,
    content: "I'm doing great! Just working on some new features.",
    isSent: true,
  },
  {
    id: 3,
    content: "That sounds exciting! Can't wait to see what you've built.",
    isSent: false,
  },
  {
    id: 4,
    content: "Thanks! I think you'll love the new theme options 🎨",
    isSent: true,
  },
];

// Only using real DaisyUI themes - categorized properly
const THEME_CATEGORIES = {
  popular: ["light", "dark", "emerald", "forest", "garden", "corporate"],
  greenAndNature: ["emerald", "forest", "garden", "retro", "nord"], // These have green/nature elements
  dark: [
    "dark",
    "dracula",
    "synthwave",
    "cyberpunk",
    "luxury",
    "night",
    "coffee",
    "black",
    "dim",
    "business",
  ],
  colorful: [
    "cupcake",
    "bumblebee",
    "valentine",
    "halloween",
    "pastel",
    "fantasy",
    "sunset",
    "autumn",
  ],
  minimal: ["wireframe", "lofi", "corporate", "winter", "acid"],
  special: ["aqua", "lemonade", "cmyk"],
};

const SettingsPage = () => {
  const theme = usePreferenceStore((state) => state.theme);
  const setTheme = usePreferenceStore((state) => state.setTheme);

  const ThemeButton = ({ themeName, isSelected }) => (
    <button
      className={`
                group relative flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 
                ${
                  isSelected
                    ? "bg-primary/10 ring-2 ring-primary shadow-lg scale-105"
                    : "bg-base-200/50 hover:bg-base-200 hover:scale-102 active:scale-95"
                }
                touch-manipulation min-h-[80px]
            `}
      onClick={() => setTheme(themeName)}
    >
      {/* Theme Preview */}
      <div
        className={`relative h-10 w-full rounded-lg overflow-hidden shadow-md ${
          isSelected ? "ring-1 ring-primary/30" : ""
        }`}
        data-theme={themeName}
      >
        <div className="absolute inset-0 grid grid-cols-4 gap-0.5 p-1">
          <div className="rounded-sm bg-primary"></div>
          <div className="rounded-sm bg-secondary"></div>
          <div className="rounded-sm bg-accent"></div>
          <div className="rounded-sm bg-neutral"></div>
        </div>
        {/* Selection indicator */}
        {isSelected && (
          <div className="absolute top-1 right-1 bg-primary text-primary-content rounded-full p-1">
            <Check size={10} />
          </div>
        )}
      </div>

      {/* Theme Name */}
      <span
        className={`text-xs font-medium truncate w-full text-center transition-colors ${
          isSelected ? "text-primary font-semibold" : "text-base-content/80"
        }`}
      >
        {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
      </span>
    </button>
  );

  const ThemeSection = ({ title, themes, icon: Icon, description }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Icon size={20} className="text-primary" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-base-content">{title}</h3>
          {description && (
            <p className="text-sm text-base-content/60">{description}</p>
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {themes.map((themeName) => (
          <ThemeButton
            key={themeName}
            themeName={themeName}
            isSelected={theme === themeName}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-6 pt-20 max-w-7xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Palette className="text-primary" size={28} />
              <h1 className="text-3xl sm:text-4xl font-bold">Themes</h1>
            </div>
            <p className="text-base-content/70 max-w-lg mx-auto text-lg">
              Choose a theme that matches your style and mood
            </p>
          </div>

          {/* Popular Themes */}
          <ThemeSection
            title="Popular Choices"
            themes={THEME_CATEGORIES.popular}
            icon={Palette}
            description="Most loved themes by our users"
          />

          {/* Green & Nature Themes */}
          <ThemeSection
            title="Green & Nature"
            themes={THEME_CATEGORIES.greenAndNature}
            icon={Leaf}
            description="Themes with green colors and natural vibes"
          />

          {/* Dark Themes */}
          <ThemeSection
            title="Dark Collection"
            themes={THEME_CATEGORIES.dark}
            icon={Moon}
            description="Perfect for night time and low-light environments"
          />

          {/* Colorful Themes */}
          <ThemeSection
            title="Colorful & Vibrant"
            themes={THEME_CATEGORIES.colorful}
            icon={() => (
              <div className="w-5 h-5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full"></div>
            )}
            description="Bright and cheerful themes"
          />

          {/* Minimal Themes */}
          <ThemeSection
            title="Minimal & Clean"
            themes={THEME_CATEGORIES.minimal}
            icon={() => (
              <div className="w-5 h-5 border-2 border-base-content/50 rounded-full"></div>
            )}
            description="Simple and professional looks"
          />

          {/* Special Themes */}
          <ThemeSection
            title="Special Collection"
            themes={THEME_CATEGORIES.special}
            icon={() => (
              <div className="w-5 h-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
            )}
            description="Unique and artistic themes"
          />

          {/* Enhanced Preview Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-accent rounded-full"></div>
              <h3 className="text-xl font-semibold">Live Preview</h3>
            </div>

            <div className="bg-base-200/30 rounded-2xl p-4 sm:p-6 shadow-lg">
              <div className="max-w-md mx-auto">
                {/* Mock Chat UI */}
                <div className="bg-base-100 rounded-2xl shadow-xl overflow-hidden border border-base-300">
                  {/* Chat Header */}
                  <div className="px-4 py-4 bg-base-200 border-b border-base-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-content font-bold text-sm">
                        S
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm">suvi 🌹</h3>
                        <p className="text-xs text-base-content/60 flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          Online
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <div className="p-4 space-y-3 min-h-[280px] max-h-[280px] overflow-y-auto bg-base-100">
                    {PREVIEW_MESSAGES.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.isSent ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`
                                                        max-w-[85%] rounded-2xl px-4 py-3 shadow-sm
                                                        ${
                                                          message.isSent
                                                            ? "bg-primary text-primary-content rounded-br-md"
                                                            : "bg-base-200 text-base-content rounded-bl-md"
                                                        }
                                                    `}
                        >
                          <p className="text-sm leading-relaxed">
                            {message.content}
                          </p>
                          <p
                            className={`
                                                            text-[10px] mt-1.5 text-right
                                                            ${
                                                              message.isSent
                                                                ? "text-primary-content/70"
                                                                : "text-base-content/50"
                                                            }
                                                        `}
                          >
                            {message.isSent ? "8:12 PM ✓✓" : "8:11 PM"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <div className="p-4 bg-base-200/50 border-t border-base-300">
                    <div className="flex gap-3 items-end">
                      <input
                        type="text"
                        className="input input-bordered flex-1 text-sm h-12 bg-base-100 border-base-300 focus:border-primary rounded-full"
                        placeholder="Type a message..."
                        value="This theme looks amazing! 🎨"
                        readOnly
                      />
                      <button className="btn btn-primary btn-circle h-12 w-12">
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Current Theme Info */}
          <div className="text-center p-6 bg-primary/5 rounded-2xl border border-primary/20">
            <p className="text-base text-base-content/70 mb-2">
              Currently using
            </p>
            <p className="text-2xl font-bold text-primary capitalize">
              {theme} Theme
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
