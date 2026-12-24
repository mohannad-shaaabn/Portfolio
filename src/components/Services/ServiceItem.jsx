import React from "react";
import Illustration from "./Illustration";

const NAVBAR = 72;

const bar = "absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-out";

export default function ServiceItem({ service, number, open, inline, onToggle, onKeyDown }) {
  const { scene, title, text } = service;
  const buttonId = `service-${scene}`;
  const panelId = `${buttonId}-panel`;

  // Closing a taller item above can push the one just opened under the navbar.
  const keepVisible = (event) => {
    if (!open || event.target !== event.currentTarget || event.propertyName !== "grid-template-rows") return;
    const item = event.currentTarget.parentElement;
    if (item.getBoundingClientRect().top < NAVBAR) item.scrollIntoView();
  };

  return (
    <li className="relative scroll-mt-20 border-t border-line last:border-b">
      {/* The separator above the open service turns turquoise. */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-accent transition-transform duration-500 ease-out ${
          open ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className={`flex w-full items-center gap-4 py-5 text-left transition-colors duration-300 hover:text-accent ${
            open ? "text-accent" : "text-ink"
          }`}
        >
          <span aria-hidden="true" className="w-7 shrink-0 font-mono text-sm font-normal text-accent">
            {number}
          </span>
          <span className="flex-1 text-xl font-bold leading-snug">{title}</span>
          <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center">
            <span className={bar} />
            <span className={`${bar} ${open ? "rotate-0" : "rotate-90"}`} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        onTransitionEnd={keepVisible}
        className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pb-6 pl-11 md:pr-10 text-muted">{text}</p>
          {inline && (
            <Illustration scene={scene} playing={open} className="mb-6 rounded-2xl bg-alt py-6" />
          )}
        </div>
      </div>
    </li>
  );
}
