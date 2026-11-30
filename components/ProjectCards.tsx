import { ArrowRight, ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { hendaFlux, inventPro } from "@/data/proyectos";

export function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-slate-700 bg-slate-950/50 px-2.5 py-1 text-xs text-slate-200">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <article aria-labelledby="hendaflux-title" className="flex flex-col rounded-2xl border border-blue-500/50 bg-slate-900 p-5 sm:p-7">
        <div className="mb-4 flex items-center gap-4">
          <Image src="/hendaflux-logo.png" alt="" width={220} height={202} className="h-12 w-auto" />
          <div>
            <p className="mb-1 text-sm font-semibold text-emerald-300">Startup propia · {hendaFlux.periodo}</p>
            <h3 id="hendaflux-title" className="text-2xl font-bold text-white">{hendaFlux.nombre}</h3>
          </div>
        </div>
        <p className="mb-4 leading-relaxed text-slate-200">{hendaFlux.descripcion}</p>
        <p className="mb-5 text-sm leading-relaxed text-slate-300">
          Implementé autenticación, permisos por rol y separación de datos entre comercios. Integré suscripciones y correo transaccional, y probé flujos críticos de venta y caja.
        </p>
        <TechnologyList items={hendaFlux.tecnologias} />
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link className="portfolio-link portfolio-link-primary" href={hendaFlux.caso}>
            Leer el caso de HendaFlux <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a className="portfolio-link" href={hendaFlux.sitio} target="_blank" rel="noopener noreferrer">
            Visitar HendaFlux <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      </article>

      <article aria-labelledby="inventpro-title" className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-7">
        <p className="mb-1 text-sm font-semibold text-blue-300">Proyecto personal · {inventPro.periodo}</p>
        <h3 id="inventpro-title" className="mb-4 text-2xl font-bold text-white">{inventPro.nombre}</h3>
        <p className="mb-4 leading-relaxed text-slate-200">{inventPro.descripcion}</p>
        <p className="mb-5 text-sm leading-relaxed text-slate-300">{inventPro.aporte}</p>
        <TechnologyList items={inventPro.tecnologias} />
        <div className="mt-auto pt-6">
          <a className="portfolio-link" href={inventPro.video} target="_blank" rel="noopener noreferrer">
            <Play size={17} aria-hidden="true" /> Ver InventPro en YouTube
          </a>
        </div>
      </article>
    </div>
  );
}
