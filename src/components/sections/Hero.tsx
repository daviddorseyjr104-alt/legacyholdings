"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { onIntroDone } from "@/components/layout/Intro";
import { Plate } from "@/components/media/plates";
import { Button } from "@/components/ui/Button";
import { Guides } from "@/components/ui/primitives";
import { heroSequence } from "@/content/media";
import { hero } from "@/content/site";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";

const SCENE_MS = 7000;
const noopSubscribe = () => () => {};
const canPlayWebm = () => !!document.createElement("video").canPlayType('video/webm; codecs="vp9"');
type Slot = (typeof heroSequence)[number];
const hasVideoSource = (s: Slot) => Boolean(s.video?.webm || s.video?.mp4);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  // null = no explicit choice yet; reduced-motion visitors start paused.
  const [pausePref, setUserPaused] = useState<boolean | null>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const elapsed = useRef(0);
  // Browsers without WebM (some Safari versions) fall back to the poster still.
  const webmOK = useSyncExternalStore(noopSubscribe, canPlayWebm, () => true);
  const [failed, setFailed] = useState<Record<number, true>>({});
  const playsVideo = (s: Slot, i: number) =>
    hasVideoSource(s) && !failed[i] && (Boolean(s.video?.mp4) || webmOK);

  const userPaused = pausePref ?? reduced;
  const paused = userPaused || offscreen;
  const count = heroSequence.length;
  const current = heroSequence[index];
  const isVideo = playsVideo(current, index);

  const next = useCallback(() => {
    elapsed.current = 0;
    setProgress(0);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  // Pause when the hero leaves the viewport or the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setOffscreen(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Timed progression for still/generative scenes.
  useEffect(() => {
    if (paused || isVideo) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const p = Math.min(elapsed.current / SCENE_MS, 1);
      setProgress(p);
      if (p >= 1) next();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, isVideo, index, next]);

  // Video-driven progression when real footage is supplied.
  useEffect(() => {
    const v = videoRefs.current[index];
    if (!isVideo || !v) return;
    if (paused) v.pause();
    else {
      if (v.ended) v.currentTime = 0;
      v.play().catch(() => setFailed((f) => ({ ...f, [index]: true })));
    }
    const onTime = () => v.duration && setProgress(v.currentTime / v.duration);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", next);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", next);
    };
  }, [index, isVideo, paused, next]);

  // Entrance + scroll choreography.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("[data-hero-headline]"), { type: "words", mask: "words", wordsClass: "split-word" });
        gsap.set(q("[data-hero-fade]"), { opacity: 0, y: 24 });
        // The supporting paragraph is the LCP element: move it, never hide it.
        gsap.set(q("[data-hero-lift]"), { y: 28 });
        gsap.set(split.words, { yPercent: 110 });
        gsap.set(q("[data-guides] > span"), { scaleY: 0 });
        gsap.set(q("[data-hero-media]"), { scale: 1.12, opacity: 0 });

        const tl = gsap.timeline({ paused: true });
        tl.to(q("[data-hero-media]"), { scale: 1, opacity: 1, duration: 2.4, ease: "expo.out" })
          .to(q("[data-guides] > span"), { scaleY: 1, duration: 1.6, ease: "expo.inOut", stagger: 0.06 }, 0)
          .to(q("[data-hero-eyebrow]"), { opacity: 1, y: 0, duration: 1 }, 0.35)
          .to(split.words, { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.07 }, 0.45)
          .to(q("[data-hero-lift]"), { y: 0, duration: 1.4, ease: "expo.out" }, 0.95)
          .to(q("[data-hero-fade]:not([data-hero-eyebrow])"), { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 1.0);

        const off = onIntroDone(() => tl.play());

        // Restrained depth on scroll: content lifts away, media settles.
        gsap.to(q("[data-hero-content]"), {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: true },
        });
        gsap.to(q("[data-hero-parallax]"), {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => {
          off();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-obsidian"
    >
      {/* ---------------- Cinematic media sequence ---------------- */}
      <div data-hero-parallax className="absolute inset-0 -z-10">
        <div data-hero-media className="absolute inset-0">
          {heroSequence.map((slot, i) => {
            const isActive = i === index;
            const isPrev = i === (index - 1 + count) % count;
            const hasVideo = playsVideo(slot, i);
            const isNext = i === (index + 1) % count;
            const nearby = isActive || isPrev || isNext;
            return (
              <div
                key={i}
                role="img"
                aria-label={slot.alt}
                aria-hidden={!isActive}
                className="absolute inset-0 transition-opacity duration-[1800ms] ease-cine"
                style={{ opacity: isActive ? 1 : 0, visibility: isActive || isPrev ? "visible" : "hidden" }}
              >
                <div
                  className="absolute inset-0 will-change-transform"
                  style={
                    !reduced && (isActive || isPrev) && !hasVideo
                      ? { animation: `kenburns ${SCENE_MS + 2000}ms linear both`, animationPlayState: paused ? "paused" : "running" }
                      : undefined
                  }
                  key={isActive ? `a${index}` : `i${i}`}
                >
                  {hasVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      className="grade absolute inset-0 h-full w-full object-cover"
                      poster={slot.image}
                      muted
                      playsInline
                      preload={isActive ? "auto" : "metadata"}
                      onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                    >
                      {slot.video?.mobileWebm ? <source src={slot.video.mobileWebm} type="video/webm" media="(max-width: 767px)" /> : null}
                      {slot.video?.mobileMp4 ? <source src={slot.video.mobileMp4} type="video/mp4" media="(max-width: 767px)" /> : null}
                      {slot.video?.webm ? <source src={slot.video.webm} type="video/webm" /> : null}
                      {slot.video?.mp4 ? <source src={slot.video.mp4} type="video/mp4" /> : null}
                    </video>
                  ) : slot.image ? (
                    nearby || i === 0 ? (
                    <Image
                      src={slot.image}
                      alt=""
                      fill
                      sizes="100vw"
                      preload={i === 0}
                      loading="eager"
                      className="grade object-cover"
                    />
                    ) : null
                  ) : (
                    <Plate id={slot.plate} />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Grade: legibility gradients + vignette */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-transparent to-obsidian" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/25 to-transparent" />
        <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_90%_at_60%_40%,transparent_40%,rgba(8,10,11,0.75)_100%)]" />
      </div>

      <Guides />

      {/* ---------------- Copy ---------------- */}
      <div data-hero-content className="relative mt-auto px-gutter pb-32 sm:pb-36 lg:pb-40">
        <p data-hero-fade data-hero-eyebrow className="text-eyebrow mb-6 flex items-center gap-3 text-bronze sm:mb-8">
          <span aria-hidden className="h-px w-10 bg-bronze/70" />
          {hero.eyebrow}
        </p>
        <h1
          id="hero-heading"
          data-hero-headline
          className="text-mega max-w-[13ch] font-serif text-ivory [text-wrap:balance]"
        >
          {hero.headline}
        </h1>
        <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-[minmax(0,34rem)_auto] lg:items-end lg:justify-between">
          <p data-hero-lift className="text-lede max-w-[34rem] text-ivory/75">
            {hero.body}
          </p>
          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
      </div>

      {/* ---------------- Sequence controls ---------------- */}
      <div data-hero-fade className="absolute inset-x-0 bottom-0 px-gutter pb-6 sm:pb-8">
        <div className="flex items-end justify-between gap-6 border-t border-ivory/10 pt-4">
          <div className="min-w-0 flex-1">
            <div className="text-eyebrow mb-3 flex items-center gap-3 text-steel" aria-live="polite">
              <span className="shrink-0 whitespace-nowrap text-ivory tabular-nums">
                {String(index + 1).padStart(2, "0")} <span className="text-steel">/ {String(count).padStart(2, "0")}</span>
              </span>
              <span className="truncate">{current.caption}</span>
            </div>
            <div
              className="flex max-w-md gap-1.5"
              role="progressbar"
              aria-label="Background film progress"
              aria-valuemin={0}
              aria-valuemax={count}
              aria-valuenow={index + progress}
            >
              {heroSequence.map((_, i) => (
                <span key={i} className="relative h-px flex-1 overflow-hidden bg-ivory/15">
                  <span
                    className="absolute inset-0 origin-left bg-ivory"
                    style={{ transform: `scaleX(${i < index ? 1 : i === index ? progress : 0})` }}
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setUserPaused(!userPaused)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-ivory/60"
              aria-pressed={userPaused}
              aria-label={userPaused ? "Play background film" : "Pause background film"}
            >
              {userPaused ? <Play className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />}
            </button>
            <a href="#legacy" className="hidden items-center gap-3 sm:flex" aria-label="Scroll to next section">
              <span className="text-eyebrow text-steel">Scroll</span>
              <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-ivory/15">
                <span className="scroll-cue absolute inset-0 bg-ivory" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
