import React from "react";

// The site's signature edge: a deep panel with rounded lower corners, a centred
// notch and two lighter contours beneath it.
//
// The body is a full-width <rect> and the notch is a fixed-size path placed at
// x=50%, overlapping it. That keeps both sharp at any width without JavaScript.
const CORNER = 44;
const NOTCH =
  "M-160-24V0C-112 0-104 18-84 38-62 58-34 66 0 66S62 58 84 38C104 18 112 0 160 0V-24Z";

// The contours start 4px in from the edge that touches the panel. If they reached
// it, their lighter colour would show as a hairline at zoom levels such as 110%.
const INSET = 4;

const LAYERS = [
  { offset: 26, className: "fill-contour-2" },
  { offset: 13, className: "fill-contour-1" },
  { offset: 0, className: "fill-deep" },
];

export default function NotchDivider({ flip = false, children }) {
  return (
    <div className={`relative h-[136px] ${flip ? "-mb-0.5" : "-mt-0.5"}`}>
      <svg
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${flip ? "-scale-y-100" : ""}`}
      >
        {LAYERS.map(({ offset, className }) => (
          <svg key={offset} y={offset ? INSET : 0} width="100%" height="136" className={className}>
            <g transform={`translate(0 ${offset ? offset - INSET : 0})`}>
              <rect y={-CORNER} width="100%" height={CORNER * 2} rx={CORNER} />
              <svg x="50%" y={CORNER} className="overflow-visible">
                <path d={NOTCH} className="notch" />
              </svg>
            </g>
          </svg>
        ))}
      </svg>
      {children}
    </div>
  );
}
