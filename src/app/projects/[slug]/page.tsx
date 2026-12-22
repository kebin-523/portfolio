import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

// 케이스 상세 뼈대: brand.md 8장 여섯 단계의 제목만. 본문은 나중에 채운다.
export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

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
