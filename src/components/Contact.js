"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Silenciosamente ignorado: el enlace mailto sigue disponible como respaldo
    }
  };

  return (
    <AnimatedSection
      id="contacto"
      className="mx-auto w-full max-w-3xl px-6 py-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center sm:px-16">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:40px_40px] opacity-[0.08]"
          style={{
            maskImage:
              "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
          }}
        />

        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Hablemos de tu próximo proyecto
        </h2>
        <p className="mx-auto mt-4 max-w-md text-neutral-400">
          Escríbeme directamente o guarda mi correo con un clic.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform duration-200 hover:-translate-y-0.5"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> {personalInfo.social.email}
              </>
            )}
          </motion.button>

          <a
            href={`mailto:${personalInfo.social.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-neutral-200 transition-colors duration-200 hover:border-neutral-600 hover:bg-white/5"
          >
            <Mail className="h-4 w-4" />
            Enviar correo
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-neutral-500 transition-colors hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-neutral-500 transition-colors hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
