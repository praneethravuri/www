export const THEME_STORAGE_KEY = "theme";
export const THEME_LIGHT_COLOR = "#fdfdfc";
export const THEME_DARK_COLOR = "#161513";

export type ThemeName = "light" | "dark";

export function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  const dark = theme === "dark";
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.style.colorScheme = theme;
  const color = dark ? THEME_DARK_COLOR : THEME_LIGHT_COLOR;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
    meta.removeAttribute("media");
  });
}

export function storedTheme(): ThemeName | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function systemTheme(): ThemeName {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function resolveTheme(): ThemeName {
  return storedTheme() ?? systemTheme();
}

/** Runs before first paint so the stored or system theme is already on <html>. */
export const THEME_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=localStorage.getItem(k);var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.classList.toggle("light",!d);r.style.colorScheme=d?"dark":"light";var c=d?${JSON.stringify(THEME_DARK_COLOR)}:${JSON.stringify(THEME_LIGHT_COLOR)};var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++){m[i].setAttribute("content",c);m[i].removeAttribute("media");}}catch(e){}})();`;
