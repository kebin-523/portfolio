import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { ProjectStack } from "@/components/ProjectStack";
import { SectionTitle } from "@/components/SectionTitle";
import { sectionTitles } from "@/content/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projects" className={`container ${styles.section}`} aria-labelledby="projects-title">
        <SectionTitle id="projects-title" {...sectionTitles.projects} />
        <ProjectStack />
      </section>
      <About />
      <Contact />
    </>
  );
}
