"use client";

import { useState } from "react";
import { Media } from "@/components/media/Media";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionRule } from "@/components/ui/primitives";
import { industryMedia } from "@/content/media";
import { industries } from "@/content/site";

export function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section id="industries" aria-labelledby="industries-heading" className="relative bg-graphite py-28 sm:py-36 lg:py-48">
      <div className="px-gutter">
        <SectionRule index="04" label={industries.eyebrow} />
        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-8">Where we focus</Eyebrow>
            <SplitReveal as="h2" id="industries-heading" className="text-headline max-w-[18ch] font-serif text-ivory">
              {industries.headline}
            </SplitReveal>
          </div>
          <RevealGroup className="space-y-6 lg:col-span-4 lg:self-end">
            <p data-reveal className="text-lede text-ivory/70">
              {industries.intro}
            </p>
            <p data-reveal className="text-eyebrow flex gap-3 leading-relaxed text-steel normal-case tracking-[0.06em]">
              <span aria-hidden className="mt-[0.35em] h-1.5 w-1.5 shrink-0 bg-bronze" />
              {industries.disclaimer}
            </p>
          </RevealGroup>
        </div>
      </div>

      {/* ---------- Desktop: expanding panels ---------- */}
      <ul className="mt-20 hidden h-[clamp(560px,76vh,900px)] gap-2 px-gutter lg:mt-28 lg:flex" aria-label="Target industries">
        {industries.items.map((item, i) => {
          const on = i === active;
          return (
            <li
              key={item.n}
              tabIndex={0}
              aria-current={on ? "true" : undefined}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative min-w-0 cursor-default overflow-hidden bg-charcoal outline-offset-[-2px] transition-[flex-grow] duration-[1100ms] ease-cine"
              style={{ flexGrow: on ? 5.5 : 1, flexBasis: 0 }}
            >
              <div
                className="absolute inset-0 transition-transform duration-[1600ms] ease-cine"
                style={{ transform: on ? "scale(1)" : "scale(1.18)" }}
              >
                <Media slot={industryMedia[i]} className="h-full w-full" sizes="(min-width:1024px) 60vw, 100vw" />
              </div>
              <div
                aria-hidden
                className="absolute inset-0 bg-obsidian transition-opacity duration-1000 ease-cine"
                style={{ opacity: on ? 0.15 : 0.62 }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

              {/* collapsed label */}
              <div
                className="absolute inset-x-0 top-0 flex h-full flex-col items-center justify-between py-8 transition-opacity duration-500"
                style={{ opacity: on ? 0 : 1 }}
                aria-hidden
              >
                <span className="text-eyebrow text-bronze">{item.n}</span>
                <span className="text-eyebrow whitespace-nowrap text-ivory/80 [writing-mode:vertical-rl] rotate-180">{item.short}</span>
              </div>

              {/* expanded content */}
              <div
                className="absolute inset-x-0 bottom-0 p-8 transition-all duration-700 ease-cine xl:p-12"
                style={{ opacity: on ? 1 : 0, transform: on ? "translateY(0)" : "translateY(24px)", transitionDelay: on ? "250ms" : "0ms" }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-eyebrow text-bronze">{item.n}</span>
                  <span className="h-px w-10 bg-bronze/60" aria-hidden />
                  <span className="text-eyebrow text-steel">Target sector</span>
                </div>
                <h3 className="mt-6 max-w-[16ch] font-serif text-[clamp(2.25rem,3.4vw,3.75rem)] leading-[1] text-ivory">{item.title}</h3>
                <p className="mt-5 max-w-[32rem] text-lede text-ivory/75">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* ---------- Mobile/tablet: snap carousel ---------- */}
      <ul
        className="mt-16 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-gutter pb-6 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
        aria-label="Target industries"
      >
        {industries.items.map((item, i) => (
          <li key={item.n} className="relative aspect-[3/4] w-[82vw] max-w-[440px] shrink-0 snap-start overflow-hidden bg-charcoal">
            <Media slot={industryMedia[i]} className="absolute inset-0" sizes="(min-width:640px) 440px, 82vw" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/10" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="text-eyebrow text-bronze">{item.n} · Target sector</span>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-ivory">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/75">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
