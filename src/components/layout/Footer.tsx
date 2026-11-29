"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { BrandSymbol, Wordmark } from "@/components/brand/Logo";
import { nav, navCta, site } from "@/content/site";

export function Footer() {
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <footer className="relative overflow-hidden border-t hairline bg-obsidian px-gutter pt-20 pb-10">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Wordmark />
          <p className="mt-8 max-w-sm font-serif text-2xl leading-snug text-ivory/85">{site.mission}</p>
          <p className="text-eyebrow mt-8 text-steel">
            {site.location.city}, {site.location.region} · Serving {site.serviceArea}
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          <div>
            <p className="text-eyebrow text-steel">Explore</p>
            <ul className="mt-6 space-y-3">
              {nav.slice(0, 3).map((n) => (
                <li key={n.id}>
                  <Link href={`/${n.href}`} className="text-[15px] text-ivory/75 hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-eyebrow text-steel">Company</p>
            <ul className="mt-6 space-y-3">
              {[...nav.slice(3), navCta].map((n) => (
                <li key={n.id}>
                  <Link href={`/${n.href}`} className="text-[15px] text-ivory/75 hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-eyebrow text-steel">Contact &amp; legal</p>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="/privacy" className="text-[15px] text-ivory/75 hover:text-ivory">
                  Privacy notice
                </Link>
              </li>
              <li>
                <Link href="/credits" className="text-[15px] text-ivory/75 hover:text-ivory">
                  Image credits
                </Link>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-[15px] text-ivory/75 hover:text-ivory">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {site.contactEmail ? (
                <li>
                  <a href={`mailto:${site.contactEmail}`} className="text-[15px] text-ivory/75 hover:text-ivory">
                    {site.contactEmail}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </nav>
      </div>

      {/* Monumental wordmark */}
      <div aria-hidden className="relative mt-24 flex items-end gap-[2vw] select-none">
        <BrandSymbol className="h-[13vw] w-[13vw] shrink-0 text-ivory/90" />
        {/* Decorative: drawn as SVG so it is not treated as readable text. */}
        <svg viewBox="0 0 590 176" className="-mb-[3.2vw] h-[16.3vw] w-auto" fill="none">
          <text x="0" y="132" fill="#15191b" fontFamily="var(--font-sans)" fontWeight="600" fontSize="176" letterSpacing="-6">
            Legacy
          </text>
        </svg>
      </div>

      <div className="mt-10 flex flex-col gap-3 border-t hairline pt-6 text-[12px] text-steel sm:flex-row sm:justify-between">
        <p>
          © {year ?? ""} {site.name}. All rights reserved.
        </p>
        <p>Legacy Holdings is not a venture capital firm, private equity fund, or business brokerage.</p>
      </div>
    </footer>
  );
}
