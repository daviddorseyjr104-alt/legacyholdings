"use client";

import { useRef, useState } from "react";
import { BrandSymbol } from "@/components/brand/Logo";
import { gsap, useGSAP } from "@/lib/gsap";

declare global {
  interface Window {
    __lhIntroDone?: boolean;
  }
}

export const INTRO_EVENT = "lh:intro-done";

function finish() {
  window.__lhIntroDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
}

/** Run `cb` once the opening sequence has finished (or immediately). */
export function onIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__lhIntroDone) {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_EVENT, cb, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, cb);
}

/**
 * Opening title card: the symbol draws itself, then the curtain lifts.
 * Plays once per session, ~1.6s, and is skipped entirely for reduced motion.
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = ref.current!;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem("lh-intro") === "1";
        sessionStorage.setItem("lh-intro", "1");
      } catch {}

      if (reduced || seen) {
        setGone(true);
        finish();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setGone(true),
      });
      tl.to(el.querySelectorAll(".draw-line"), { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.12 })
        .from(el.querySelector("[data-core]"), { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(2)" }, "-=0.35")
        .from(el.querySelectorAll("[data-intro-text]"), { opacity: 0, y: 8, duration: 0.6, stagger: 0.08 }, "-=0.45")
        .add(finish, "+=0.1")
        .to(el.querySelector("[data-intro-inner]"), { opacity: 0, y: -24, duration: 0.5, ease: "power2.in" }, "<")
        .to(el, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "<0.15");
    },
    { scope: ref },
  );

  if (gone) return null;

  return (
    <div
      ref={ref}
      id="lh-intro"
      aria-hidden
      className="intro-failsafe fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
    >
      <div data-intro-inner className="flex flex-col items-center gap-6">
        <BrandSymbol animated className="h-14 w-14 text-ivory" />
        <p className="flex gap-[0.55em] text-[12px] tracking-[0.42em] uppercase">
          <span data-intro-text className="font-semibold text-ivory">Legacy</span>
          <span data-intro-text className="text-steel">Holdings</span>
        </p>
      </div>
    </div>
  );
}
