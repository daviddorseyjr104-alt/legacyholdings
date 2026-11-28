"use client";

import { useRef, useState } from "react";
import { Media } from "@/components/media/Media";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { philosophy } from "@/content/site";
import { philosophyMedia } from "@/content/media";

export function Philosophy() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = philosophy.principles.length;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in map) next = (i + map[e.key] + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="philosophy" aria-labelledby="philosophy-heading" className="relative overflow-hidden bg-graphite py-28 sm:py-36 lg:py-48">
      <div className="px-gutter">
        <SectionRule index="02" label={philosophy.eyebrow} />
        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitReveal as="h2" id="philosophy-heading" className="text-display font-serif text-ivory">
              {philosophy.headline}
            </SplitReveal>
          </div>
          <RevealGroup className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p data-reveal className="text-lede text-ivory/70">
              {philosophy.intro}
            </p>
          </RevealGroup>
        </div>

        {/* Desktop: interactive principles */}
        <div className="mt-20 hidden gap-12 lg:mt-28 lg:grid lg:grid-cols-12">
          <div role="tablist" aria-label="Our four principles" aria-orientation="vertical" className="col-span-5 border-t hairline">
            {philosophy.principles.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.n}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`principle-tab-${i}`}
                  aria-selected={on}
                  aria-controls="principle-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onPointerEnter={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="group relative flex w-full items-start gap-8 border-b hairline py-8 text-left xl:py-10"
                >
                  <span
                    aria-hidden
                    className={`absolute top-0 left-0 h-px bg-bronze transition-all duration-700 ease-cine ${on ? "w-full" : "w-0"}`}
                    style={{ marginTop: -1 }}
                  />
                  <span className={`text-eyebrow pt-2 transition-colors duration-500 ${on ? "text-bronze" : "text-steel"}`}>{p.n}</span>
                  <span
                    className={`text-title font-serif transition-all duration-700 ease-cine ${
                      on ? "translate-x-2 text-ivory" : "text-ivory/40 group-hover:text-ivory/70"
                    }`}
                  >
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="principle-panel"
            role="tabpanel"
            aria-labelledby={`principle-tab-${active}`}
            className="col-span-7 col-start-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
              {philosophy.principles.map((p, i) => {
                const on = i === active;
                return (
                  <div
                    key={p.n}
                    aria-hidden={!on}
                    className="absolute inset-0 transition-[clip-path,transform] duration-[1400ms] ease-cine"
                    style={{
                      clipPath: on ? "inset(0 0 0 0)" : i < active ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
                      transform: on ? "scale(1)" : "scale(1.08)",
                      zIndex: on ? 2 : 1,
                    }}
                  >
                    <Media slot={philosophyMedia[i]} className="h-full w-full" sizes="(min-width:1024px) 60vw, 100vw" />
                  </div>
                );
              })}
              <div aria-hidden className="absolute inset-0 z-[3] bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-[4] grid grid-cols-[auto_1fr] gap-8 p-8 xl:p-10">
                <span className="font-serif text-[clamp(4rem,7vw,7.5rem)] leading-[0.8] text-bronze/90" aria-hidden>
                  {philosophy.principles[active].n}
                </span>
                <p key={active} className="max-w-md self-end text-lede text-ivory/85 motion-safe:animate-[fadeUp_0.9s_var(--ease-cine)_both]">
                  {philosophy.principles[active].body}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & tablet: stacked principles */}
        <RevealGroup as="ol" className="mt-16 space-y-14 lg:hidden">
          {philosophy.principles.map((p, i) => (
            <li key={p.n} data-reveal>
              <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                <Media slot={philosophyMedia[i]} className="h-full w-full" sizes="100vw" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
                <span aria-hidden className="absolute bottom-4 left-5 font-serif text-6xl leading-none text-bronze/90">
                  {p.n}
                </span>
              </div>
              <h3 className="text-title mt-6 font-serif text-ivory">{p.title}</h3>
              <p className="mt-3 text-ivory/70">{p.body}</p>
            </li>
          ))}
        </RevealGroup>
      </div>

      {/* Tenets marquee */}
      <div className="mt-28 border-y hairline py-8 lg:mt-36" aria-label="Our philosophy, in five lines">
        <ul className="sr-only">
          {philosophy.tenets.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div aria-hidden className="group flex overflow-hidden">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center motion-safe:animate-[marquee_60s_linear_infinite] group-hover:[animation-play-state:paused]">
              {philosophy.tenets.map((t) => (
                <span key={t} className="flex items-center whitespace-nowrap">
                  <span className="px-8 font-serif text-[clamp(1.75rem,3.2vw,3.25rem)] text-ivory/85 italic">{t}</span>
                  <span className="h-2 w-2 bg-bronze" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
