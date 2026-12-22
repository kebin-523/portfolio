"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./ProjectStack.module.css";

// "케이스 스터디 보기" 커서: 0.35초 늦게 따라옴, 나타날 때 0.3초, 사라질 때 0.25초. 정밀 포인터에서만
export function CaseCursor({ scope }: { scope: React.RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!matchMedia("(pointer: fine)").matches || !scope.current) return;
    const cur = ref.current!;
    gsap.set(cur, { scale: 0.6 });
    const xTo = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const show = () => gsap.to(cur, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" });
    const hide = () => gsap.to(cur, { opacity: 0, scale: 0.6, duration: 0.25 });
    const cards = scope.current.querySelectorAll<HTMLElement>("[data-case]");
    addEventListener("pointermove", move);
    cards.forEach((c) => {
      c.addEventListener("pointerenter", show);
      c.addEventListener("pointerleave", hide);
    });
    return () => {
      removeEventListener("pointermove", move);
      cards.forEach((c) => {
        c.removeEventListener("pointerenter", show);
        c.removeEventListener("pointerleave", hide);
      });
    };
  });

  // body에 직접 붙인다. 고정(pin)된 카드 더미 안에 두면 GSAP의 transform 때문에
  // position: fixed가 화면이 아니라 카드 더미를 기준으로 잡혀 마우스와 멀어진다.
  return createPortal(
    <div ref={ref} className={styles.cursor} aria-hidden="true" data-case-cursor>
      케이스 스터디 보기
      <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 11 11 3M5 3h6v6" />
      </svg>
    </div>,
    document.body,
  );
}
