"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

const links = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`w-full max-w-3xl flex items-center justify-between rounded-full border border-border px-4 py-2.5 backdrop-blur-xl transition-colors duration-300 ${
          scrolled ? "bg-black/60" : "bg-black/30"
        }`}
      >
        <a
          href="#"
          className="font-mono text-sm text-neutral-100 tracking-tight hover:text-white transition-colors"
        >
          {personalInfo.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
          <span className="text-neutral-600">.</span>
        </a>

        <ul className="hidden sm:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 text-sm text-neutral-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="sm:hidden text-sm text-neutral-300 hover:text-white transition-colors px-2"
        >
          Menú
        </a>
      </nav>
    </motion.header>
  );
}
