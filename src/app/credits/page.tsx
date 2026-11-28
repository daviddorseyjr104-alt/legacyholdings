import type { Metadata } from "next";
import Link from "next/link";
import { mediaCredits } from "@/content/media";

export const metadata: Metadata = {
  title: "Image Credits",
  description: "Sources and licenses for the photography and film used on this website.",
  alternates: { canonical: "/credits" },
};

const clean = (title: string) =>
  title
    .replace(/^File:/, "")
    .replace(/\.(jpe?g|tiff?|png|webm)$/i, "")
    .replace(/_/g, " ");

export default function CreditsPage() {
  const items = Object.entries(mediaCredits);
  return (
    <article className="px-gutter pt-40 pb-32 sm:pt-48">
      <div className="mx-auto max-w-4xl">
        <p className="text-eyebrow text-bronze">Credits</p>
        <h1 className="mt-6 font-serif text-[clamp(2.75rem,2rem+3vw,5rem)] leading-none text-ivory">Image &amp; film credits</h1>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-ivory/70">
          The photography and film on this site are used under public domain, CC0, or Creative Commons Attribution licenses and were
          sourced from Wikimedia Commons. They are illustrative and do not depict Legacy Holdings, its partners, or its businesses. Images
          may be cropped, resized, and color-graded for display.
        </p>
        <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-steel">
          The appearance of U.S. Department of Defense visual information does not imply or constitute DoD endorsement.
        </p>
        <ul className="mt-14 border-t hairline">
          {items.map(([key, c]) => (
            <li key={key} className="grid gap-2 border-b hairline py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <a href={c.page} className="text-ivory/90 underline-offset-4 hover:underline" rel="noopener noreferrer">
                  {clean(c.title)}
                </a>
                <p className="mt-1 text-[14px] text-steel">
                  {c.author || "Author not recorded"}
                  {c.credit?.startsWith("http") ? (
                    <>
                      {" · "}
                      <a href={c.credit} className="underline underline-offset-2 hover:text-ivory" rel="noopener noreferrer">
                        original record
                      </a>
                    </>
                  ) : null}
                </p>
              </div>
              <p className="text-eyebrow self-start text-bronze sm:pt-1">
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} className="hover:text-ivory" rel="noopener noreferrer license">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </p>
            </li>
          ))}
        </ul>
        <Link href="/" className="text-eyebrow mt-16 inline-block text-steel hover:text-ivory">
          ← Return home
        </Link>
      </div>
    </article>
  );
}
