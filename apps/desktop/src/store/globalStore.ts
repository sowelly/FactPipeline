import { create } from "zustand";

type Theme = "light" | "dark";

type GlobalState = {
  theme: Theme;
  toggleTheme: () => void;
};

const THEME_STORAGE_KEY = "factpipeline-theme";

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
  }
  return "light";
}

export const useGlobalStore = create<GlobalState>(set => {
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);

  return {
    theme: initialTheme,
    toggleTheme: () =>
      set(state => {
        const nextTheme: Theme = state.theme === "light" ? "dark" : "light";
        applyTheme(nextTheme);
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch {
        }
        return { theme: nextTheme };
      }),
  };
});

