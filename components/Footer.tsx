import { Github, Linkedin, Mail } from "lucide-react";
import { nombre } from "@/data/perfil";

export default function Footer() {
  return (
    <footer id="contacto" tabIndex={-1} className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-10 sm:px-8">
      <div className="border-t border-slate-800 pt-8">
        <h2 className="mb-5 text-2xl font-bold text-white">Contacto</h2>
        <div className="flex flex-wrap gap-3">
          <a className="portfolio-link" href="mailto:javierhermosilla0@gmail.com">
            <Mail size={17} aria-hidden="true" /> Enviar correo
          </a>
          <a className="portfolio-link" href="https://www.linkedin.com/in/javier-hermosilla-cabezas/" target="_blank" rel="noopener noreferrer">
            <Linkedin size={17} aria-hidden="true" /> LinkedIn
          </a>
          <a className="portfolio-link" href="https://github.com/JavierHermosilla" target="_blank" rel="noopener noreferrer">
            <Github size={17} aria-hidden="true" /> GitHub
          </a>
        </div>
        <p className="mt-8 text-sm text-slate-400">{nombre} · Santiago, Chile</p>
      </div>
    </footer>
  );
}
