"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <AnimatedSection
      id="habilidades"
      className="mx-auto w-full max-w-3xl px-6 py-24"
    >
      <h2 className="text-sm font-mono text-neutral-500">
        <span className="text-neutral-700">// </span>Tech Stack
      </h2>
      <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
        Herramientas con las que trabajo
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <h3 className="mb-4 text-xs uppercase tracking-widest text-neutral-500">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-600 hover:text-white"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
