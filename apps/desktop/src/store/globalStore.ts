import { create } from "zustand";

type GlobalState = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

export const useGlobalStore = create<GlobalState>(set => ({
  theme: "light",
  toggleTheme: () =>
    set(state => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
}));

