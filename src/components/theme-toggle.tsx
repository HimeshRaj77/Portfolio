"use client";

import { useSyncExternalStore } from "react";

type ColorTheme = "dark" | "light";
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => listeners.delete(listener); };
const snapshot = (): ColorTheme => typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark";
const serverSnapshot = (): ColorTheme => "dark";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Theme still works for this visit. */ }
    listeners.forEach((listener) => listener());
  }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><span aria-hidden="true">{theme === "dark" ? "◐" : "☼"}</span><span>Theme</span></button>;
}
