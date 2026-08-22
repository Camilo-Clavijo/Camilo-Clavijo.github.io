"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="sobre-mi"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-24 pb-16"
    >
      {/* Grid de fondo sutil, propio de la estética "Vercel dark" */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:64px_64px] opacity-[0.15]"
        style={{
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 30%, black, transparent)",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-3xl"
      >
        {personalInfo.availableForWork && (
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-neutral-400"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Disponible para nuevos proyectos
          </motion.div>
        )}

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-3 font-mono text-sm text-neutral-500 sm:text-base"
        >
          {personalInfo.role}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-base leading-relaxed text-neutral-400 sm:text-lg"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-2 flex items-center gap-1.5 text-sm text-neutral-600"
        >
          <MapPin className="h-3.5 w-3.5" />
          {personalInfo.location}
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
          <a
            href="#contacto"
            className="group inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform duration-200 hover:-translate-y-0.5"
          >
            Contactar
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-neutral-200 transition-colors duration-200 hover:border-neutral-600 hover:bg-white/5"
          >
            <Github className="h-4 w-4" />
            Ver GitHub
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
