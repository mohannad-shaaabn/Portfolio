import React, { useEffect, useRef, useState } from "react";
import { LuRotateCcw, LuSkipForward } from "react-icons/lu";
import useInView from "../../lib/useInView";
import useMediaQuery, { useReducedMotion } from "../../lib/useMediaQuery";
import { EDITOR_FILES, EDITOR_ROWS } from "./files";
import useTypewriter from "./useTypewriter";

const COLORS = {
  keyword: "text-[#c9a2f5]",
  name: "text-[#eef7f5]",
  property: "text-[#86d6f7]",
  string: "text-[#f3c98b]",
  boolean: "text-[#ff9d86]",
  punctuation: "text-[#8fb3b0]",
};

const MAX_TILT = 5;

function usePageVisible() {
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return visible;
}

function Code({ lines, count, typing }) {
  // The caret sits on the last line that has been reached.
  const lineStart = (line, i) => (i === 0 ? 0 : line[0]?.start ?? Infinity);
  const caretLine = lines.findLastIndex((line, i) => i === 0 || lineStart(line, i) <= count);

  return (
    <div aria-hidden="true">
      {Array.from({ length: EDITOR_ROWS }, (_, i) => {
        const reached = i <= caretLine;
        return (
          <div
            key={i}
            className={`flex h-[1.75em] items-center whitespace-pre pr-3 ${
              i === caretLine ? "bg-white/[0.045]" : ""
            }`}
          >
            <span className={`w-11 shrink-0 pr-4 text-right text-[#5f8784] ${reached ? "" : "opacity-0"}`}>
              {i + 1}
            </span>
            {reached &&
              lines[i]?.map(({ text, type, start }) =>
                start < count ? (
                  <span key={start} className={COLORS[type]}>
                    {text.slice(0, count - start)}
                  </span>
                ) : null
              )}
            {i === caretLine && (
              <span className={`-mr-0.5 h-[1.25em] w-0.5 bg-bright ${typing ? "" : "caret-idle"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function CodeEditor() {
  const instant = useReducedMotion();
  const canTilt = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const [ref, inView] = useInView({ threshold: 0.3 });
  const pageVisible = usePageVisible();
  const { active, count, done, select, replay, skip } = useTypewriter(EDITOR_FILES, {
    running: inView && pageVisible,
    instant,
  });
  const tabRefs = useRef([]);
  const panelRef = useRef(null);

  const file = EDITOR_FILES[active];
  const typedLines = file.code.slice(0, count).split("\n");

  const onTabKeyDown = (e) => {
    const last = EDITOR_FILES.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next].focus();
  };

  const onPointerMove = (e) => {
    if (!canTilt) return;
    const box = ref.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    panelRef.current.style.transform = `rotateX(${-y * MAX_TILT}deg) rotateY(${x * MAX_TILT}deg)`;
  };
  const onPointerLeave = () => {
    panelRef.current.style.transform = "";
  };

  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className="[perspective:1100px]">
      <section
        ref={panelRef}
        aria-label="About me, as code"
        className="on-deep overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a1c1e] font-mono text-[13px] shadow-frame transition-transform duration-300 ease-out sm:text-[15px]"
      >
        <div className="flex h-12 items-stretch border-b border-white/10 bg-[#0e2527]">
          <span className="hidden items-center gap-2 pl-4 pr-3 min-[400px]:flex" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff6b60]" />
            <span className="h-3 w-3 rounded-full bg-[#f6be4f]" />
            <span className="h-3 w-3 rounded-full bg-[#4fc862]" />
          </span>
          <div
            role="tablist"
            aria-label="Files"
            onKeyDown={onTabKeyDown}
            className="flex min-w-0 flex-1 text-xs sm:text-[13px]"
          >
            {EDITOR_FILES.map(({ name }, i) => {
              const selected = i === active;
              return (
                <button
                  key={name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`editor-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="editor-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative flex items-center gap-2 border-r border-white/10 px-2.5 transition-colors -outline-offset-4 focus-visible:-outline-offset-4 sm:px-3.5 ${
                    selected ? "bg-[#0a1c1e] text-white" : "text-[#9dbdba] hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="hidden h-4 w-4 items-end justify-end rounded-[3px] bg-[#3178c6] pr-0.5 text-[8px] font-bold leading-[1.3] text-white sm:flex"
                  >
                    TS
                  </span>
                  {name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 bg-bright transition-transform duration-300 ${
                      selected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="editor-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`editor-tab-${active}`}
          className="overflow-hidden py-4 leading-none focus-visible:-outline-offset-4"
        >
          <pre className="sr-only">{file.code}</pre>
          <Code lines={file.lines} count={count} typing={!done} />
        </div>

        <div className="flex h-9 items-center gap-4 border-t border-white/10 bg-[#0e2527] pl-4 pr-1.5 text-xs text-[#9dbdba]">
          <span aria-hidden="true" className="min-w-[8.5em] tabular-nums">
            Ln {typedLines.length}, Col {typedLines.at(-1).length + 1}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            UTF-8
          </span>
          <span aria-hidden="true">TypeScript</span>
          {!instant && (
            <button
              type="button"
              onClick={done ? replay : skip}
              className="ml-auto flex h-7 items-center gap-1.5 rounded-md px-2 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-offset-0"
            >
              {done ? <LuRotateCcw aria-hidden="true" /> : <LuSkipForward aria-hidden="true" />}
              {done ? "Replay" : "Skip"}
              <span className="sr-only"> typing animation</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
