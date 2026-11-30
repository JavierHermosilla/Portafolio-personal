import Education from "@/components/Education";
import ExperienceCard from "@/components/ExperienceCard";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectCards from "@/components/ProjectCards";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <Hero />
        <section id="proyectos" tabIndex={-1} className="mb-16 scroll-mt-24 sm:mb-20" aria-labelledby="projects-title">
          <h2 id="projects-title" className="mb-6 text-3xl font-bold text-white">Proyectos seleccionados</h2>
          <ProjectCards />
        </section>
        <section id="experiencia" tabIndex={-1} className="mb-16 scroll-mt-24 sm:mb-20" aria-labelledby="experience-title">
          <h2 id="experience-title" className="mb-6 text-3xl font-bold text-white">Experiencia</h2>
          <ExperienceCard />
        </section>
        <Skills />
        <Education />
      </main>
      <Footer />
    </>
  );
}
