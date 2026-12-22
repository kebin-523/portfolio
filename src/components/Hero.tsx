"use client";

import { useEffect, useRef, useState } from "react";
import { capabilities, hero, site } from "@/content/site";
import styles from "./Hero.module.css";

// DESIGN.md 6장: 스크롤 14%·38%·62%에서 한 장씩
const STEPS = [0.14, 0.38, 0.62];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(STEPS.length);
      return;
    }
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const total = el.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      setCount(STEPS.filter((s) => p >= s).length);
      setStarted(p > 0.02);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  let i = 0;
  return (
    <section ref={heroRef} id="hero" className={styles.hero} aria-label="첫 화면">
      <div className={styles.stage}>
        <div className={`container ${styles.copy}`}>
          <h1 className={styles.title}>
            {hero.lines.map((line, r) => (
              <span key={r} className={styles.row}>
                {line.map((w, k) => (
                  <span key={k}>
                    <span className={styles.word} style={{ "--i": i++ } as React.CSSProperties}>{w}</span>
                    {k < line.length - 1 ? " " : r < hero.lines.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className={styles.name}>
            {site.role} <b>{site.name}</b>
          </p>
        </div>

        <div className={styles.cards}>
          {capabilities.map((c, n) => (
            <article
              key={c.name}
              data-card
              data-on={n < count ? "true" : "false"}
              className={`${styles.card} ${styles[`c${n + 1}`]} ${styles[c.tone]}`}
            >
              <h2 className={styles.cardName}><mark>{c.name}</mark></h2>
              <p className={styles.sentence}>{c.sentence}</p>
              <p className={styles.evidence}>{c.evidence}</p>
            </article>
          ))}
        </div>

        <p className={styles.hint} data-hidden={started || undefined}>{hero.hint}</p>
        <div className={styles.dots} role="img" aria-label={`대표 역량 ${capabilities.length}개 중 ${count}개`}>
          {capabilities.map((c, n) => (
            <span key={c.name} data-on={n < count || undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
