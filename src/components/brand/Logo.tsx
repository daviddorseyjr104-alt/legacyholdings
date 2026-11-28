import type { SVGProps } from "react";

/**
 * Legacy Holdings symbol.
 * Three nested foundations — each the corner of a square sharing a common
 * origin — step toward a solid core: the business at the centre, with each
 * generation building on the one before it.
 */
export function BrandSymbol({
  className,
  title,
  animated = false,
  ...props
}: SVGProps<SVGSVGElement> & { title?: string; animated?: boolean }) {
  const pathProps = animated ? { pathLength: 1, className: "draw-line" } : {};
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="currentColor" strokeWidth="2.25" strokeLinecap="square">
        <path d="M2.5 2.5V37.5H37.5" {...pathProps} />
        <path d="M12.5 2.5V27.5H37.5" {...pathProps} />
        <path d="M22.5 2.5V17.5H37.5" {...pathProps} />
      </g>
      <rect x="29.5" y="2.5" width="8" height="8" fill="var(--color-bronze)" data-core />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandSymbol className="h-[22px] w-[22px] shrink-0 text-ivory" />
      <span className="flex items-baseline gap-[0.55em] whitespace-nowrap font-sans text-[13px] leading-none tracking-[0.34em] uppercase">
        <span className="font-semibold text-ivory">Legacy</span>{" "}
        <span className="font-normal text-steel">Holdings</span>
      </span>
    </span>
  );
}
