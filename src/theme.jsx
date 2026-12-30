import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Themes the toggle cycles through, in order. To add one: define a
// [data-theme="<id>"] block of variables in index.css, then list it here.
// `canvas` is the page background, used for the mobile browser's toolbar colour.
export const THEMES = [
  { id: "dark", label: "Dark", canvas: "#012624", Icon: Moon },
  { id: "light", label: "Light", canvas: "#f2f7f6", Icon: Sun },
];

const STORAGE_KEY = "theme";
const DEFAULT_THEME = "dark";
export const THEME_EVENT = "themechange";

export function getTheme() {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const current = document.documentElement.getAttribute("data-theme");
  return THEMES.some((t) => t.id === current) ? current : DEFAULT_THEME;
}

export function setTheme(id) {
  const theme = THEMES.find((t) => t.id === id) || THEMES[0];
  const root = document.documentElement;

  // Cross-fade colours for a moment instead of snapping.
  root.classList.add("theme-switching");
  window.setTimeout(() => root.classList.remove("theme-switching"), 500);

  root.setAttribute("data-theme", theme.id);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.canvas);

  try {
    window.localStorage.setItem(STORAGE_KEY, theme.id);
  } catch (err) {
    // Private browsing or blocked storage: the choice just won't be remembered.
  }

  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme.id }));
}

export function useTheme() {
  const [theme, setThemeState] = useState(getTheme);

  useEffect(() => {
    const onChange = () => setThemeState(getTheme());
    onChange();
    window.addEventListener(THEME_EVENT, onChange);
    return () => window.removeEventListener(THEME_EVENT, onChange);
  }, []);

  return theme;
}

// Button that switches to the next theme in THEMES. It shows the icon of the
// theme you would switch to.
export function ThemeToggle({ className = "" }) {
  const theme = useTheme();
  const index = Math.max(0, THEMES.findIndex((t) => t.id === theme));
  const next = THEMES[(index + 1) % THEMES.length];
  const NextIcon = next.Icon;

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={() => setTheme(next.id)}
      aria-label={`Switch to ${next.label.toLowerCase()} theme`}
      title={`Switch to ${next.label.toLowerCase()} theme`}
    >
      <NextIcon size={17} strokeWidth={2} />
    </button>
  );
}
