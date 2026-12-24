import React from "react";
import useMediaQuery from "../../lib/useMediaQuery";
import Reveal from "../ui/Reveal";
import ProjectShowcase from "./ProjectShowcase";
import ProjectStack from "./ProjectStack";

// The pinned showcase needs room for two columns. Small or short screens and
// reduced-motion visitors get the same projects as a normal vertical list.
const PINNED =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

export default function Works() {
  const pinned = useMediaQuery(PINNED);

  return (
    <section
      id="works"
      className="bg-[linear-gradient(rgb(var(--alt))_50%,rgb(var(--page))_50%)] pb-[26px]"
    >
      {/* The two solid shadows repeat the layered edge of the hero. */}
      <div className="on-deep rounded-[36px] bg-deep text-ink shadow-[0_13px_0_rgb(var(--contour-1)),0_26px_0_rgb(var(--contour-2))] sm:rounded-[44px]">
        <Reveal className="wrap relative pb-4 pt-20 lg:pt-28">
          <h2 className="h-section">Selected projects</h2>
          <p className="lead mt-4 max-w-[36rem]">
            One full-stack platform and three React apps. All four have a live demo you can open.
          </p>
        </Reveal>
        {pinned ? <ProjectShowcase /> : <ProjectStack />}
      </div>
    </section>
  );
}
