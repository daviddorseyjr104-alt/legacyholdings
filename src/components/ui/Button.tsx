"use client";

import { ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";

type Variant = "solid" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid: "bg-ivory text-obsidian hover:bg-bronze-light",
  outline: "border border-ivory/30 text-ivory hover:border-ivory/70 bg-obsidian/10 backdrop-blur-sm",
  ghost: "text-ivory",
};

type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  magnetic?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

/**
 * Primary call-to-action. Desktop (fine pointer) gets a restrained magnetic
 * pull; touch and reduced-motion users get a plain, stable control.
 */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  icon = true,
  magnetic = true,
  type = "button",
  disabled,
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const active = magnetic && fine && !reduced;

  const onMove = (e: React.PointerEvent) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    gsap.to(ref.current, { x: x * 0.22, y: y * 0.32, duration: 0.6, ease: "power3.out" });
    gsap.to(inner.current, { x: x * 0.08, y: y * 0.1, duration: 0.6, ease: "power3.out" });
  };
  const onLeave = () => {
    if (!active) return;
    gsap.to([ref.current, inner.current], { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
  };

  const cls = `group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden px-7 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-500 ease-cine disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`;

  const content = (
    <span ref={inner} className="relative z-10 inline-flex items-center gap-3">
      {children}
      {icon ? (
        <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-cine group-hover:translate-x-5" strokeWidth={1.5} />
          <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-500 ease-cine group-hover:translate-x-0" strokeWidth={1.5} />
        </span>
      ) : null}
    </span>
  );

  if (href) {
    return (
      <a ref={ref} href={href} className={cls} onPointerMove={onMove} onPointerLeave={onLeave} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} className={cls} disabled={disabled} onPointerMove={onMove} onPointerLeave={onLeave} onClick={onClick}>
      {content}
    </button>
  );
}
