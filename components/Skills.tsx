const skills = [
  { area: "Lenguajes y frontend", tools: "JavaScript, TypeScript, SQL, Python, React, Next.js, HTML y CSS." },
  { area: "Backend y seguridad", tools: "Node.js, Express.js, APIs REST, JWT, Zod y Supabase Auth. Autenticación, permisos por rol y sesiones." },
  { area: "Datos", tools: "PostgreSQL, MongoDB y migraciones con Supabase CLI." },
  { area: "Pruebas y entrega", tools: "Vitest, Postman, Git, GitHub, Vercel y Resend." },
];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="mb-16 scroll-mt-24 sm:mb-20" aria-labelledby="skills-title">
      <h2 id="skills-title" className="mb-6 text-3xl font-bold text-white">Habilidades técnicas</h2>
      <dl className="grid gap-x-8 gap-y-5 border-y border-slate-800 py-6 sm:grid-cols-2">
        {skills.map(({ area, tools }) => (
          <div key={area}>
            <dt className="mb-1 font-semibold text-white">{area}</dt>
            <dd className="text-sm leading-relaxed text-slate-300">{tools}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300">
        Cuando programo, me apoyo en herramientas de IA para entender código, probar una idea o encontrar dónde falla algo. Después reviso y pruebo los cambios.
      </p>
    </section>
  );
}
