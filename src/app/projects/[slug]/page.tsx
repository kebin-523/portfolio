import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { getCase } from "@/content/cases";
import { caseSteps, getProject, projects } from "@/content/projects";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: `${project.name} · 김은빈`, description: project.oneLine } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const data = getCase(slug);
  if (data) return <CaseStudy project={project} data={data} />;

  // 케이스 내용이 아직 없으면 뼈대: brand.md 8장 여섯 단계의 제목만
  return (
    <article className={`container ${styles.page}`} style={{ "--c": project.color } as React.CSSProperties}>
      <header className={styles.header}>
        <h1 className={styles.title}>{project.name}</h1>
        <p className={styles.oneLine}>{project.oneLine}</p>
      </header>
      <div className={styles.band} aria-hidden="true" />
      <div className={styles.steps}>
        {caseSteps.map((s) => (
          <section key={s} className={styles.step}>
            <h2>{s}</h2>
          </section>
        ))}
      </div>
    </article>
  );
}
