"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { nav, navCta } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > window.innerHeight * 0.9);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...nav.map((n) => n.id), navCta.id];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    menuBtn.current?.focus();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-transform duration-700 ease-cine ${
          hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-700 ease-cine ${
            scrolled ? "mt-3 max-w-[1680px] px-3 sm:px-4" : "mt-0 max-w-none px-0"
          }`}
        >
          <nav
            aria-label="Primary"
            className={`flex h-[64px] items-center justify-between border transition-all duration-700 ease-cine lg:h-[68px] ${
              scrolled
                ? "border-ivory/10 bg-obsidian/70 px-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:px-7"
                : "border-transparent bg-transparent px-gutter"
            }`}
          >
            <Link href="/#top" className="relative z-10 -m-2 p-2">
              <Wordmark />
              <span className="sr-only">, back to top</span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.href}`}
                    aria-current={active === item.id ? "true" : undefined}
                    className="group relative px-3 py-2 text-[13px] tracking-[0.02em] text-ivory/75 transition-colors hover:text-ivory aria-[current]:text-ivory xl:px-4"
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-bronze transition-transform duration-500 ease-cine xl:inset-x-4 ${
                        active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              ))}
              <li className="ml-3">
                <a
                  href={`/${navCta.href}`}
                  className="group inline-flex h-10 items-center gap-2 border border-ivory/25 px-4 text-[12px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-500 hover:border-bronze hover:bg-bronze hover:text-obsidian"
                >
                  {navCta.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            </ul>

            <button
              ref={menuBtn}
              type="button"
              className="relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 text-eyebrow text-ivory lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-6 bg-ivory transition-all duration-500 ease-cine ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px bg-ivory transition-all duration-500 ease-cine ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
              </span>
            </button>
          </nav>
        </div>
      </header>

      <MobileMenu open={open} onClose={close} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const items = [...nav, navCta];

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("a")?.focus(), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const toggle = document.querySelector<HTMLElement>('[aria-controls="mobile-menu"]');
        const f = [...(toggle ? [toggle] : []), ...panel.current.querySelectorAll<HTMLElement>("a,button")];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const onResize = () => window.innerWidth >= 1024 && onClose();
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col bg-obsidian px-gutter pt-28 pb-10 lg:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div aria-hidden className="guides">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <nav aria-label="Mobile" className="relative flex-1">
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b hairline">
                  <motion.a
                    href={`/${item.href}`}
                    onClick={onClose}
                    className="flex items-baseline justify-between gap-4 py-4 sm:py-5"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    exit={reduce ? undefined : { y: "110%", transition: { duration: 0.35, ease: EASE } }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.9, ease: EASE }}
                  >
                    <span className="font-serif text-[clamp(2rem,8vw,3.5rem)] leading-none text-ivory">{item.label}</span>
                    <span className="text-eyebrow text-steel">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
          <motion.p
            className="relative text-eyebrow text-steel"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Built for generations
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
