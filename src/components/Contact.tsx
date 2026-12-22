import { contact, sectionTitles } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
      <SectionTitle id="contact-title" {...sectionTitles.contact} />
      <ul className={styles.links}>
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>
          <a href={contact.github.href} target="_blank" rel="noopener noreferrer">
            {contact.github.label}
          </a>
        </li>
      </ul>
    </section>
  );
}
