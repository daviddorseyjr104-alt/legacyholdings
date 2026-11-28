"use client";

import { useRef } from "react";
import { Media } from "@/components/media/Media";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { legacyPanels } from "@/content/media";
import { legacy } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Legacy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-panel]", root.current).forEach((panel) => {
          const inner = panel.querySelector("[data-panel-inner]");
          gsap.fromTo(
            panel,
            { clipPath: "inset(18% 8% 18% 8%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "expo.out",
              duration: 1.8,
              scrollTrigger: { trigger: panel, start: "top 85%", once: true },
            },
          );
          gsap.fromTo(
            inner,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.08,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-ledger-line]", root.current).forEach((line, i) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.4,
            ease: "expo.inOut",
            delay: i * 0.08,
            scrollTrigger: { trigger: line, start: "top 92%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="legacy" aria-labelledby="legacy-heading" className="relative bg-obsidian px-gutter py-28 sm:py-36 lg:py-48">
      <SectionRule index="01" label={legacy.eyebrow} />

      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SplitReveal as="h2" id="legacy-heading" className="text-headline max-w-[14ch] font-serif text-ivory">
              {legacy.headline}
            </SplitReveal>
            <RevealGroup className="mt-10 max-w-[36rem] space-y-6 text-lede text-ivory/70">
              {legacy.body.map((p) => (
                <p key={p} data-reveal>
                  {p}
                </p>
              ))}
            </RevealGroup>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          <Panel index={0} className="col-span-2 aspect-[16/11]" caption="Craft" />
          <Panel index={1} className="aspect-[3/4] sm:mt-24" caption="Stewardship" />
          <Panel index={2} className="aspect-[3/4]" caption="Continuity" />
        </div>
      </div>

      {/* The ledger */}
      <div className="mt-28 lg:mt-40">
        <h3 className="text-eyebrow mb-10 text-steel">{legacy.ledgerTitle}</h3>
        <dl>
          {legacy.ledger.map((row, i) => (
            <div key={row.item} className="relative flex items-baseline justify-between gap-6 py-6 sm:py-8">
              <span data-ledger-line aria-hidden className="absolute inset-x-0 top-0 h-px bg-[var(--line-strong)]" />
              <dt className="flex items-baseline gap-6 sm:gap-10">
                <span aria-hidden className="text-eyebrow w-6 shrink-0 text-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-title text-ivory/90">{row.item}</span>
              </dt>
              <dd className="text-eyebrow shrink-0 text-right text-bronze">{legacy.ledgerValue}</dd>
            </div>
          ))}
        </dl>
        <div className="relative pt-8">
          <span data-ledger-line aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-ivory/40" />
          <p className="font-serif text-title text-ivory italic">And yet, it is everything the business is built on.</p>
        </div>
      </div>
    </section>
  );
}

function Panel({ index, className, caption }: { index: number; className: string; caption: string }) {
  return (
    <figure data-panel className={`relative overflow-hidden bg-charcoal ${className}`}>
      <div data-panel-inner className="absolute inset-0 will-change-transform">
        <Media slot={legacyPanels[index]} className="h-full w-full" sizes="(min-width:1024px) 50vw, 100vw" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
      <figcaption className="text-eyebrow absolute bottom-5 left-5 flex items-center gap-3 text-ivory/80">
        <span className="text-bronze">{String(index + 1).padStart(2, "0")}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
