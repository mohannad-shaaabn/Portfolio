import React from "react";

export default function BrowserFrame({
  src,
  srcSmall,
  alt,
  address,
  sizes = "(min-width: 1024px) 56vw, 92vw",
  eager = false,
  className = "",
}) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0c1d1f] shadow-frame ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-white/10 px-4" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </span>
        <span className="mx-auto min-w-0 truncate rounded-md bg-white/[0.07] px-4 py-0.5 font-mono text-xs text-white/70">
          {address}
        </span>
        <span className="w-10 shrink-0" />
      </div>
      <img
        src={src}
        srcSet={`${srcSmall} 800w, ${src} 1440w`}
        sizes={sizes}
        width="1440"
        height="900"
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block aspect-[16/10] w-full object-cover object-top"
      />
    </div>
  );
}
