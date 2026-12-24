import React from "react";
import { LuBriefcase, LuGraduationCap, LuMapPin } from "react-icons/lu";
import { SITE } from "../../data/site";
import Reveal from "../ui/Reveal";
import Journey from "./Journey";

const FACTS = [
  [LuMapPin, SITE.location],
  [LuGraduationCap, "Information Technology Student"],
  [LuBriefcase, "Open to opportunities"],
];

export default function Aboutme() {
  return (
    <section id="aboutme" className="pb-20 pt-10 lg:pb-24 lg:pt-14">
      <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h-section">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="lead mt-6 max-w-[34rem] space-y-5">
            <p>
              I&apos;m Mohannad, a Frontend Developer based in Ontario, Canada, passionate about
              building modern and intuitive web experiences.
            </p>
            <p>
              My journey started with JavaScript and React, and has evolved into building full-stack
              applications with Next.js, TypeScript and Supabase.
            </p>
          </div>
          <ul className="mt-8 max-w-[34rem] border-t border-line">
            {FACTS.map(([icon, text]) => {
              const Icon = icon;
              return (
                <li key={text} className="flex items-center gap-3.5 border-b border-line py-3.5 font-medium">
                  <Icon aria-hidden="true" className="shrink-0 text-xl text-accent" />
                  {text}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Journey />
      </div>
    </section>
  );
}
