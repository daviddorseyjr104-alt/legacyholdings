import { flattenErrors, inquirySchema, type Inquiry, type InquiryResponse } from "@/lib/inquiry";

/**
 * POST /api/inquiry
 *
 * Delivery is configured with environment variables (see .env.example):
 *
 *   Option A: email via Resend (https://resend.com)
 *     RESEND_API_KEY       API key
 *     INQUIRY_TO_EMAIL     where inquiries are delivered (comma-separated allowed)
 *     INQUIRY_FROM_EMAIL   verified sender, e.g. "Legacy Holdings <inquiries@yourdomain.com>"
 *
 *   Option B: FormSubmit (https://formsubmit.co), no account
 *     INQUIRY_FORMSUBMIT_EMAIL  address (or FormSubmit alias) to deliver to
 *
 *   Option C: generic JSON webhook (CRM, Zapier, Make, Slack workflow, etc.)
 *     INQUIRY_WEBHOOK_URL  receives the validated inquiry as JSON via POST
 *
 * If neither is configured the endpoint returns 503 and the form tells the
 * visitor plainly that the message was NOT sent. It never fakes success.
 */

const json = (body: InquiryResponse, status = 200) => Response.json(body, { status });

// Best-effort, per-instance rate limit. For multi-instance deployments use a
// shared store (e.g. Upstash, Vercel KV) or your platform's firewall rules.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function render(data: Inquiry) {
  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Company", data.company],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["Industry", data.industry],
    ["Years in business", data.years],
    ["Interests", data.interests.length ? data.interests.join(", ") : "None selected"],
  ];
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${data.message}\n`;
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${esc(k)}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(
    data.message,
  )}</p>`;
  return { text, html };
}

async function deliver(data: Inquiry): Promise<"sent" | "unconfigured"> {
  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL, INQUIRY_WEBHOOK_URL, INQUIRY_FORMSUBMIT_EMAIL } = process.env;
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  let delivered = false;

  if (RESEND_API_KEY && INQUIRY_TO_EMAIL && INQUIRY_FROM_EMAIL) {
    const { text, html } = render(data);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL,
        to: INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `New inquiry: ${data.company} (${data.industry})`,
        text,
        html,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
    delivered = true;
  }

  if (INQUIRY_FORMSUBMIT_EMAIL) {
    // FormSubmit (https://formsubmit.co): no account needed. The first
    // submission triggers a one-time activation email to this address;
    // after activation you can swap the address for the random alias
    // FormSubmit provides, so the real address never appears in config.
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_FORMSUBMIT_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_URL,
        Referer: `${SITE_URL}/`,
      },
      body: JSON.stringify({
        _subject: `New inquiry: ${data.company} (${data.industry})`,
        _template: "table",
        _captcha: "false",
        _replyto: data.email,
        Name: data.fullName,
        Company: data.company,
        Email: data.email,
        Phone: data.phone || "Not provided",
        Industry: data.industry,
        "Years in business": data.years,
        Interests: data.interests.length ? data.interests.join(", ") : "None selected",
        Message: data.message,
      }),
    });
    const body = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    const ok = res.ok && (body?.success === true || body?.success === "true");
    if (!ok) throw new Error(`FormSubmit: ${res.status} ${body?.message ?? ""}`);
    delivered = true;
  }

  if (INQUIRY_WEBHOOK_URL) {
    const res = await fetch(INQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "inquiry",
        receivedAt: new Date().toISOString(),
        fullName: data.fullName,
        company: data.company,
        email: data.email,
        phone: data.phone,
        industry: data.industry,
        years: data.years,
        interests: data.interests,
        message: data.message,
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    delivered = true;
  }

  return delivered ? "sent" : "unconfigured";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = flattenErrors(parsed.error);
    // Honeypot tripped: respond generically without delivering.
    if (fieldErrors.website) return json({ ok: false, error: "Submission rejected." }, 400);
    return json({ ok: false, error: "Please review the highlighted fields.", fieldErrors }, 422);
  }

  try {
    const result = await deliver(parsed.data);
    if (result === "unconfigured") {
      console.warn("[inquiry] No delivery provider configured. See .env.example.");
      return json(
        {
          ok: false,
          error:
            "Our inquiry service is not connected yet, so your message was not sent. Please try again later.",
        },
        503,
      );
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[inquiry] Delivery failed:", err);
    return json(
      { ok: false, error: "We couldn't send your message just now. Please try again shortly." },
      502,
    );
  }
}
