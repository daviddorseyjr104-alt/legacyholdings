"use client";

import { LockKeyhole } from "lucide-react";
import { useRef } from "react";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { ownersPlate } from "@/content/media";
import { owners } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Owners() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.fromTo(
          q("[data-owner-media]"),
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: q("[data-owner-frame]")[0], start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from(q("[data-cta-frame]"), {
          clipPath: "inset(0 50% 0 50%)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: q("[data-cta-frame]")[0], start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="owners" aria-labelledby="owners-heading" className="relative bg-obsidian px-gutter py-28 sm:py-36 lg:py-48">
      <SectionRule index="05" label={owners.eyebrow} />

      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <SplitReveal as="h2" id="owners-heading" className="text-headline max-w-[13ch] font-serif text-ivory">
            {owners.headline}
          </SplitReveal>
          <RevealGroup className="mt-10 max-w-[34rem]">
            <p data-reveal className="text-lede text-ivory/70">
              {owners.body}
            </p>
          </RevealGroup>

          <div data-owner-frame className="relative mt-14 hidden aspect-[5/4] overflow-hidden bg-charcoal lg:block">
            <div data-owner-media className="absolute -inset-y-[12%] inset-x-0">
              <Media slot={ownersPlate} className="h-full w-full" sizes="50vw" />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-obsidian/60 to-transparent" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
          <p className="text-eyebrow text-steel">{owners.listTitle}</p>
          <RevealGroup as="ul" className="mt-8 border-t hairline" stagger={0.08}>
            {owners.goals.map((g, i) => (
              <li key={g} data-reveal className="group relative border-b hairline">
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-ivory/[0.035] transition-transform duration-700 ease-cine group-hover:scale-x-100"
                />
                <div className="relative flex items-baseline gap-6 py-6 sm:py-7">
                  <span aria-hidden className="text-eyebrow text-bronze">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] leading-snug text-ivory/85 transition-transform duration-700 ease-cine group-hover:translate-x-2">
                    {g}
                  </span>
                </div>
              </li>
            ))}
          </RevealGroup>
        </div>
      </div>

      {/* Confidential conversation CTA */}
      <div data-cta-frame className="relative mt-24 overflow-hidden border border-bronze/30 bg-charcoal lg:mt-36">
        <div aria-hidden className="absolute inset-0 [background:radial-gradient(80%_120%_at_100%_0%,rgba(163,139,98,0.18),transparent_60%)]" />
        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
          <div className="lg:col-span-7">
            <p className="text-eyebrow flex items-center gap-3 text-bronze">
              <LockKeyhole className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
              {owners.cta.eyebrow}
            </p>
            <h3 className="mt-6 font-serif text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-[1] text-ivory">{owners.cta.title}</h3>
          </div>
          <div className="space-y-8 lg:col-span-5">
            <p className="text-ivory/75">{owners.cta.body}</p>
            <Button href={owners.cta.href} className="w-full sm:w-auto">
              {owners.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
