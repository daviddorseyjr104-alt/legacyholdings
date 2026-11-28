"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type SplitProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts once triggered. */
  delay?: number;
  /** Animate immediately on mount instead of on scroll. */
  immediate?: boolean;
  /** "lines" for paragraphs/headlines, "words" for short display lines. */
  by?: "lines" | "words";
  stagger?: number;
  id?: string;
};

/**
 * Masked line/word reveal. The full text is server-rendered and readable
 * without JavaScript; SplitText only enhances it (and keeps an aria-label).
 */
export function SplitReveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  immediate = false,
  by = "lines",
  stagger,
  id,
}: SplitProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let tween: gsap.core.Tween | undefined;
        const split = SplitText.create(el, {
          type: by === "lines" ? "lines" : "words",
          mask: by,
          linesClass: "split-line",
          wordsClass: "split-word",
          autoSplit: true,
          onSplit(self) {
            tween?.kill();
            const targets = by === "lines" ? self.lines : self.words;
            tween = gsap.from(targets, {
              yPercent: 115,
              duration: 1.35,
              ease: "expo.out",
              stagger: stagger ?? (by === "lines" ? 0.12 : 0.06),
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
            return tween;
          },
        });
        gsap.set(el, { visibility: "visible" });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Staggered fade-up for any descendants marked with `data-reveal`.
 */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
  stagger = 0.1,
  start = "top 85%",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  stagger?: number;
  start?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current);
        if (!items.length) return;
        gsap.from(items, {
          y: 36,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger,
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
