"use client";

import { AlertCircle, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { RevealGroup, SplitReveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/primitives";
import { contact, site } from "@/content/site";
import { flattenErrors, inquirySchema, type InquiryField, type InquiryResponse } from "@/lib/inquiry";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<InquiryField, string>>;

const steps = [
  "We read every inquiry personally.",
  "We reply to arrange a time that suits you.",
  "A confidential conversation, with no obligation.",
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const collect = () => {
    const fd = new FormData(formRef.current!);
    return {
      fullName: String(fd.get("fullName") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      industry: String(fd.get("industry") ?? ""),
      years: String(fd.get("years") ?? ""),
      interests: fd.getAll("interests").map(String),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
  };

  const focusFirstError = (errs: Errors) => {
    const first = (Object.keys(errs) as InquiryField[])[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const validateField = (name: InquiryField) => {
    const parsed = inquirySchema.safeParse(collect());
    const all = parsed.success ? {} : flattenErrors(parsed.error);
    setErrors((prev) => {
      const next = { ...prev };
      if (all[name]) next[name] = all[name];
      else delete next[name];
      return next;
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const data = collect();
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs = flattenErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => null)) as InquiryResponse | null;
      if (res.ok && body?.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (body && !body.ok && body.fieldErrors) {
        setErrors(body.fieldErrors);
        focusFirstError(body.fieldErrors);
      }
      setFormError(body && !body.ok ? body.error : "Something went wrong. Your message was not sent.");
      setStatus("error");
    } catch {
      setFormError("We couldn't reach our server. Please check your connection. Your message was not sent.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden bg-obsidian px-gutter py-28 sm:py-36 lg:py-48">
      <div aria-hidden className="absolute inset-0 [background:radial-gradient(60%_50%_at_0%_100%,rgba(163,139,98,0.12),transparent_70%)]" />
      <div className="relative">
        <SectionRule index="08" label={contact.eyebrow} />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SplitReveal as="h2" id="contact-heading" className="text-headline max-w-[14ch] font-serif text-ivory">
              {contact.headline}
            </SplitReveal>
            <RevealGroup className="mt-10 max-w-[32rem]">
              <p data-reveal className="text-lede text-ivory/70">
                {contact.body}
              </p>
              <ol data-reveal className="mt-12 border-t hairline">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-baseline gap-6 border-b hairline py-5 text-ivory/80">
                    <span aria-hidden className="text-eyebrow text-bronze">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <div data-reveal className="mt-10 space-y-3 text-[15px]">
                <p className="text-ivory/70">
                  Based in {site.location.city}, {site.location.region}. Partnering with business owners across {site.serviceArea}.
                </p>
                <p className="text-eyebrow pt-4 text-steel">Prefer to reach out directly?</p>
                <p>
                  <a href={`mailto:${site.contactEmail}`} className="text-ivory/85 underline underline-offset-4 hover:text-ivory">
                    {site.contactEmail}
                  </a>
                </p>
                <p>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-ivory/85 underline underline-offset-4 hover:text-ivory">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </RevealGroup>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {status === "success" ? (
              <div className="border border-bronze/40 bg-charcoal p-8 sm:p-12" role="status">
                <span className="inline-flex h-12 w-12 items-center justify-center border border-bronze text-bronze">
                  <Check className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 ref={successRef} tabIndex={-1} className="mt-8 font-serif text-4xl leading-tight text-ivory outline-none sm:text-5xl">
                  Thank you. Your message has been received.
                </h3>
                <p className="mt-6 text-lede text-ivory/70">
                  We will read it carefully and be in touch at the email address you provided to arrange a confidential conversation.
                </p>
                <button
                  type="button"
                  className="text-eyebrow mt-10 text-steel underline-offset-4 hover:text-ivory hover:underline"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-privacy" className="relative space-y-10">
                {/* honeypot */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-8">
                  <Field label="Full name" name="fullName" error={errors.fullName} onBlur={validateField} autoComplete="name" required />
                  <Field label="Company name" name="company" error={errors.company} onBlur={validateField} autoComplete="organization" required />
                  <Field label="Business email" name="email" type="email" error={errors.email} onBlur={validateField} autoComplete="email" required />
                  <Field label="Phone number" name="phone" type="tel" error={errors.phone} onBlur={validateField} autoComplete="tel" optional />
                  <Select label="Industry" name="industry" options={contact.industries} error={errors.industry} onBlur={validateField} />
                  <Select label="Years in business" name="years" options={contact.years} error={errors.years} onBlur={validateField} />
                </div>

                <fieldset>
                  <legend className="text-eyebrow text-steel">
                    Partnership interests <span className="normal-case tracking-normal text-steel/80">(select any)</span>
                  </legend>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {contact.interests.map((opt) => (
                      <label key={opt} className="group relative cursor-pointer">
                        <input type="checkbox" name="interests" value={opt} className="peer sr-only" />
                        <span className="inline-flex items-center gap-2 border border-ivory/20 px-4 py-2.5 text-[14px] text-ivory/75 transition-colors duration-300 group-hover:border-ivory/50 peer-checked:border-bronze peer-checked:bg-bronze/15 peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze">
                          <span aria-hidden className="h-1.5 w-1.5 bg-ivory/30 transition-colors group-has-[:checked]:bg-bronze" />
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="Message" name="message" textarea error={errors.message} onBlur={validateField} required placeholder="Tell us about your business and what you are hoping for." />

                <p id="form-privacy" className="max-w-xl text-[13px] leading-relaxed text-steel">
                  We use the information you share only to respond to your inquiry. We do not sell it or share it for marketing. Read our{" "}
                  <Link href="/privacy" className="text-ivory/80 underline underline-offset-4 hover:text-ivory">
                    privacy notice
                  </Link>
                  .
                </p>

                {status === "error" && formError ? (
                  <div role="alert" className="flex items-start gap-3 border border-[#c9826b]/50 bg-[#c9826b]/10 p-4 text-[15px] text-ivory/90">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a08b]" strokeWidth={1.5} aria-hidden />
                    {formError}
                  </div>
                ) : null}

                <Button type="submit" disabled={status === "submitting"} icon={status !== "submitting"} className="w-full sm:w-auto">
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending
                    </>
                  ) : (
                    "Send Confidential Inquiry"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: InquiryField;
  type?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  textarea?: boolean;
  autoComplete?: string;
  placeholder?: string;
  onBlur: (name: InquiryField) => void;
};

function Field({ label, name, type = "text", error, required, optional, textarea, autoComplete, placeholder, onBlur }: FieldProps) {
  const id = useId();
  const errId = `${id}-err`;
  const common = {
    id,
    name,
    required,
    autoComplete,
    placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
    onBlur: () => error !== undefined && onBlur(name),
    onChange: () => error && onBlur(name),
    className: "field",
  } as const;
  return (
    <div className={textarea ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-eyebrow flex items-center justify-between text-steel">
        <span>
          {label}
          {required ? <span aria-hidden className="text-bronze"> *</span> : null}
        </span>
        {optional ? <span className="normal-case tracking-normal text-steel/80">Optional</span> : null}
      </label>
      {textarea ? <textarea rows={5} {...common} className="field resize-y" /> : <input type={type} {...common} />}
      {error ? (
        <p id={errId} className="mt-2 text-[13px] text-[#e0a08b]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({
  label,
  name,
  options,
  error,
  onBlur,
}: {
  label: string;
  name: InquiryField;
  options: readonly string[];
  error?: string;
  onBlur: (name: InquiryField) => void;
}) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="text-eyebrow text-steel">
        {label}
        <span aria-hidden className="text-bronze"> *</span>
      </label>
      <select
        id={id}
        name={name}
        required
        defaultValue=""
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        onChange={() => error && onBlur(name)}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error ? (
        <p id={errId} className="mt-2 text-[13px] text-[#e0a08b]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
