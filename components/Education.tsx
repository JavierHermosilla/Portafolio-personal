import { ExternalLink } from "lucide-react";

export default function Education() {
  return (
    <section id="formacion" tabIndex={-1} className="mb-16 scroll-mt-24 sm:mb-20" aria-labelledby="education-title">
      <h2 id="education-title" className="mb-6 text-3xl font-bold text-white">Formación e idiomas</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">Ingeniería en Informática</h3>
          <p className="mt-2 text-sm text-slate-300">Duoc UC, sede Puente Alto · Titulado en 2026</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            <strong className="text-slate-200">Inglés.</strong> Nivel medio-alto en lectura y escritura. Nivel medio en comunicación oral.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">Oracle Next Education · Alura Latam</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Programa Front-end G5 · 326 horas · 2023</p>
          <a className="portfolio-link mt-4" href="https://app.aluracursos.com/program/certificate/0e5af26b-0bfb-4b63-8e1d-5bb0ad10df28" target="_blank" rel="noopener noreferrer">
            Ver certificado de Alura <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
