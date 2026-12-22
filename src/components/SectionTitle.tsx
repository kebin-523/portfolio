"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./SectionTitle.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = { id?: string; muted: string; main: string };

// 두 줄 섹션 제목. 화면에 들어올 때 단어마다 0.04초 간격, 한 단어 0.6초로 한 번 떠오름
export function SectionTitle({ id, muted, main }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(ref.current!.querySelectorAll(`.${styles.word}`), {
      opacity: 0, yPercent: 40, duration: 0.6, stagger: 0.04, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
    });
  }, { scope: ref });

  const words = (s: string) => s.split(" ").map((w, i, a) => (
    <span key={i}><span className={styles.word}>{w}</span>{i < a.length - 1 ? " " : ""}</span>
  ));

  return (
    <h2 ref={ref} id={id} className={styles.title}>
      <span className={styles.muted}>{words(muted)}</span>{" "}
      <span className={styles.main}>{words(main)}</span>
    </h2>
  );
}
