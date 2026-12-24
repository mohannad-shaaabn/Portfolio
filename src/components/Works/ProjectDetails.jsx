import React from "react";
import { FaGithub } from "react-icons/fa6";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import ArrowUpRight from "../ui/ArrowUpRight";
import Button from "../ui/Button";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function ProjectDetails({ project }) {
  const { name, category, description, features, stack, note, liveUrl, repoUrl, caseStudyUrl } =
    project;

  return (
    <>
      <p className="font-medium text-accent">{category}</p>
      <h3 className="mt-1 text-[clamp(2rem,1.2rem+2.4vw,3.25rem)] font-bold leading-tight tracking-tight">
        {name}
      </h3>
      <p className="mt-3 max-w-[34rem] text-muted">{description}</p>

      <ul className="mt-5 space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3 leading-snug">
            <LuCheck aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-accent" />
            {feature}
          </li>
        ))}
      </ul>

      <ul aria-label={`Technologies used in ${name}`} className="mt-5 flex flex-wrap gap-2 font-mono text-[13px]">
        {stack.map((tech) => (
          <li key={tech} className="rounded-lg border border-line bg-surface px-2.5 py-1 leading-snug">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        {caseStudyUrl && (
          <Button href={caseStudyUrl} className="!px-5">
            Case Study
            <LuArrowRight
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
            />
          </Button>
        )}
        <Button
          href={liveUrl}
          {...external}
          variant={caseStudyUrl ? "outline" : "primary"}
          aria-label={`Live Demo of ${name}`}
          className="!px-5"
        >
          Live Demo
          <ArrowUpRight />
        </Button>
        {repoUrl && (
          <Button
            href={repoUrl}
            {...external}
            variant="outline"
            aria-label={`GitHub repository of ${name}`}
            className="!px-5"
          >
            GitHub
            <FaGithub aria-hidden="true" />
          </Button>
        )}
      </div>

      {note && <p className="mt-4 max-w-[34rem] text-sm leading-relaxed text-muted">{note}</p>}
    </>
  );
}
