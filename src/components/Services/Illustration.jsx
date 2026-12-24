import React from "react";
import useInView from "../../lib/useInView";
import { SCENES } from "./scenes";

// Plays its animation once it is visible. Without `playing` it shows the
// finished drawing, and turning `playing` back on starts it again.
export default function Illustration({ scene, playing = true, className = "" }) {
  const [ref, inView] = useInView({ once: true, threshold: 0.45 });
  const Scene = SCENES[scene];
  const state = inView ? "ill-play" : "ill-wait";
  return (
    <div ref={ref} aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 320 176"
        fill="none"
        data-scene={scene}
        className={`h-auto w-[88%] max-w-[35rem] ${playing ? state : ""}`}
      >
        <Scene />
      </svg>
    </div>
  );
}
