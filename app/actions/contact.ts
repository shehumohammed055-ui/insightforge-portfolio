"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { and, eq, gt, count } from "drizzle-orm";
import { getDb } from "@/db";
import { contactSubmissions } from "@/db/schema";
import {
  contactFormSchema,
  LIMITS,
  type ContactField,
  type ContactState,
} from "@/lib/contact-schema";

const GENERIC_ERROR =
  "Your message could not be sent right now. Please try again, or email me directly.";

function hashIp(ip: string): string {
  // Salted hash only: the raw IP address is never stored.
  const salt = process.env.IP_HASH_SALT ?? "insightforge-local-dev-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function countLinks(text: string): number {
  const matches = text.match(/https?:\/\/|www\./gi);
  return matches ? matches.length : 0;
}

function looksLikeSpam(text: string): boolean {
  return countLinks(text) > LIMITS.maxLinks;
}

/** Verify a Cloudflare Turnstile token on the server (when configured). */
async function verifyTurnstile(
  token: string,
  ip: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Challenge not configured: skip.
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
      },
    );
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

/** Optional email notification through Resend (skipped when not configured). */
async function sendNotification(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "InsightForge <onboarding@resend.dev>",
        to: [to],
        reply_to: data.email,
        subject: `New contact message: ${data.subject}`,
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      }),
      cache: "no-store",
    });
  } catch {
    // Email is optional; the submission is already stored.
    console.error("Contact notification email failed.");
  }
}

export async function submitContact(
  _previousState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // 1. Same-site origin check (protects against cross-site abuse).
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  const host = requestHeaders.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return { status: "error", message: GENERIC_ERROR };
      }
    } catch {
      return { status: "error", message: GENERIC_ERROR };
    }
  }

  // 2. Server-side validation with the shared schema (never trust the client).
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    consent: formData.get("consent"),
  };
  const parsed = contactFormSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }
  const data = parsed.data;

  // 3. Spam layers: honeypot, minimum fill time, link count, bot challenge.
  const honeypot = String(formData.get("website") ?? "").trim();
  const startedAt = Number(formData.get("formStartedAt") ?? 0);
  const elapsed = Date.now() - startedAt;
  // A negative elapsed time means the visitor's clock is ahead of the server
  // clock, so only a small non-negative elapsed time counts as "too fast".
  const tooFast =
    Number.isFinite(startedAt) && startedAt > 0 && elapsed >= 0 && elapsed < LIMITS.minFillTimeMs;
  const spamFlags = honeypot.length > 0 || tooFast || looksLikeSpam(data.message);

  const forwardedFor = requestHeaders.get("x-forwarded-for") ?? "";
  const ip = forwardedFor.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "";
  const ipHash = ip ? hashIp(ip) : null;
  const userAgent = (requestHeaders.get("user-agent") ?? "").slice(0, 300) || null;

  const turnstileToken = String(formData.get("cf-turnstile-response") ?? "");
  const humanVerified = await verifyTurnstile(turnstileToken, ip);

  // Bots that fail the challenge get the spam status silently (no hint).
  if (!humanVerified && !spamFlags) {
    return {
      status: "error",
      message: "Bot verification failed. Please refresh the page and try again.",
    };
  }

  const db = getDb();
  if (!db) {
    console.error("Contact form: DATABASE_URL is not configured.");
    return {
      status: "error",
      message:
        "The contact form is not set up yet. Please email me directly using the address on this page.",
    };
  }

  try {
    // 4. Rate limit per hashed IP: a few submissions per hour.
    if (ipHash && !spamFlags) {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const [row] = await db
        .select({ total: count() })
        .from(contactSubmissions)
        .where(
          and(
            eq(contactSubmissions.ipHash, ipHash),
            gt(contactSubmissions.createdAt, oneHourAgo),
          ),
        );
      if ((row?.total ?? 0) >= LIMITS.maxPerHour) {
        return {
          status: "error",
          message:
            "You have sent several messages in the last hour. Please try again later.",
        };
      }
    }

    // 5. Store with parameterised insert (Drizzle ORM). Suspected spam is
    //    marked `spam`, never silently dropped.
    await db.insert(contactSubmissions).values({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      consent: true,
      status: spamFlags || !humanVerified ? "spam" : "new",
      ipHash,
      userAgent,
    });

    if (!spamFlags && humanVerified) {
      await sendNotification({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });
    }

    return {
      status: "success",
      message:
        "Thank you. Your message was sent. I will reply to you by email.",
    };
  } catch (error) {
    // Log details server-side only, without personal data.
    console.error(
      "Contact form: failed to store submission.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return { status: "error", message: GENERIC_ERROR };
  }
}
