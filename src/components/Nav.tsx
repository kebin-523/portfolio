import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Nav.module.css";

const links = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "/#contact", label: "연락" },
];

export function Nav() {
  return (
    <nav className={styles.nav} aria-label="주요 메뉴">
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.name}>{site.navTitle}</Link>
        <ul className={styles.list}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.link}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
