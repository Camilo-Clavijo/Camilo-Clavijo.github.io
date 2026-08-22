// ─────────────────────────────────────────────────────────────
// 📌 FUENTE ÚNICA DE VERDAD DEL PORTAFOLIO
// Edita este archivo para actualizar el contenido de toda la web.
// No necesitas tocar los componentes para agregar proyectos,
// habilidades o experiencia nueva.
// ─────────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Camilo Clavijo",
  role: "Desarrollador Frontend",
  tagline: "Construyo interfaces rápidas, cuidadas y fáciles de mantener.",
  bio: "Desarrollador Frontend enfocado en React y Next.js, con especial atención al detalle en performance, accesibilidad y diseño de interfaces. Me gusta el código simple y las interfaces que no necesitan explicación.",
  location: "Cúcuta, Colombia",
  availableForWork: true,
  social: {
    github: "https://github.com/Camilo-Clavijo",
    linkedin: "https://www.linkedin.com/in/camilo-clavijo-0b7740410/",
    email: "camiloclavijo06@gmail.com",
  },
};

// Agrupadas por categoría para el grid de Tech Stack.
export const skills = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL"],
  },
  {
    category: "Herramientas",
    items: ["Git & GitHub", "Figma", "Docker"],
  },
];

// ─────────────────────────────────────────────────────────────
// 📌 PROYECTOS
// Estructura lista para futuros proyectos. Deja `projects` como
// [] (vacío) para mostrar el estado "Próximamente" automáticamente.
//
// Campos:
// - title (string, requerido)
// - description (string, requerido)
// - tags (string[], requerido)
// - liveUrl (string | null)
// - githubUrl (string | null)
// - image (string | null) → si es null, se renderiza una tarjeta
//   minimalista tipográfica en su lugar (fallback automático).
// - featured (boolean, opcional) → resalta la tarjeta en el grid.
// ─────────────────────────────────────────────────────────────
export const projects = [
  // Ejemplo de referencia (bórralo o edítalo cuando tengas proyectos reales):
  // {
  //   title: "Nombre del proyecto",
  //   description:
  //     "Breve descripción de qué resuelve el proyecto y qué papel tuviste en él.",
  //   tags: ["Next.js", "Tailwind", "PostgreSQL"],
  //   liveUrl: "https://ejemplo.com",
  //   githubUrl: "https://github.com/tu-usuario/proyecto",
  //   image: null,
  //   featured: true,
  // },
];

export const experience = [
  {
    role: "Desarrollador Frontend",
    place: "WayGroup",
    period: "Presente",
    description:
      "Desarrollo de interfaces con React y Next.js, colaborando estrechamente con diseño para llevar prototipos a producción.",
  },
  {
    role: "Formación",
    place: "Servicio Nacional de Aprendizaje - SENA",
    period: "2024 — 2026",
    description:
      "Tecnología en Análisis y Desarrollo de Software, con enfoque en Desarrollo Web.",
  },
];