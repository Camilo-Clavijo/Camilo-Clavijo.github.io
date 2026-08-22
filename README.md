# Portafolio — Next.js + Tailwind + Framer Motion

Portafolio estático, minimalista y en dark mode, listo para GitHub Pages.

## 🚀 Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## ✍️ Editar contenido

Toda la información (nombre, bio, skills, proyectos, experiencia) vive en un único archivo:

```
src/data/portfolio.js
```

Para agregar un proyecto nuevo, añade un objeto al array `projects`:

```js
{
  title: "Mi proyecto",
  description: "Qué hace y qué problema resuelve.",
  tags: ["Next.js", "Tailwind"],
  liveUrl: "https://...",
  githubUrl: "https://github.com/...",
  image: null, // o una ruta en /public, ej: "/projects/mi-proyecto.png"
  featured: false,
}
```

Si `image` es `null`, la tarjeta usa automáticamente un fallback tipográfico minimalista — no necesitas preparar una imagen para publicar un proyecto.

## 📦 Build estático

```bash
npm run build
```

Esto genera la carpeta `out/`, lista para publicarse como sitio estático (config `output: 'export'` en `next.config.js`).

## 🌐 Desplegar en GitHub Pages

**Opción A — Automático (recomendado):** el repo incluye `.github/workflows/deploy.yml`.
1. Sube el proyecto a un repositorio de GitHub.
2. Ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.
3. Haz push a `main`: el workflow construye y publica el sitio automáticamente.

**Importante — `basePath`:** si tu sitio se publica en `https://<usuario>.github.io/<nombre-repo>/` (páginas de proyecto, no de usuario), abre `next.config.js` y descomenta las líneas `basePath` / `assetPrefix`, ajustando `repoName` con el nombre exacto de tu repositorio. Si usas un dominio de usuario (`https://<usuario>.github.io/`) o un dominio propio, déjalo comentado.

**Opción B — Manual:**
```bash
npm run build
# Publica el contenido de /out en la rama gh-pages con la herramienta que prefieras
```

## 🧱 Stack

- Next.js 14 (App Router) — JavaScript puro
- Tailwind CSS (dark mode nativo)
- Framer Motion (animaciones de scroll y microinteracciones)
- lucide-react (iconografía)
