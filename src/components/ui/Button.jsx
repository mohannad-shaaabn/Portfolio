import React from "react";

const VARIANTS = {
  primary:
    "bg-accent text-on-accent hover:brightness-110 hover:shadow-[0_12px_26px_-14px_rgb(var(--accent))]",
  outline: "border border-field text-ink hover:border-accent hover:text-accent",
};

// A link when it has an href, otherwise a button. Icons react through `group`.
export default function Button({ variant = "primary", className = "", ...props }) {
  const Tag = props.href ? "a" : "button";
  return (
    <Tag
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-6 py-3 font-semibold leading-none transition duration-300 active:scale-[0.98] ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
