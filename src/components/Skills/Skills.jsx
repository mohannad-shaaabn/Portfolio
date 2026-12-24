import React, { useState } from "react";
import { PROJECTS } from "../../data/projects";
import { SKILL_GROUPS } from "../../data/skills";
import Reveal from "../ui/Reveal";

export default function Skills() {
  const [selected, setSelected] = useState(null);
  const project = PROJECTS.find(({ id }) => id === selected);

  return (
    <section id="skills" className="bg-alt py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="h-section">Skills and technologies</h2>
            <p className="lead mt-4 max-w-[34rem]">
              Pick a project to see which of these I used to build it.
            </p>
          </div>
          <div role="group" aria-label="Highlight skills by project" className="flex flex-wrap gap-2">
            {PROJECTS.map(({ id, name }) => {
              const active = id === selected;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(active ? null : id)}
                  className={`min-h-11 rounded-xl border px-4 font-medium transition-colors duration-300 ${
                    active
                      ? "border-accent bg-accent text-on-accent"
                      : "border-field bg-surface text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </Reveal>
        <p aria-live="polite" className="sr-only">
          {project && `Highlighting the skills used in ${project.name}`}
        </p>

        <div className="mt-14 grid gap-x-7 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map(({ title, skills }, i) => (
            <Reveal key={title} delay={(i % 3) * 90} className="corners relative rounded-3xl bg-surface p-6 shadow-card">
              <h3 className="text-lg font-semibold">{title}</h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-3 gap-y-3 min-[400px]:grid-cols-[1.15fr_1fr]">
                {skills.map(({ name, icon, projects }) => {
                  const Icon = icon;
                  const used = !selected || projects.includes(selected);
                  const lit = selected && used;
                  return (
                    <li
                      key={name}
                      className={`flex items-center gap-2.5 transition-opacity duration-300 ${used ? "" : "opacity-30"}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-lg transition-colors duration-300 ${
                          lit ? "bg-accent text-on-accent" : "bg-alt text-accent"
                        }`}
                      >
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="text-[15px] font-medium leading-tight">{name}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
