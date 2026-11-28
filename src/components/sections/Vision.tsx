"use client";

import { useRef } from "react";
import { Media } from "@/components/media/Media";
import { OwnershipNetwork } from "@/components/three/OwnershipNetwork";
import { RevealGroup } from "@/components/ui/Reveal";
import { Guides, SectionRule } from "@/components/ui/primitives";
import { visionPlate } from "@/content/media";
import { vision } from "@/content/site";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

const YEARS = [1, 10, 25, 50, 100];

export function Vision() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("[data-vision-head]"), { type: "words", mask: "words", wordsClass: "split-word" });
        gsap.from(split.words, {
          yPercent: 110,
          duration: 1.5,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: q("[data-vision-head]")[0], start: "top 80%", once: true },
        });
        gsap.to(q("[data-arch] .draw-line"), {
          strokeDashoffset: 0,
          duration: 2.6,
          ease: "power2.inOut",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
        gsap.fromTo(
          q("[data-ruler-fill]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: q("[data-ruler]")[0], start: "top 90%", end: "top 45%", scrub: 0.6 } },
        );
        gsap.fromTo(
          q("[data-vision-bg]"),
          { yPercent: -8, scale: 1.15 },
          { yPercent: 8, scale: 1.05, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
        return () => split.revert();
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(root.current!.querySelectorAll("[data-arch] .draw-line"), { strokeDashoffset: 0 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="vision"
      aria-labelledby="vision-heading"
      className="relative isolate overflow-hidden bg-obsidian py-28 sm:py-36 lg:min-h-[110vh] lg:py-48"
    >
      {/* industrial imagery, deeply graded */}
      <div aria-hidden className="absolute inset-0 -z-20 opacity-35">
        <div data-vision-bg className="absolute inset-0">
          <Media slot={visionPlate} className="h-full w-full" />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian" />
      <Guides />
      <ArchitecturalLines />

      <OwnershipNetwork className="pointer-events-none absolute inset-x-0 top-[4vh] -z-[5] h-[62vh] opacity-90 sm:top-[2vh] sm:h-[78vh] lg:left-[22%] lg:h-[92vh]" />

      <div className="relative px-gutter">
        <SectionRule index="06" label={vision.eyebrow} />
        <h2 id="vision-heading" data-vision-head className="text-mega mt-[38vh] font-serif sm:mt-[44vh] lg:mt-[36vh]">
          <span data-vision-line className="block text-ivory/45">
            {vision.headline[0]}
          </span>
          <span data-vision-line className="block text-ivory">
            {vision.headline[1].replace(/\.$/, "")}
            <span className="text-bronze">.</span>
          </span>
        </h2>
        <RevealGroup className="mt-12 grid gap-10 lg:grid-cols-12">
          <p data-reveal className="text-lede text-ivory/75 lg:col-span-5">
            {vision.body}
          </p>
        </RevealGroup>

        {/* 100-year horizon */}
        <div data-ruler className="mt-24 lg:mt-32">
          <p className="text-eyebrow mb-6 text-steel">{vision.horizonLabel}</p>
          <div className="relative h-10" aria-hidden>
            <div className="absolute inset-x-0 top-0 h-px bg-ivory/15" />
            <div data-ruler-fill className="absolute inset-x-0 top-0 h-px origin-left bg-bronze" />
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} className="absolute top-0 h-2 w-px bg-ivory/20" style={{ left: `${i * 5}%` }} />
            ))}
            {YEARS.map((y) => (
              <span key={y} className="absolute top-0 h-4 w-px bg-bronze" style={{ left: `${y === 1 ? 0 : y}%` }} />
            ))}
          </div>
          <ol className="relative -mt-4 h-6">
            {YEARS.map((y, i) => (
              <li
                key={y}
                className={`text-eyebrow absolute whitespace-nowrap text-ivory/70 ${i === YEARS.length - 1 ? "-translate-x-full" : ""} ${
                  y === 10 ? "hidden sm:block" : ""
                }`}
                style={{ left: `${y === 1 ? 0 : y}%` }}
              >
                {vision.horizon[i]}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ArchitecturalLines() {
  return (
    <svg
      data-arch
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-[6] h-full w-full"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="rgba(242,240,233,0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <line x1="0" y1="620" x2="1600" y2="620" pathLength={1} className="draw-line" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="180" x2="1600" y2="180" pathLength={1} className="draw-line" vectorEffect="non-scaling-stroke" />
        <path d="M1600 1000 L900 180 L200 1000" pathLength={1} className="draw-line" vectorEffect="non-scaling-stroke" />
        <path d="M900 180 L900 1000" pathLength={1} className="draw-line" vectorEffect="non-scaling-stroke" />
      </g>
      <line x1="0" y1="620" x2="1600" y2="620" stroke="rgba(163,139,98,0.4)" pathLength={1} className="draw-line" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
