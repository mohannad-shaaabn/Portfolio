import React, { useEffect, useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import { SECTIONS } from "../../data/sections";
import useActiveSection from "../../lib/useActiveSection";
import ArrowUpRight from "../ui/ArrowUpRight";
import Button from "../ui/Button";
import ThemeToggle from "./ThemeToggle";

const logoClass = "font-display text-2xl font-bold leading-none tracking-tight text-ink";

// `base` is "/" on other pages, so section links lead back to the home page.
export default function Navbar({ base = "" }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSection = useActiveSection();
  const activeSection = base ? null : currentSection;
  const menuRef = useRef(null);
  const openButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    // The menu only exists below `lg`, so close it if the window grows past that.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const dismissMenu = () => {
    setMenuOpen(false);
    openButtonRef.current?.focus({ preventScroll: true });
  };

  const onMenuKeyDown = (e) => {
    if (e.key === "Escape") {
      dismissMenu();
      return;
    }
    if (e.key !== "Tab") return;

    // Keep keyboard focus inside the open menu.
    const focusable = menuRef.current.querySelectorAll("a, button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line bg-page/95 shadow-[0_10px_30px_-24px_rgb(var(--shadow))] backdrop-blur-md"
            : "on-deep border-transparent"
        }`}
      >
        <div className="wrap grid h-[72px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <a
            href={`${base}#home`}
            aria-label="MS. Mohannad Shaaban, home"
            className={`group justify-self-start rounded ${logoClass}`}
          >
            MS
            <span className="inline-block text-accent transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1">
              .
            </span>
          </a>

          <ul className="hidden items-center gap-1 text-[15px] font-medium lg:flex xl:gap-3">
            {SECTIONS.map(({ id, label }) => {
              const active = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`${base}#${id}`}
                    aria-current={active ? "true" : undefined}
                    className={`group relative block rounded-lg px-3 py-2.5 transition-colors duration-300 hover:text-accent ${
                      active ? "text-accent" : "text-ink"
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent transition-transform duration-300 ease-out ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle />
            <Button href={`${base}#contact`} className="!hidden !min-h-11 !px-5 !py-2.5 text-[15px] sm:!inline-flex">
              Let&apos;s Talk
              <ArrowUpRight />
            </Button>
            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-mr-2 flex h-11 w-11 flex-col items-end justify-center gap-1.5 rounded-xl p-2 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="h-0.5 w-6 rounded-full bg-ink" />
              <span className="h-0.5 w-4 rounded-full bg-accent" />
            </button>
          </div>
        </div>
      </nav>

      <div
        aria-hidden="true"
        onClick={dismissMenu}
        className={`fixed inset-0 z-50 bg-black/60 transition-[opacity,visibility] duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        onKeyDown={onMenuKeyDown}
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[min(21rem,88vw)] flex-col overflow-y-auto rounded-l-[32px] bg-page px-6 pb-8 pt-3.5 transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span aria-hidden="true" className={logoClass}>
            MS<span className="text-accent">.</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={dismissMenu}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-xl text-2xl text-ink transition-colors hover:text-accent"
            aria-label="Close menu"
          >
            <LuX aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-6 font-display text-xl font-medium">
          {SECTIONS.map(({ id, label }, index) => {
            const active = activeSection === id;
            return (
              <li
                key={id}
                className={`border-b border-line transition-[opacity,transform] duration-300 ease-out ${
                  menuOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                }`}
                style={{ transitionDelay: menuOpen ? `${80 + index * 40}ms` : "0ms" }}
              >
                <a
                  href={`${base}#${id}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 transition-colors hover:text-accent ${
                    active ? "text-accent" : "text-ink"
                  }`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full bg-accent transition-transform duration-300 ${
                      active ? "scale-100" : "scale-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <Button href={`${base}#contact`} onClick={() => setMenuOpen(false)} className="mt-8 shrink-0">
          Let&apos;s Talk
          <ArrowUpRight />
        </Button>
      </aside>
    </>
  );
}
