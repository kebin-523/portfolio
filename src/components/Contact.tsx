import { contact, sectionTitles } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import styles from "./Contact.module.css";

export function Contact() {
  const { email, github } = contact;
  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
      <SectionTitle id="contact-title" {...sectionTitles.contact} />
      <ul className={styles.links}>
        <li>
          <a href={email.href} className={`${styles.button} ${styles.primary}`}>
            {email.label} · {email.value}
          </a>
        </li>
        <li>
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.button} ${styles.secondary}`}
          >
            {github.label} · {github.value}
          </a>
        </li>
      </ul>
    </section>
  );
}
