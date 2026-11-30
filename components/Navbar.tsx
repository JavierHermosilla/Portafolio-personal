"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Habilidades", href: "#skills" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" onClick={() => setOpen(false)} aria-label="Ir al inicio" className="inline-flex min-h-11 items-center text-xl font-bold text-white">
          JH<span className="text-blue-400">.</span>
        </a>
        <div className="hidden gap-6 md:flex">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-blue-300">{label}</a>
          ))}
        </div>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      <div id="mobile-navigation" hidden={!open} className="border-t border-slate-800 px-5 py-2 md:hidden">
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-md px-3 text-slate-200 hover:bg-slate-900">{label}</a>
        ))}
      </div>
    </nav>
  );
}
