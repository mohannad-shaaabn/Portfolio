import { useCallback, useEffect, useState } from "react";

// The inline script in each HTML page sets data-theme before the first paint.
// This hook keeps it in sync afterwards.
const KEY = "theme";
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const readSaved = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // Storage can be blocked. The theme then lasts for the visit.
  }
};

export default function useTheme() {
  const [theme, setTheme] = useState(root.dataset.theme || "light");

  useEffect(() => {
    root.dataset.theme = theme;
  }, [theme]);

  // Follow the system until the visitor picks a theme.
  useEffect(() => {
    const onChange = (e) => {
      if (!readSaved()) setTheme(e.matches ? "dark" : "light");
    };
    systemDark.addEventListener("change", onChange);
    return () => systemDark.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), 450);
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Nothing to do: see readSaved.
    }
  }, []);

  return [theme, toggle];
}
