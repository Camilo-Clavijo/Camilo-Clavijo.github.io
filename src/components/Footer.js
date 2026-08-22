import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-2 text-xs text-neutral-600 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Todos los
          derechos reservados.
        </p>
        <p className="font-mono">Diseñado y construido a mano.</p>
      </div>
    </footer>
  );
}
