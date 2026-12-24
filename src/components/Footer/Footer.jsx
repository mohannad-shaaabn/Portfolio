import React from "react";
import { LuArrowUp } from "react-icons/lu";
import { SECTIONS } from "../../data/sections";
import { SITE } from "../../data/site";

export default function Footer({ base = "" }) {
  return (
    <footer id="footer" className="on-deep bg-deep text-ink">
      <div className="wrap">
        <div className="flex flex-col gap-7 border-t border-line py-9 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-muted">
            © {new Date().getFullYear()} {SITE.name}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`${base}#${id}`} className="inline-block py-2 text-muted transition-colors hover:text-accent">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-3 self-start rounded-xl font-medium transition-colors hover:text-accent lg:self-auto"
          >
            Back to top
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-field transition-colors group-hover:border-accent">
              <LuArrowUp aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
