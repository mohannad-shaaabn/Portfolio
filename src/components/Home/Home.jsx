import React from "react";
import { LuArrowDown, LuChevronDown, LuDownload, LuMapPin } from "react-icons/lu";
import { SITE } from "../../data/site";
import CodeEditor from "../CodeEditor/CodeEditor";
import Button from "../ui/Button";
import NotchDivider from "../ui/NotchDivider";
import SocialLinks from "../ui/SocialLinks";

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Home() {
  return (
    <section id="home">
      <div className="on-deep relative overflow-x-clip bg-deep text-ink">
        <div className="wrap grid items-center gap-14 pb-10 pt-32 lg:min-h-[min(calc(100svh-120px),820px)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-6 lg:pt-28 xl:gap-16">
          <div>
            <p className="rise flex items-center gap-2.5 font-medium text-ink">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-live opacity-60 motion-safe:animate-[ping_2.4s_ease-out_infinite]" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-live" />
              </span>
              Available for opportunities
            </p>

            <h1 className="mt-6 font-bold tracking-tight">
              <span
                className="rise block text-[clamp(1.45rem,1rem+1.9vw,2.25rem)] font-semibold leading-tight"
                style={delay(90)}
              >
                Hey, I&apos;m <span className="text-accent">Mohannad</span>.
              </span>
              <span
                className="rise mt-2 block text-[clamp(2.75rem,1.2rem+6.2vw,5.25rem)] leading-[1.02] lg:text-[clamp(3.6rem,5.6vw,5.25rem)]"
                style={delay(170)}
              >
                Frontend
                <br />
                Developer<span className="text-accent">.</span>
              </span>
            </h1>

            <p className="lead rise mt-7 max-w-[33rem]" style={delay(250)}>
              I build modern web applications with React, Next.js and TypeScript, from online stores
              to <span className="whitespace-nowrap">full-stack</span> booking platforms.
            </p>
            <p className="rise mt-4 flex items-center gap-2 text-muted" style={delay(300)}>
              <LuMapPin aria-hidden="true" className="shrink-0 text-accent" />
              {SITE.location}
            </p>

            <div className="rise mt-9 flex flex-col gap-3 min-[430px]:flex-row" style={delay(360)}>
              <Button href="#works">
                View My Work
                <LuArrowDown
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
                />
              </Button>
              <Button href={SITE.cv} download variant="outline">
                Download CV
                <LuDownload
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
                />
              </Button>
            </div>
            <div className="rise mt-7" style={delay(430)}>
              <SocialLinks />
            </div>
          </div>

          <div className="rise relative" style={delay(300)}>
            <CodeEditor />
          </div>
        </div>
      </div>

      <NotchDivider>
        <a
          href="#aboutme"
          aria-label="Scroll to About section"
          className="on-deep absolute left-1/2 top-9 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-2xl text-accent sm:top-12"
        >
          <LuChevronDown aria-hidden="true" className="nudge" />
        </a>
      </NotchDivider>
    </section>
  );
}
