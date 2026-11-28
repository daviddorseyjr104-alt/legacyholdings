import type { ReactNode } from "react";

export function Eyebrow({ children, index, className = "" }: { children: ReactNode; index?: string; className?: string }) {
  return (
    <p className={`text-eyebrow flex items-center gap-3 text-bronze ${className}`}>
      {index ? <span className="text-steel">{index}</span> : null}
      <span aria-hidden className="h-px w-8 bg-bronze/60" />
      <span>{children}</span>
    </p>
  );
}

/** Faint architectural column guides. */
export function Guides({ className = "" }: { className?: string }) {
  return (
    <div className={`guides ${className}`} aria-hidden data-guides>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className={i >= 4 ? "hidden lg:block" : ""} />
      ))}
    </div>
  );
}

/** Section index line: "02 — Philosophy" with a hairline that spans the row. */
export function SectionRule({ index, label }: { index: string; label: string }) {
  return (
    <div className="text-eyebrow flex items-center gap-4 text-steel" aria-hidden>
      <span className="text-bronze">{index}</span>
      <span className="h-px flex-1 bg-[var(--line)]" />
      <span>{label}</span>
    </div>
  );
}
