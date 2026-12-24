import { useEffect, useState } from "react";
import { SECTIONS } from "../data/sections";

// Returns the id of the section crossing the middle of the screen.
export default function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const elements = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      Boolean
    );

    // Measure instead of reading the entries: after a fast jump one batch can
    // hold several sections, some of them already out of date.
    const update = () => {
      const middle = window.innerHeight / 2;
      const current = elements.find((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= middle && bottom > middle;
      });
      if (current) setActive(current.id);
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: "-50% 0px -49% 0px",
    });
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return active;
}
