"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { comingSoon, projects } from "@/content/projects";
import { CaseCursor } from "./CaseCursor";
import styles from "./ProjectStack.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// DESIGN.md 6장: 젖혀지는 각도 15°, 뒤 카드 간격 40px, 깊이 30px, 카드 한 장에 화면 1.0배
const STACK = { rotateX: 15, gap: 40, depth: 30, scrollPerCard: 1 };

export function ProjectStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
  }, []);

  useGSAP(
    () => {
      if (!live) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-project]", wrapRef.current);
      items.forEach((it, i) =>
        gsap.set(it, { y: i * STACK.gap, z: -i * STACK.depth, zIndex: items.length - i }),
      );
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 96px",
          end: () => "+=" + innerHeight * STACK.scrollPerCard * (items.length - 1),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      items.forEach((it, k) => {
        if (k === items.length - 1) return;
        tl.to(it, { y: () => -innerHeight, rotateX: STACK.rotateX, ease: "none", duration: 1 }, k);
        items.slice(k + 1).forEach((n, j) =>
          tl.to(n, { y: j * STACK.gap, z: -j * STACK.depth, ease: "none", duration: 1 }, k),
        );
      });
      const refresh = () => ScrollTrigger.refresh();
      addEventListener("load", refresh);
      return () => removeEventListener("load", refresh);
    },
    { dependencies: [live], scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.list} data-live={live || undefined}>
        {projects.map((p) => (
          <article key={p.slug} data-project={p.slug} className={styles.item}>
            <div className={styles.card} style={{ "--c": p.color } as React.CSSProperties} data-case>
              <Link href={`/projects/${p.slug}`} className={styles.cover} tabIndex={-1} aria-hidden="true" />
              <div className={styles.text}>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.oneLine}>{p.oneLine}</p>
                <p className={styles.result}>
                  <strong>{p.result.value}</strong>
                  <span>{p.result.source}</span>
                </p>
                <ul className={styles.tags}>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={`/projects/${p.slug}`} className={styles.more}>
                  케이스 스터디 보기
                </Link>
              </div>
              <div className={styles.gallery}>
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  width={1920}
                  height={1440}
                  sizes="(max-width: 760px) 90vw, 560px"
                />

              </div>
            </div>
          </article>
        ))}
        <article data-project="soon" className={styles.item}>
          <div className={`${styles.card} ${styles.soon}`}>
            <div className={styles.text}>
              <h3 className={styles.name}>{comingSoon.name}</h3>
              <p className={styles.oneLine}>{comingSoon.oneLine}</p>
            </div>
            <div className={styles.gallery} aria-hidden="true">
              {comingSoon.name}
            </div>
          </div>
        </article>
      </div>
      {live && <CaseCursor scope={wrapRef} />}
    </div>
  );
}
