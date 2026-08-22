"use client";

import { Construction } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/portfolio";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-20 text-center">
      <Construction className="h-6 w-6 text-neutral-600" />
      <p className="text-sm text-neutral-500">
        Los proyectos están en camino.{" "}
        <span className="text-neutral-600">Vuelve pronto.</span>
      </p>
    </div>
  );
}

export default function Projects() {
  return (
    <AnimatedSection
      id="proyectos"
      className="mx-auto w-full max-w-5xl px-6 py-24"
    >
      <h2 className="text-sm font-mono text-neutral-500">
        <span className="text-neutral-700">// </span>Trabajo
      </h2>
      <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
        Proyectos
      </p>

      <div className="mt-12">
        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
