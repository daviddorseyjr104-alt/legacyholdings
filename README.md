# Legacy Holdings website

The marketing site for Legacy Holdings, a permanent ownership and operating partnership company.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger and SplitText, Framer Motion, three.js, Lucide, and Zod.

## Getting started

```sh
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

Requires Node.js 20.9 or later.

## Before launch

1. **Inquiry form.** Locally it is wired to FormSubmit through `INQUIRY_FORMSUBMIT_EMAIL` in `.env.local`. FormSubmit sends a one-time activation email, and you must click its link before submissions are delivered. Set the same variable (or Resend or a webhook; see `.env.example`) in your hosting provider. FormSubmit may ask you to activate again for the production domain. With no provider configured, `/api/inquiry` returns 503 and the form tells visitors plainly that their message was **not** sent. It never simulates a successful submission.
2. **Media.** The site uses free-licensed photography, with attribution at `/credits`. Consider commissioning your own photography and a hero film. See [MEDIA.md](MEDIA.md).
3. **Set `NEXT_PUBLIC_SITE_URL`** so canonical URLs, Open Graph images, and the sitemap point at the real domain.
4. **Have counsel review** the privacy notice in `src/app/privacy/page.tsx`. It describes what the site does today: one inquiry form, no analytics, no tracking cookies.
5. For multi-instance hosting, replace the in-memory rate limiter in `src/app/api/inquiry/route.ts` with a shared store or your platform's firewall rules.

## Project structure

```
src/
  app/
    layout.tsx            Fonts (self-hosted via next/font), metadata, JSON-LD, nav, footer, grain
    page.tsx              Homepage composition
    template.tsx          Route transition (fade between pages; skipped on first load)
    api/inquiry/route.ts  Validated inquiry endpoint: Resend email and/or webhook
    privacy/              Privacy notice
    credits/              Image credits (generated from content/media-credits.json)
    opengraph-image.tsx   Generated OG image
    icon.svg, robots.ts, sitemap.ts, not-found.tsx
  components/
    brand/Logo.tsx        Symbol and wordmark
    layout/               Nav (with full-screen mobile menu), Intro curtain, Footer
    sections/             Hero, Legacy, Philosophy, OperatingModel, Industries, Owners, Vision, About, Contact
    media/                Media slot renderer and fallback generative plates
    three/                Ownership network (lazy-loaded three.js)
    ui/                   Button (magnetic), SplitReveal / RevealGroup, primitives
  content/
    site.ts               All copy
    media.ts              Media manifest
    media-credits.json    Author, source, and license for every media file
  lib/                    GSAP registration, hooks, inquiry schema
```

All copy lives in `src/content/site.ts`. Legacy Holdings is an emerging company, so don't add team members, portfolio companies, capital figures, testimonials, or track records unless they are real and approved.

## Brand

| Token | Hex | Use |
|---|---|---|
| Obsidian | `#080A0B` | Primary background |
| Charcoal | `#171B1D` | Panels, raised surfaces |
| Warm ivory | `#F2F0E9` | Text, primary CTA |
| Steel gray | `#858B90` | Secondary text, labels |
| Muted bronze | `#A38B62` | Accent, progress, highlights |

Typefaces: **Instrument Serif** for editorial statements, **Inter Tight** for UI and body text, and **IBM Plex Mono** for indices and eyebrows. All three are self-hosted at build time by `next/font`.

**Symbol:** three nested L-shaped foundations, each the corner of a square sharing a common origin, step toward a solid bronze core. It stands for continuity, with each generation building on the one before. The source is in `src/components/brand/Logo.tsx` and `src/app/icon.svg`.

## Motion and accessibility

- Motion runs inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. With reduced motion enabled, all content is visible immediately, the intro is skipped, the hero film starts paused, and the 3D scene renders a single still frame.
- There is no scroll hijacking and no smooth-scroll library. Native scrolling is preserved.
- Text reveals are progressive enhancement. Full text is server-rendered, and SplitText keeps an accessible label.
- Keyboard support: skip link, visible focus rings, arrow-key tabs for principles and stages, a focus-trapped mobile menu that closes on Escape, a pause control for the hero film, and form errors linked with `aria-describedby`.
- three.js loads only when the vision section approaches the viewport, pauses off-screen, and falls back to SVG without WebGL.

Lighthouse on the production build (local, with photography): mobile 92 performance, desktop 98, and 100 for accessibility, best practices, and SEO on both.
