import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import type { CaseStudy as CaseData, Stat } from "@/content/cases/types";
import button from "./Button.module.css";
import styles from "./CaseStudy.module.css";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

function Stats({ items, className }: { items: Stat[]; className: string }) {
  return (
    <ul className={`${styles.stats} ${className}`}>
      {items.map((s, i) => (
        <li key={i} className={styles.stat} data-stat>
          <strong>
            {s.value}
            {s.unit && <span className={styles.unit}> {s.unit}</span>}
          </strong>
          <span className={styles.statLabel}>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

// 케이스 상세 본문. 데이터는 src/content/cases/*.ts
export function CaseStudy({ project, data }: { project: Project; data: CaseData }) {
  const { problem, role, process, result, learned } = data;

  return (
    <article className={`container ${styles.page}`} style={{ "--c": project.color } as React.CSSProperties}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{data.eyebrow}</p>
        <h1 className={styles.title}>{project.name}</h1>
        <p className={styles.summary}>{data.summary}</p>
      </header>

      <div className={styles.cover}>
        <Image src={data.cover.src} alt={data.cover.alt} width={data.cover.width} height={data.cover.height}
          sizes="(max-width: 1240px) 100vw, 1160px" priority />
      </div>

      <Section title="문제">
        <p className={styles.quote}>{problem.quote}</p>
        <p>
          {problem.context.map((c, i) => (
            <span key={c.label}>
              {i > 0 && " · "}
              <b className={styles.strong}>{c.label}</b> {c.text}
            </span>
          ))}
          {problem.story && ` ${problem.story}`}
        </p>
        {problem.stats && <Stats items={problem.stats} className={styles.statsProblem} />}
        {problem.source && <p className={styles.caption}>{problem.source}</p>}
        {problem.callout && (
          <div className={styles.box}>
            <h3 className={styles.itemTitle}>{problem.callout.title}</h3>
            <p className={styles.calloutText}>{problem.callout.text}</p>
          </div>
        )}
      </Section>

      <Section title="내 역할 · 판단">
        <p>{role.line}</p>
        <div className={styles.decisions}>
          {role.decisions.map((d) => (
            <div key={d.title}>
              <h3 className={styles.itemTitle}>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="과정">
        <p>{process.intro}</p>
        <div className={styles.split}>
          {([["ai", process.ai], ["mine", process.mine]] as const).map(([key, col]) => (
            <div key={key} className={styles.box} {...{ [`data-${key}`]: true }}>
              <h3 className={styles.boxTitle}>{col.title}</h3>
              <ul className={styles.list}>
                {col.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="결과">
        {result.stats && <Stats items={result.stats} className={styles.statsResult} />}
        <table className={styles.compare} data-compare>
          <tbody>
            {result.compare.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {result.images.length === 1 ? (
          <div className={styles.shot}>
            <Image src={result.images[0].src} alt={result.images[0].alt} width={result.images[0].width}
              height={result.images[0].height} sizes="320px" />
          </div>
        ) : (
          <div className={styles.shots}>
            {result.images.map((img) => (
              <figure key={img.src} className={styles.shotItem}>
                <div className={styles.shotFrame}>
                  <Image src={img.src} alt={img.alt} width={img.width} height={img.height}
                    sizes="(max-width: 767px) 90vw, 300px" />
                </div>
                {img.caption && <figcaption className={styles.caption}>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
      </Section>

      <Section title="배운 점">
        <p className={styles.quote}>{learned.headline}</p>
        {learned.paragraphs.map((p) => (
          <p key={p.label}>
            {p.label}: {p.text}
          </p>
        ))}
      </Section>

      <Section title="링크">
        <ul className={button.row}>
          {data.links.map((l) => (
            <li key={l.label}>
              {l.href ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer"
                  className={`${button.button} ${l.primary ? button.primary : button.secondary}`}>
                  {l.label}
                </a>
              ) : (
                <span className={`${button.button} ${button.pending}`}>{l.label}</span>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <nav className={styles.pager} aria-label="프로젝트 이동">
        {[data.pager.left, data.pager.right].map((l) => (
          <Link key={l.href} href={l.href} className={`${button.button} ${button.secondary}`}>
            {l.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}
