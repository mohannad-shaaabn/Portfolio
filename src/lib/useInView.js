import { useEffect, useRef, useState } from "react";

// Returns [ref, inView]. With `once`, it stays true after the first time.
export default function useInView({ once = false, threshold = 0.15 } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once, threshold]);

  return [ref, inView];
}
