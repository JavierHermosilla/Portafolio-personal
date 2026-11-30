import { ArrowDown, Download, Mail } from "lucide-react";
import { cargo, nombre } from "@/data/perfil";

export default function Hero() {
  return (
    <header id="hero" tabIndex={-1} className="mb-16 scroll-mt-24 border-b border-slate-800 pb-10 pt-9 sm:mb-20 sm:pb-14 sm:pt-14">
      <p className="mb-4 text-sm font-semibold text-blue-300">Ingeniero en Informática · Santiago, Chile</p>
      <h1 className="mb-4 text-[clamp(2.5rem,8vw,5rem)] font-black leading-[1.05] tracking-tight text-white">{nombre}</h1>
      <p className="mb-4 text-xl font-semibold text-blue-200 sm:text-2xl">{cargo}</p>
      <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
        Desarrollo aplicaciones web con APIs REST, bases de datos y autenticación. Creé HendaFlux, mi plataforma de gestión comercial y punto de venta en producción.
      </p>
      <div className="flex flex-wrap gap-3">
        <a className="portfolio-link portfolio-link-primary" href="#proyectos">
          Ver proyectos <ArrowDown size={18} aria-hidden="true" />
        </a>
        <a className="portfolio-link" href="/CV-Javier-Hermosilla.pdf" download>
          <Download size={18} aria-hidden="true" /> Descargar CV
        </a>
        <a className="portfolio-link" href="#contacto">
          <Mail size={18} aria-hidden="true" /> Contacto
        </a>
      </div>
    </header>
  );
}
