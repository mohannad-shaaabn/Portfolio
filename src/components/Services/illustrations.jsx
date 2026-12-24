import React from "react";

// Small scenes for the service cards. Without animation each one shows its
// finished state. The a-* classes are defined in src/index.css.
const wait = (s, extra) => ({ animationDelay: `${s}s`, ...extra });
const shell = "fill-surface stroke-line";
const soft = "fill-accent/15";

export function WebsiteScene() {
  return (
    <>
      <rect x="40" y="12" width="240" height="152" rx="12" className={shell} strokeWidth="1.5" />
      <g className="fill-line">
        <circle cx="54" cy="25" r="2.5" />
        <circle cx="63" cy="25" r="2.5" />
        <circle cx="72" cy="25" r="2.5" />
      </g>
      <path d="M40 37H280" className="stroke-line" strokeWidth="1.5" />
      <rect x="52" y="47" width="216" height="12" rx="4" className={`a-drop ${soft}`} style={wait(0.15)} />
      <rect x="52" y="70" width="96" height="12" rx="4" className="a-grow fill-ink" style={wait(0.45)} />
      <rect x="52" y="88" width="72" height="6" rx="3" className="a-grow fill-field/60" style={wait(0.6)} />
      <rect x="52" y="102" width="44" height="14" rx="5" className="a-pop fill-accent" style={wait(0.8)} />
      <rect x="166" y="70" width="102" height="46" rx="8" className={`a-pop ${soft}`} style={wait(0.65)} />
      <path d="M174 110 196 88 212 102 228 84 260 110Z" className="a-pop fill-accent/50" style={wait(0.85)} />
      {[52, 127, 202].map((x, i) => (
        <rect key={x} x={x} y="126" width="66" height="28" rx="6" className={`a-drop ${soft}`} style={wait(1 + i * 0.12)} />
      ))}
    </>
  );
}

export function ResponsiveScene() {
  return (
    <>
      <rect x="24" y="18" width="184" height="124" rx="10" className={shell} strokeWidth="1.5" />
      <path d="M92 142V158M140 142V158M78 158H154" className="stroke-line" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="36" y="30" width="160" height="38" rx="6" className={soft} />
      {[36, 92, 148].map((x) => (
        <rect key={x} x={x} y="78" width="48" height="50" rx="6" className={soft} />
      ))}
      <rect x="216" y="30" width="76" height="134" rx="13" className="fill-surface stroke-accent" strokeWidth="2" />
      <path d="M245 38H263" className="stroke-line" strokeWidth="2.5" strokeLinecap="round" />
      {/* The desktop blocks travel into the phone and stack up. */}
      <rect x="224" y="48" width="60" height="30" rx="5" className="a-shift fill-accent" style={wait(0.35, { "--from": "translate(-188px,-18px) scale(2.6,1.26)", transformOrigin: "0 0" })} />
      {[84, 108, 132].map((y, i) => (
        <rect
          key={y}
          x="224"
          y={y}
          width="60"
          height="20"
          rx="5"
          className="a-shift fill-accent/45"
          style={wait(0.5 + i * 0.12, {
            "--from": `translate(${-188 + i * 56}px,${78 - y}px) scale(0.8,2.5)`,
            transformOrigin: "0 0",
          })}
        />
      ))}
    </>
  );
}

export function StoreScene() {
  return (
    <>
      {[28, 96, 164].map((x, i) => (
        <g key={x} className="a-drop" style={wait(0.1 + i * 0.1)}>
          <rect x={x} y="34" width="58" height="84" rx="8" className={shell} strokeWidth="1.5" />
          <rect x={x + 7} y="41" width="44" height="42" rx="5" className={i === 1 ? "fill-accent" : soft} />
          <rect x={x + 7} y="91" width="30" height="6" rx="3" className="fill-field/60" />
          <rect x={x + 7} y="103" width="18" height="6" rx="3" className="fill-ink" />
        </g>
      ))}
      <rect x="103" y="41" width="22" height="22" rx="5" className="a-flow fill-accent" style={wait(0.8, { "--to": "translate(139px, 47px)" })} />
      <g className="stroke-ink" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M232 82H243L252 120H284L292 92H246" />
      </g>
      <circle cx="257" cy="133" r="4.5" className="fill-ink" />
      <circle cx="280" cy="133" r="4.5" className="fill-ink" />
      <g className="a-pop" style={wait(1.75)}>
        <circle cx="291" cy="80" r="11" className="fill-accent" />
        <text x="291" y="84.5" textAnchor="middle" className="fill-on-accent font-sans text-[12px] font-bold">
          1
        </text>
      </g>
    </>
  );
}

export function AppScene() {
  const cells = Array.from({ length: 15 }, (_, i) => i);
  const picked = 8;
  return (
    <>
      <rect x="36" y="14" width="156" height="148" rx="12" className={shell} strokeWidth="1.5" />
      <rect x="50" y="28" width="60" height="8" rx="4" className="fill-ink" />
      {cells.map((i) => (
        <rect
          key={i}
          x={50 + (i % 5) * 26}
          y={50 + Math.floor(i / 5) * 34}
          width="20"
          height="26"
          rx="5"
          className={`a-pop ${[2, 6, 11].includes(i) ? "fill-line/60" : soft}`}
          style={wait(0.1 + i * 0.035)}
        />
      ))}
      <rect x={50 + (picked % 5) * 26} y={50 + Math.floor(picked / 5) * 34} width="20" height="26" rx="5" className="a-pop fill-accent" style={wait(1)} />
      <path d="M195 97H212" className="a-draw stroke-accent" strokeWidth="2" pathLength="1" style={wait(1.25)} />
      <g className="a-pop" style={wait(1.55)}>
        <rect x="212" y="64" width="84" height="66" rx="10" className={shell} strokeWidth="1.5" />
        <circle cx="231" cy="83" r="9" className="fill-accent" />
        <path d="M227 83 230 86 235.5 80" className="stroke-on-accent" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="246" y="79" width="38" height="7" rx="3.5" className="fill-ink" />
        <rect x="222" y="103" width="62" height="6" rx="3" className="fill-field/60" />
        <rect x="222" y="115" width="42" height="6" rx="3" className="fill-field/60" />
      </g>
    </>
  );
}

export function ApiScene() {
  return (
    <>
      <g className="stroke-accent" strokeWidth="2" fill="none">
        <path d="M94 50H128V84" className="a-draw" pathLength="1" style={wait(0.2)} />
        <path d="M94 128H128V94" className="a-draw" pathLength="1" style={wait(0.2)} />
        <path d="M150 89H190" className="a-draw" pathLength="1" style={wait(0.6)} />
      </g>
      {[32, 110].map((y) => (
        <g key={y}>
          <rect x="26" y={y} width="68" height="36" rx="8" className={shell} strokeWidth="1.5" />
          <text x="60" y={y + 23} textAnchor="middle" className="fill-ink font-mono text-[13px]">
            {y === 32 ? "GET" : "JSON"}
          </text>
        </g>
      ))}
      <circle cx="128" cy="89" r="21" className="fill-accent" />
      <path d="M122 82 115 89 122 96M134 82 141 89 134 96" className="stroke-on-accent" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="89" r="4.5" className="a-flow fill-ink" style={wait(0.9, { "--to": "translate(42px, 0)" })} />
      <rect x="192" y="24" width="106" height="130" rx="12" className={shell} strokeWidth="1.5" />
      <rect x="204" y="36" width="44" height="7" rx="3.5" className="fill-ink" />
      {[34, 52, 42, 68].map((h, i) => (
        <rect key={h} x={206 + i * 22} y={142 - h} width="14" height={h} rx="4" className={`a-rise ${i === 3 ? "fill-accent" : "fill-accent/40"}`} style={wait(1.2 + i * 0.12)} />
      ))}
    </>
  );
}
