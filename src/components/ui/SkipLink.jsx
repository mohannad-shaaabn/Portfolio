import React from "react";

export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-xl focus:bg-bright focus:px-4 focus:py-2 focus:font-semibold focus:text-[#092625]"
    >
      Skip to content
    </a>
  );
}
