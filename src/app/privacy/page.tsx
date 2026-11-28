import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Legacy Holdings handles information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

/*
 * DRAFT. This notice describes what the site actually does today (an inquiry
 * form and no analytics or tracking cookies). Have it reviewed by counsel and
 * update it if you add analytics, a CRM, or other processors.
 */
export default function PrivacyPage() {
  return (
    <article className="px-gutter pt-40 pb-32 sm:pt-48">
      <div className="mx-auto max-w-3xl">
        <p className="text-eyebrow text-bronze">Legal</p>
        <h1 className="mt-6 font-serif text-[clamp(2.75rem,2rem+3vw,5rem)] leading-none text-ivory">Privacy notice</h1>
        <div className="mt-14 space-y-10 text-[17px] leading-relaxed text-ivory/75 [&_h2]:mb-4 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-ivory">
          <section>
            <h2>What we collect</h2>
            <p>
              When you submit our inquiry form, we receive the information you choose to provide: your name, company name, business email,
              phone number (optional), industry, years in business, partnership interests, and your message.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              We use this information only to read and respond to your inquiry and to arrange a conversation if you would like one. We do not sell
              your information or share it with third parties for marketing.
            </p>
          </section>
          <section>
            <h2>Service providers</h2>
            <p>
              Submissions are transmitted securely to the email or business systems we use to receive inquiries. Those providers process the
              information on our behalf and only to deliver it to us.
            </p>
          </section>
          <section>
            <h2>Cookies and analytics</h2>
            <p>This website does not use advertising or analytics cookies. A small session value is stored in your browser to avoid replaying the opening animation.</p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>
              You may ask us to access, correct, or delete the information you submitted at any time
              {site.contactEmail ? (
                <>
                  {" "}by writing to{" "}
                  <a className="text-ivory underline underline-offset-4" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                </>
              ) : (
                <> by replying to any message we send you</>
              )}
              .
            </p>
          </section>
        </div>
        <Link href="/" className="text-eyebrow mt-16 inline-block text-steel hover:text-ivory">
          ← Return home
        </Link>
      </div>
    </article>
  );
}
