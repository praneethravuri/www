"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { THEME_STORAGE_KEY, applyTheme, resolveTheme, storedTheme, systemTheme } from "@/lib/theme";

export function ThemeToggle() {
  useEffect(() => {
    applyTheme(resolveTheme());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (storedTheme()) return;
      applyTheme(systemTheme());
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Switch color theme"
      title="Switch color theme"
      onClick={() => {
        const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Private mode can block storage; the class still updates for this visit.
        }
      }}
    >
      {/* Both icons stay in the server HTML. CSS shows the one that matches the current theme. */}
      <SunIcon className="theme-icon theme-icon-sun" size={16} aria-hidden="true" />
      <MoonIcon className="theme-icon theme-icon-moon" size={16} aria-hidden="true" />
    </button>
  );
}
