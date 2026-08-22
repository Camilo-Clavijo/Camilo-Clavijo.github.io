"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, FileCode2 } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const { title, description, tags, liveUrl, githubUrl, image, featured } =
    project;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      {/* Imagen si existe, o fallback tipográfico minimalista si no */}
      <div className="aspect-video w-full overflow-hidden border-b border-border">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#111_25%,#0d0d0d_25%,#0d0d0d_50%,#111_50%,#111_75%,#0d0d0d_75%,#0d0d0d)] bg-[length:24px_24px] px-6 text-center">
            <FileCode2 className="h-5 w-5 text-neutral-700" />
            <span className="font-mono text-xs text-neutral-600">
              {title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border-light px-2 py-0.5 font-mono text-xs text-neutral-500"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-neutral-300 transition-colors hover:text-white"
            >
              Demo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-neutral-300 transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5" /> Código
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
