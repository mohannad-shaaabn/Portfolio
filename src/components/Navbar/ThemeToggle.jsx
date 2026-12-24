import React from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import useTheme from "../../lib/useTheme";

const icon = "absolute text-xl transition duration-500 ease-out";

export default function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl text-ink transition-colors duration-300 hover:text-accent"
    >
      <LuSun
        aria-hidden="true"
        className={`${icon} ${dark ? "rotate-0 scale-100" : "translate-y-8 -rotate-90 scale-50 opacity-0"}`}
      />
      <LuMoon
        aria-hidden="true"
        className={`${icon} ${dark ? "-translate-y-8 rotate-90 scale-50 opacity-0" : "rotate-0 scale-100"}`}
      />
    </button>
  );
}
