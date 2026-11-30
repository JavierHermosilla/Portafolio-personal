import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { TechnologyList } from "@/components/ProjectCards";
import { nombre } from "@/data/perfil";
import { hendaFlux } from "@/data/proyectos";

const socialImage = "/hendaflux-pos-demo.jpg";
const title = `HendaFlux · Caso de estudio | ${nombre}`;
const description =
  "Cómo diseñé y desarrollé HendaFlux, un SaaS de punto de venta, caja e inventario para pequeños comercios.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: hendaFlux.caso },
  openGraph: { title, description, url: hendaFlux.caso, type: "article", locale: "es_CL", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const architecture = [
  {
    title: "Interfaz y lógica de negocio",
    text: "Desarrollé el punto de venta, el catálogo, el carrito y los paneles de gestión con React y TypeScript. Usé Next.js para ejecutar operaciones del negocio en el servidor y desplegué la aplicación en Vercel con dominio propio.",
  },
  {
    title: "Sesiones, roles y datos",
    text: "Implementé registro, confirmación por correo, manejo de sesiones y rutas protegidas con Supabase Auth. Apliqué permisos por rol y políticas de seguridad por fila en PostgreSQL para separar los datos de cada comercio. Gestioné los cambios de esquema con migraciones de Supabase CLI.",
  },
  {
    title: "Suscripciones y correo",
    text: "Integré Mercado Pago para el cobro recurrente y el procesamiento de notificaciones de pago. Configuré Resend para el correo transaccional.",
  },
  {
    title: "Pruebas y revisión",
    text: "Escribí pruebas con Vitest para la lógica de carrito, stock por peso, cálculos de cobro y suscripciones. Usé Codex para explorar y revisar implementaciones. Conservé la responsabilidad sobre las decisiones y la validación de los cambios.",
  },
];

export default function HendaFluxCaseStudy() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <main id="contenido" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <Link className="portfolio-link mb-8" href="/#proyectos">
          <ArrowLeft size={17} aria-hidden="true" /> Volver a proyectos
        </Link>

        <header className="mb-10 border-b border-slate-800 pb-8">
          <p className="mb-3 text-sm font-semibold text-emerald-300">Startup propia en etapa inicial · {hendaFlux.periodo}</p>
          <h1 className="mb-4 text-5xl font-black tracking-tight text-white sm:text-7xl">HendaFlux</h1>
          <p className="mb-4 text-xl font-semibold text-blue-200 sm:text-2xl">Gestión comercial y punto de venta para pequeños negocios</p>
          <p className="mb-6 max-w-3xl leading-relaxed text-slate-300">
            Creé HendaFlux para centralizar el trabajo diario de un comercio. Diseñé y desarrollé la aplicación, desde la interfaz de venta hasta la persistencia, los permisos y el despliegue. El sistema reúne ventas, tickets, caja, compras y un catálogo de productos, servicios e insumos.
          </p>
          <a className="portfolio-link portfolio-link-primary" href={hendaFlux.sitio} target="_blank" rel="noopener noreferrer">
            Visitar HendaFlux <ExternalLink size={17} aria-hidden="true" />
          </a>
        </header>

        <section aria-labelledby="flujo-title" className="mb-12 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="flujo-title" className="mb-4 text-3xl font-bold text-white">Cómo funciona una venta</h2>
            <p className="mb-4 leading-relaxed text-slate-300">
              Con un turno de caja abierto, el vendedor busca productos, agrega unidades o peso al carrito y selecciona el medio de pago. En efectivo, la aplicación muestra el ajuste de redondeo y el vuelto. Al completar el cobro, genera el ticket, registra el movimiento y actualiza el stock.
            </p>
            <div className="rounded-xl border border-blue-500/40 bg-slate-900 p-5">
              <h3 className="mb-2 font-semibold text-blue-200">Venta validada con datos de prueba</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                En una prueba a 768 px, vendí 250 g de marraqueta y una unidad de arroz. El ticket registró un total comercial de $2.238 CLP, un cobro en efectivo de $2.240 y un vuelto de $760 al recibir $3.000. El stock de marraqueta bajó de 12 a 11,75 kg y el catálogo reflejó el cambio sin recargar.
              </p>
            </div>
          </div>
          <figure>
            <Image
              src={socialImage}
              alt="Punto de venta de HendaFlux con un catálogo de prueba, dos productos en el carrito y el vuelto del cobro en efectivo."
              width={1024}
              height={900}
              sizes="(min-width: 1152px) 585px, (min-width: 1024px) 52vw, 100vw"
              className="h-auto w-full rounded-xl border border-slate-700"
            />
            <figcaption className="mt-2 text-sm text-slate-400">Punto de venta a 1024 px con datos sintéticos.</figcaption>
          </figure>
        </section>

        <section aria-labelledby="arquitectura-title" className="mb-12">
          <h2 id="arquitectura-title" className="mb-5 text-3xl font-bold text-white">Qué implementé</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {architecture.map(({ title, text }) => (
              <article key={title} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="tecnologias-title" className="mb-12">
          <h2 id="tecnologias-title" className="mb-4 text-2xl font-bold text-white">Tecnologías</h2>
          <TechnologyList items={[...hendaFlux.tecnologias, "React", "Mercado Pago", "Resend", "Git"]} />
        </section>
      </main>
      <Footer />
    </>
  );
}
