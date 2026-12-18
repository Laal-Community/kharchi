import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const KEY = "kharchi:theme";
const listeners = new Set<() => void>();

function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function saved(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

let current: Theme = saved() ?? systemTheme();

function apply(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0E1714" : "#1D8A62");
}
apply(current);

// Follow the system until the user picks a theme themselves.
if (typeof window !== "undefined" && window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if (saved()) return;
    current = systemTheme();
    apply(current);
    listeners.forEach((l) => l());
  });
}

export function toggleTheme() {
  current = current === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(KEY, current);
  } catch {
    /* storage unavailable */
  }
  const root = document.documentElement;
  root.classList.add("theme-anim");
  apply(current);
  window.setTimeout(() => root.classList.remove("theme-anim"), 400);
  listeners.forEach((l) => l());
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current
  );
}
