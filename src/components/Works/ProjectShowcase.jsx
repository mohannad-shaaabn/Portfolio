import React, { useRef, useState } from "react";
import {
  LazyMotion,
  domAnimation,
  m as M,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";
import { PROJECTS } from "../../data/projects";
import ProjectDetails from "./ProjectDetails";
import ProjectPreview from "./ProjectPreview";

const LAST = PROJECTS.length - 1;
// Scroll distance per project, in viewport heights.
const STEP = 0.85;

// `position` runs from 0 to LAST with the scroll. Each project is fully shown
// around its own index, and the change happens halfway between two of them.
function TextPanel({ project, index, position, active }) {
  const offset = useTransform(position, (p) => p - index);
  const opacity = useTransform(offset, [-0.5, -0.34, 0.34, 0.5], [0, 1, 1, 0]);
  const y = useTransform(offset, [-0.5, -0.2, 0.2, 0.5], [44, 0, 0, -44]);

  return (
    <M.article
      inert={!active}
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center ${active ? "" : "pointer-events-none"}`}
    >
      <ProjectDetails project={project} />
    </M.article>
  );
}

function PreviewPanel({ project, index, position, active }) {
  const offset = useTransform(position, (p) => p - index);
  // The next preview is revealed from the bottom over the current one, which
  // steps back. The negative inset leaves room for the shadow and the phone.
  const clipPath = useTransform(offset, (d) => {
    const reveal = Math.min(1, Math.max(0, (d + 0.75) / 0.5));
    return index === 0 ? "none" : `inset(${100 - reveal * 115}% -8% -20% -8%)`;
  });
  const scale = useTransform(offset, [-0.75, -0.25, 0.25, 0.75], [1.04, 1, 1, 0.93]);
  const y = useTransform(offset, [0.25, 0.75], [0, -26]);
  const opacity = useTransform(offset, [0.55, 0.8], [1, 0]);

  return (
    <M.div
      aria-hidden={!active}
      style={{ clipPath, scale, y, opacity, zIndex: index }}
      className="absolute inset-0 flex items-center"
    >
      <div className="w-full">
        <ProjectPreview project={project} />
      </div>
    </M.div>
  );
}

function ProgressBar({ index, position }) {
  const scaleX = useTransform(position, [index - 0.75, index - 0.25], [0, 1]);
  return (
    <span className="mt-2.5 block h-0.5 overflow-hidden rounded-full bg-line">
      <M.span style={{ scaleX }} className="block h-full origin-left bg-accent" />
    </span>
  );
}

export default function ProjectShowcase() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, [0, 1], [0, LAST]);

  useMotionValueEvent(position, "change", (p) => setActive(Math.round(p)));

  const goTo = (index) => {
    const track = trackRef.current;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (index / LAST) * (track.offsetHeight - window.innerHeight) });
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-xl border border-field text-xl transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35";

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={trackRef} style={{ height: `${100 + LAST * STEP * 100}vh` }} className="relative [@media(min-height:860px)]:-mt-28">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden pb-7 pt-[84px]">
          <div className="wrap grid min-h-0 flex-1 grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 xl:gap-16">
            <div className="relative">
              {PROJECTS.map((project, i) => (
                <TextPanel key={project.id} project={project} index={i} position={position} active={i === active} />
              ))}
            </div>
            <div className="relative mr-4">
              {PROJECTS.map((project, i) => (
                <PreviewPanel key={project.id} project={project} index={i} position={position} active={i === active} />
              ))}
            </div>
          </div>

          <div className="wrap mt-4 flex shrink-0 items-center gap-8">
            <p className="flex items-baseline gap-2 font-mono tabular-nums text-muted">
              <span className="sr-only">Project {active + 1} of {PROJECTS.length}</span>
              <span aria-hidden="true" className="h-9 overflow-hidden text-3xl font-semibold leading-9 text-ink">
                <span
                  className="block transition-transform duration-500 ease-out"
                  style={{ transform: `translateY(-${active * 36}px)` }}
                >
                  {PROJECTS.map(({ id }, i) => (
                    <span key={id} className="block">
                      0{i + 1}
                    </span>
                  ))}
                </span>
              </span>
              <span aria-hidden="true">/ 0{PROJECTS.length}</span>
            </p>

            <ol className="grid flex-1 grid-cols-4 gap-4">
              {PROJECTS.map(({ id, name }, i) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${name}`}
                    aria-current={i === active ? "true" : undefined}
                    className={`block w-full py-2 text-left font-medium transition-colors hover:text-accent ${
                      i === active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {name}
                    <ProgressBar index={i} position={position} />
                  </button>
                </li>
              ))}
            </ol>

            <div className="flex gap-2">
              <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => goTo(active - 1)} className={arrow}>
                <LuChevronUp aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next project" disabled={active === LAST} onClick={() => goTo(active + 1)} className={arrow}>
                <LuChevronDown aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
