import React, { useEffect, useRef } from "react";
import { JOURNEY } from "../../data/journey";
import Reveal from "../ui/Reveal";

// Horizontal position of each branch in the graph.
const LANE_X = { study: "left-[11px]", build: "left-[39px]" };

// Education and projects drawn as two Git branches. The lines fill in as the
// visitor scrolls: progress is written straight to a CSS variable.
export default function Journey() {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.72 - top) / height;
      list.style.setProperty("--fill", Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div>
      <h3 className="h-section">My Journey</h3>
      <ul className="mt-6 flex gap-6 font-mono text-sm text-muted" aria-hidden="true">
        <li className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink" /> education
        </li>
        <li className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" /> projects
        </li>
      </ul>

      <ol ref={listRef} className="relative mt-7 space-y-9">
        <li aria-hidden="true" className="absolute inset-y-2 left-0 !m-0 w-14">
          {/* Education runs the full height. Projects branch off after the training. */}
          <span className="absolute inset-y-0 left-[16px] w-0.5 bg-line" />
          <span className="absolute inset-y-0 left-[16px] w-0.5 origin-top bg-ink" style={{ transform: "scaleY(var(--fill, 0))" }} />
        </li>
        {JOURNEY.map(({ lane, upcoming, date, title, place, text }, i) => {
          const build = lane === "build";
          const branchStart = build && JOURNEY[i - 1]?.lane !== "build";
          const branchEnd = build && JOURNEY[i + 1]?.lane !== "build";
          return (
            <Reveal as="li" key={title} className="group relative pl-[76px]">
              {build && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[44px] w-0.5 bg-accent ${branchStart ? "top-2" : "-top-9"} ${
                    branchEnd ? "h-[44px]" : "-bottom-9"
                  } ${branchStart && branchEnd ? "hidden" : ""}`}
                />
              )}
              {branchStart && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 30 46"
                  className="absolute -top-9 left-[16px] h-[46px] w-[30px] fill-none stroke-accent"
                  strokeWidth="2"
                >
                  <path d="M1 0C1 26 29 18 29 46" />
                </svg>
              )}
              <span
                aria-hidden="true"
                className={`absolute top-1.5 h-3 w-3 rounded-full border-2 ring-4 ring-page transition-transform duration-300 group-hover:scale-150 ${LANE_X[lane]} ${
                  build ? "border-accent bg-accent" : "border-ink"
                } ${upcoming ? "bg-page" : build ? "" : "bg-ink"}`}
              />
              <p className="font-mono text-sm text-accent">{date}</p>
              <h4 className="mt-1 font-display text-lg font-semibold leading-snug">{title}</h4>
              <p className="mt-0.5 font-medium text-muted">{place}</p>
              {text && <p className="mt-2 max-w-[34rem] text-muted">{text}</p>}
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}
