"use client";

import { useEffect } from "react";

const THEME_KEY = "log-pose-theme";

export function ThemeToggle() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_KEY);
    if (savedTheme === "light") {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  const toggleTheme = () => {
    const isLight = document.documentElement.dataset.theme === "light";
    const nextTheme = isLight ? "dark" : "light";

    if (nextTheme === "light") {
      document.documentElement.dataset.theme = "light";
    } else {
      delete document.documentElement.dataset.theme;
    }

    window.localStorage.setItem(THEME_KEY, nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="lp-focus inline-flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-white/20 hover:bg-white/5"
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
    >
      <span aria-hidden="true" className="text-sm leading-none">
        <span className="dark:hidden">☀</span>
        <span className="hidden dark:inline">◐</span>
      </span>
      <span className="hidden sm:inline">Theme</span>
    </button>
  );
}