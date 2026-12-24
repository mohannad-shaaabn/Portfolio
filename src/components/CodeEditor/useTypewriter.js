import { useCallback, useEffect, useRef, useState } from "react";

const FILE_PAUSE = 2000;

const pauseAfter = (char) => {
  if (char === undefined) return 650; // before the first character
  if (char === "\n") return 190;
  if (char === ",") return 130;
  if (char === ":" || char === "[" || char === "{") return 90;
  return 0;
};

// A new line and its indentation arrive together, like editor auto-indent.
const nextStep = (code, count) => {
  const indent = /^\n\s*/.exec(code.slice(count));
  return indent ? indent[0].length : 1;
};

/**
 * Types the files one after another, once. Any interaction ends the automatic
 * run. While `running` is false (off screen or hidden tab) no timers exist.
 */
export default function useTypewriter(files, { running, instant }) {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const [auto, setAuto] = useState(true);
  const finished = useRef(new Set());

  const code = files[active].code;
  const count = instant ? code.length : typed;
  const done = count >= code.length;

  useEffect(() => {
    if (instant || !running) return;

    if (typed < code.length) {
      const wait = 26 + Math.random() * 42 + pauseAfter(code[typed - 1]);
      const timer = setTimeout(() => setTyped(typed + nextStep(code, typed)), wait);
      return () => clearTimeout(timer);
    }

    finished.current.add(active);
    if (auto && active < files.length - 1) {
      const timer = setTimeout(() => {
        setActive(active + 1);
        setTyped(0);
      }, FILE_PAUSE);
      return () => clearTimeout(timer);
    }
  }, [active, auto, code, files, instant, running, typed]);

  const select = useCallback(
    (index) => {
      setAuto(false);
      setActive(index);
      // Files that were already typed open complete.
      setTyped(finished.current.has(index) ? files[index].code.length : 0);
    },
    [files]
  );

  const replay = useCallback(() => {
    setAuto(false);
    setTyped(0);
  }, []);

  const skip = useCallback(() => {
    setAuto(false);
    setTyped(files[active].code.length);
  }, [active, files]);

  return { active, count, done, select, replay, skip };
}
