import React from "react";
import useInView from "../../lib/useInView";

// Fades content in the first time it is scrolled into view.
export default function Reveal({ as = "div", delay = 0, className = "", ...props }) {
  const Tag = as;
  const [ref, inView] = useInView({ once: true });
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    />
  );
}
