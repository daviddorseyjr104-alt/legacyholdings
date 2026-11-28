import Link from "next/link";
import { BrandSymbol } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-start justify-center px-gutter pt-32">
      <BrandSymbol className="h-10 w-10 text-ivory/70" />
      <p className="text-eyebrow mt-10 text-bronze">404</p>
      <h1 className="text-headline mt-6 max-w-[16ch] font-serif text-ivory">Some things aren’t built to last. This page was one of them.</h1>
      <Link href="/" className="text-eyebrow mt-12 border-b border-ivory/30 pb-1 text-ivory hover:border-bronze">
        Return home
      </Link>
    </section>
  );
}
