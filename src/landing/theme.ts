export type Theme = "light" | "dark";

const KEY = "ankit-theme";

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#100f0d" : "#f3f0ea");
  if (!persist) return;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode can refuse storage */
  }
}
