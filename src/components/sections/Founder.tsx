import { ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import { founder, site } from "@/content/site";

/** Founder block within About. A real person behind the company builds trust. */
export function Founder() {
  const initials = founder.name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w) && !w.endsWith("."))
    .map((w) => w[0])
    .join("");

  return (
    <div className="mt-24 grid gap-10 border-t hairline pt-16 md:grid-cols-12 md:gap-12 lg:mt-32 lg:pt-20">
      <div className="md:col-span-4 lg:col-span-3">
        <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden bg-charcoal">
          {founder.photo ? (
            <Image
              src={founder.photo}
              alt={`Portrait of ${founder.name}, ${founder.role} of Legacy Holdings`}
              fill
              sizes="(min-width:768px) 320px, 80vw"
              quality={90}
              className="object-cover object-[50%_35%] [filter:saturate(0.8)_sepia(0.1)_brightness(1.08)_contrast(1.02)]"
            />
          ) : (
            <div aria-hidden className="absolute inset-0 flex items-center justify-center border border-bronze/25">
              <span className="font-serif text-[clamp(4rem,8vw,6.5rem)] leading-none text-bronze/80">{initials}</span>
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/35 to-transparent to-60%" />
        </div>
      </div>

      <div className="md:col-span-8 md:self-end lg:col-span-7 lg:col-start-5">
        <p className="text-eyebrow flex items-center gap-3 text-bronze">
          <span aria-hidden className="h-px w-8 bg-bronze/60" />
          Leadership
        </p>
        <h3 className="mt-6 font-serif text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] leading-none text-ivory">{founder.name}</h3>
        <p className="text-eyebrow mt-4 text-steel">
          {founder.role}, {site.name} · {site.location.city}, {site.location.region}
        </p>
        <p className="mt-8 max-w-xl text-lede text-ivory/75">
          {founder.name.replace(/ Jr\.$/, "")} founded Legacy Holdings to give established business owners a partner who
          contributes first, earns trust over time, and thinks in generations rather than holding periods.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center justify-center gap-2 border border-ivory/25 px-5 text-[12px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors duration-500 hover:border-bronze hover:bg-bronze hover:text-obsidian"
          >
            Connect on LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${site.contactEmail}`}
            className="inline-flex h-12 items-center justify-center gap-2 px-5 text-[14px] text-ivory/75 underline-offset-4 transition-colors hover:text-ivory hover:underline"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            {site.contactEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
