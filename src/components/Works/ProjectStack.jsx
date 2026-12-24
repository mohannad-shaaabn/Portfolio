import React from "react";
import { PROJECTS } from "../../data/projects";
import Reveal from "../ui/Reveal";
import ProjectDetails from "./ProjectDetails";
import ProjectPreview from "./ProjectPreview";

export default function ProjectStack() {
  return (
    <ol className="wrap divide-y divide-line pb-16">
      {PROJECTS.map((project, i) => (
        <li key={project.id} className="py-14 first:pt-10">
          <Reveal>
            <ProjectPreview project={project} />
            <p aria-hidden="true" className="mt-12 font-mono text-sm text-muted">
              0{i + 1} / 0{PROJECTS.length}
            </p>
            <div className="mt-3">
              <ProjectDetails project={project} />
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
