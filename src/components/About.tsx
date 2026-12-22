import { about, sectionTitles } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`container ${styles.section}`} aria-labelledby="about-title">
      <div className={styles.grid}>
        <div className={styles.left}>
          <SectionTitle id="about-title" {...sectionTitles.about} />
          <div className={styles.paragraphs}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div>
            <h3 className={styles.label}>{about.toolsTitle}</h3>
            <ul className={styles.tools} data-tools>
              {about.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className={styles.box} data-ai>
            <h3 className={styles.label}>{about.aiTitle}</h3>
            <ol className={styles.steps}>
              {about.aiSteps.map((s) => (
                <li key={s.step}>
                  <p className={styles.step}>
                    {s.step} · {s.tools}
                  </p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
