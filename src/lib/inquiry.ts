import { z } from "zod";
import { contact } from "@/content/site";

const trimmed = (min: number, max: number, msg: string) =>
  z.string().trim().min(min, msg).max(max, `Please keep this under ${max} characters.`);

export const inquirySchema = z.object({
  fullName: trimmed(2, 120, "Please enter your full name."),
  company: trimmed(2, 160, "Please enter your company name."),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid business email.")),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === "" || /^[+()\d\s.-]{7,}$/.test(v), "Please enter a valid phone number.")
    .optional()
    .default(""),
  industry: z.enum(contact.industries, { message: "Please select an industry." }),
  years: z.enum(contact.years, { message: "Please select how long you have been in business." }),
  interests: z.array(z.enum(contact.interests)).max(contact.interests.length).default([]),
  message: trimmed(10, 4000, "Please share a few words about your business (10+ characters)."),
  /** Honeypot. Must stay empty. */
  website: z.string().max(0).optional().default(""),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;

export type InquiryResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<InquiryField, string>> };

export function flattenErrors(error: z.ZodError): Partial<Record<InquiryField, string>> {
  const out: Partial<Record<InquiryField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as InquiryField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
