"use client";

import { useRef } from "react";
import { BrandSymbol } from "@/components/brand/Logo";
import { Founder } from "@/components/sections/Founder";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { about, philosophy } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(root.current!.querySelectorAll("[data-strike]"), {
          scaleX: 0,
          duration: 1.1,
          ease: "expo.inOut",
          stagger: 0.18,
          scrollTrigger: { trigger: root.current!.querySelector("[data-not]"), start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-heading" className="relative bg-graphite px-gutter py-28 sm:py-36 lg:py-48">
      <SectionRule index="07" label={about.eyebrow} />

      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SplitReveal as="h2" id="about-heading" className="text-headline max-w-[16ch] font-serif text-ivory">
            {about.headline}
          </SplitReveal>
        </div>
        <RevealGroup className="space-y-6 text-lede text-ivory/70 lg:col-span-5 lg:pt-24">
          {about.body.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </RevealGroup>
      </div>

      {/* Mission / Model / Vision */}
      <RevealGroup as="dl" className="mt-24 grid border-t hairline md:grid-cols-3 lg:mt-32">
        {about.pillars.map((p, i) => (
          <div
            key={p.label}
            data-reveal
            className={`border-b hairline py-10 md:border-b-0 md:py-12 ${i > 0 ? "md:border-l md:pl-10" : ""} md:pr-10`}
          >
            <dt className="text-eyebrow flex items-center gap-3 text-bronze">
              <span className="text-steel">{String(i + 1).padStart(2, "0")}</span>
              {p.label}
            </dt>
            <dd className="text-title mt-8 font-serif text-ivory">{p.text}</dd>
          </div>
        ))}
      </RevealGroup>

      <Founder />

      <div className="mt-24 grid gap-16 lg:mt-32 lg:grid-cols-12 lg:gap-12">
        {/* Values */}
        <div className="lg:col-span-6">
          <h3 className="text-eyebrow text-steel">Our values</h3>
          <RevealGroup as="ol" className="mt-8 border-t hairline" stagger={0.07}>
            {philosophy.tenets.map((t, i) => (
              <li key={t} data-reveal className="flex items-baseline gap-6 border-b hairline py-5">
                <span aria-hidden className="text-eyebrow text-bronze">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg text-ivory/85">{t}</span>
              </li>
            ))}
          </RevealGroup>
        </div>

        {/* What we are not */}
        <div data-not className="lg:col-span-5 lg:col-start-8">
          <h3 className="text-eyebrow text-steel">{about.notTitle}</h3>
          <ul className="mt-8 space-y-3">
            {about.not.map((n) => (
              <li key={n} className="font-serif text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-tight text-ivory/45">
                <span className="relative inline-block">
                  <span className="sr-only">Not </span>
                  {n}
                  <span data-strike aria-hidden className="absolute top-[55%] left-0 h-[2px] w-full origin-left bg-bronze" />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex items-start gap-4 text-ivory/75">
            <BrandSymbol className="mt-1 h-5 w-5 shrink-0 text-ivory/60" />
            {about.notNote}
          </p>
        </div>
      </div>
    </section>
  );
}
