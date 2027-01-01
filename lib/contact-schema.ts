import { z } from "zod";

/**
 * Contact form rules, shared by the browser (instant feedback) and the server
 * (the authority). Trim input and strip control characters on both sides.
 */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, "").trim();
}

const cleanedText = (min: number, max: number, message: string) =>
  z
    .preprocess(clean, z.string())
    .transform((value) => value.trim())
    .pipe(z.string().min(min, message).max(max, message));

export const contactFormSchema = z.object({
  name: cleanedText(2, 100, "Please enter your name (2 to 100 characters)."),
  email: z.preprocess(
    clean,
    z
      .string()
      .min(1, "Please enter your email address.")
      .pipe(z.email("Please enter a valid email address."))
      .refine((value) => value.length <= 254, "Email address is too long."),
  ),
  subject: cleanedText(3, 150, "Please enter a subject (3 to 150 characters)."),
  message: cleanedText(
    10,
    5000,
    "Please enter a message (10 to 5,000 characters).",
  ),
  consent: z.preprocess(
    clean,
    z
      .string()
      .refine((value) => value === "on" || value === "true", "Please agree to the privacy notice so I can reply."),
  ),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export type ContactField = keyof ContactFormData;

export interface ContactState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
}

/** Extract readable field values from a FormData (for re-filling after error). */
export function readContactForm(formData: FormData): Record<string, string> {
  return {
    name: clean(formData.get("name")),
    email: clean(formData.get("email")),
    subject: clean(formData.get("subject")),
    message: clean(formData.get("message")),
    consent: clean(formData.get("consent")) ? "on" : "",
  };
}

export const LIMITS = {
  name: 100,
  subject: 150,
  message: 5000,
  /** Max accepted submissions per IP per hour. */
  maxPerHour: 5,
  /** Minimum time a human needs to fill the form (ms). */
  minFillTimeMs: 2500,
  /** Messages with more links than this are marked as spam. */
  maxLinks: 3,
  /** Submissions older than this are removed by scripts/cleanup-submissions.mjs. */
  retentionMonths: 12,
} as const;
