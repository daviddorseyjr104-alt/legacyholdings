"use client";

import { useRef, useState } from "react";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { model } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function OperatingModel() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const manual = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = model.stages.length;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q("[data-track]")[0];

      // Scroll position drives the active stage until the visitor picks one.
      ScrollTrigger.create({
        trigger: track,
        start: "top 75%",
        end: "+=900",
        onUpdate: (self) => {
          if (manual.current) return;
          setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999)));
        },
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          q("[data-fill-x]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: track, start: "top 75%", end: "+=900", scrub: 0.6 } },
        );
        gsap.fromTo(
          q("[data-fill-y]"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: q("[data-vtrack]")[0], start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const select = (i: number) => {
    manual.current = true;
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in map) next = (i + map[e.key] + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  const stage = model.stages[active];

  return (
    <section ref={root} id="approach" aria-labelledby="approach-heading" className="relative overflow-hidden bg-obsidian px-gutter py-28 sm:py-36 lg:py-48">
      <ArchLines />
      <SectionRule index="03" label={model.eyebrow} />

      <div className="relative mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SplitReveal as="h2" id="approach-heading" by="words" className="text-display font-serif text-ivory">
            {model.headline}
          </SplitReveal>
        </div>
        <RevealGroup className="lg:col-span-4 lg:self-end">
          <p data-reveal className="text-lede text-ivory/70">
            {model.intro}
          </p>
        </RevealGroup>
      </div>

      {/* ---------- Desktop: horizontal process ---------- */}
      <div className="relative mt-24 hidden lg:block" data-track>
        <div className="relative h-px bg-ivory/15">
          <div data-fill-x className="absolute inset-0 origin-left bg-bronze" />
        </div>
        <div role="tablist" aria-label="Operating model stages" className="grid grid-cols-4">
          {model.stages.map((s, i) => {
            const on = i === active;
            const passed = i <= active;
            return (
              <button
                key={s.n}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`stage-tab-${i}`}
                aria-selected={on}
                aria-controls="stage-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group relative flex flex-col items-start justify-start pt-10 pr-10 text-left"
              >
                <span
                  aria-hidden
                  className={`absolute -top-[7px] left-0 block h-[13px] w-[13px] border transition-all duration-700 ease-cine ${
                    passed ? "border-bronze bg-bronze" : "border-ivory/30 bg-obsidian"
                  } ${on ? "scale-125 shadow-[0_0_0_8px_rgba(163,139,98,0.15)]" : ""}`}
                />
                <span className={`text-eyebrow transition-colors duration-500 ${on ? "text-bronze" : "text-steel"}`}>Stage {s.n}</span>
                <span
                  className={`mt-5 block font-serif text-[clamp(2rem,3vw,3.25rem)] leading-none transition-colors duration-500 ${
                    on ? "text-ivory" : "text-ivory/35 group-hover:text-ivory/70"
                  }`}
                >
                  {s.title}
                </span>
                <span className={`mt-5 block max-w-[22rem] text-[15px] leading-relaxed transition-colors duration-500 ${on ? "text-ivory/75" : "text-steel"}`}>
                  {s.body}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="stage-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${active}`}
          className="mt-20 grid grid-cols-12 gap-12 border-t hairline pt-12"
        >
          <div className="col-span-5">
            <p className="text-eyebrow text-steel">In practice</p>
            <p key={stage.n} className="mt-6 font-serif text-[clamp(4rem,8vw,9rem)] leading-[0.85] text-ivory motion-safe:animate-[fadeUp_0.9s_var(--ease-cine)_both]">
              {stage.title}
              <span className="text-bronze">.</span>
            </p>
          </div>
          <ul key={`p${stage.n}`} className="col-span-6 col-start-7 self-end">
            {stage.points.map((pt, i) => (
              <li
                key={pt}
                className="flex items-baseline gap-6 border-b hairline py-5 text-lg text-ivory/85 motion-safe:animate-[fadeUp_0.9s_var(--ease-cine)_both]"
                style={{ animationDelay: `${0.08 * (i + 1)}s` }}
              >
                <span aria-hidden className="text-eyebrow text-bronze">
                  {stage.n}.{i + 1}
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Mobile/tablet: vertical timeline ---------- */}
      <ol className="relative mt-20 lg:hidden" data-vtrack>
        <span aria-hidden className="absolute top-2 bottom-2 left-[6px] w-px bg-ivory/15">
          <span data-fill-y className="absolute inset-0 origin-top bg-bronze" />
        </span>
        {model.stages.map((s) => (
          <li key={s.n} className="relative pb-16 pl-12 last:pb-0">
            <span aria-hidden className="absolute top-1.5 left-0 h-[13px] w-[13px] border border-bronze bg-obsidian" />
            <p className="text-eyebrow text-bronze">Stage {s.n}</p>
            <h3 className="mt-4 font-serif text-5xl leading-none text-ivory">{s.title}</h3>
            <p className="mt-4 text-ivory/75">{s.body}</p>
            <ul className="mt-6 border-t hairline">
              {s.points.map((pt) => (
                <li key={pt} className="border-b hairline py-3 text-[15px] text-ivory/70">
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Slow-drawing architectural arcs behind the process. */
function ArchLines() {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(ref.current!.querySelectorAll(".draw-line"), {
          strokeDashoffset: 0,
          duration: 3,
          ease: "power2.inOut",
          stagger: 0.25,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(ref.current!.querySelectorAll(".draw-line"), { strokeDashoffset: 0 });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <svg
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 h-full w-[70%] opacity-60"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMaxYMin slice"
      fill="none"
    >
      {[220, 340, 460, 580, 700].map((r, i) => (
        <circle
          key={r}
          cx="1000"
          cy="0"
          r={r}
          pathLength={1}
          className="draw-line"
          stroke={i === 2 ? "rgba(163,139,98,0.35)" : "rgba(242,240,233,0.06)"}
          strokeWidth="1"
        />
      ))}
      <line x1="1000" y1="0" x2="300" y2="700" pathLength={1} className="draw-line" stroke="rgba(242,240,233,0.06)" />
    </svg>
  );
}
