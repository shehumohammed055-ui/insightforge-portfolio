"use client";

import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import {
  useActionState,
  useEffect,
  useRef,
  useState,
  startTransition,
} from "react";
import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import {
  contactFormSchema,
  type ContactField,
  type ContactState,
} from "@/lib/contact-schema";

const initialState: ContactState = { status: "idle" };

const fieldList: ContactField[] = ["name", "email", "subject", "message", "consent"];

const inputClass =
  "w-full rounded-xl border border-border-strong/60 bg-bg px-3.5 py-2.5 text-base text-text placeholder:text-muted/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[invalid=true]:border-[var(--danger-border)]";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--danger-text)]"
    >
      <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function ContactForm({
  fallbackEmail,
}: {
  fallbackEmail: string | null;
}) {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<
    Partial<Record<ContactField, string>>
  >({});
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<number>(0);

  // Record when the form was first shown (used for the bot time check).
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const errors: Partial<Record<ContactField, string>> = {
    ...clientErrors,
    ...(state.status === "error" ? state.fieldErrors : {}),
  };

  // Move focus to the first invalid field after a submit attempt.
  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const first = fieldList.find((field) => state.fieldErrors?.[field]);
    if (!first) return;
    const element = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    element?.focus();
  }, [state]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Client-side validation with the same schema as the server.
    const parsed = contactFormSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      consent: formData.get("consent"),
    });
    if (!parsed.success) {
      const nextErrors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as ContactField;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setClientErrors(nextErrors);
      const first = fieldList.find((field) => nextErrors[field]);
      if (first) {
        form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      }
      return;
    }

    setClientErrors({});
    // Send the timestamp so the server can spot instant bot submissions.
    formData.set("formStartedAt", String(startedAtRef.current || Date.now()));
    startTransition(() => formAction(formData));
  }

  function errorProps(field: ContactField) {
    const message = errors[field];
    return {
      "aria-invalid": message ? true : undefined,
      "aria-describedby": message ? `${field}-error` : undefined,
    } as const;
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
      aria-label="Contact form"
    >
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
      ) : null}

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* Status messages */}
      <div aria-live="polite" role="status">
        {state.status === "success" ? (
          <div className="flex gap-3 rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-4 text-sm text-[var(--success-text)]">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <p>{state.message}</p>
          </div>
        ) : null}
        {state.status === "error" && state.message ? (
          <div className="flex gap-3 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4 text-sm text-[var(--danger-text)]">
            <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <p>{state.message}</p>
              {fallbackEmail ? (
                <p className="mt-1">
                  Fallback:{" "}
                  <a href={`mailto:${fallbackEmail}`} className="font-semibold underline">
                    email {fallbackEmail}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-text">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            className={inputClass}
            {...errorProps("name")}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-text">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            className={inputClass}
            {...errorProps("email")}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-text">
          Subject <span aria-hidden="true">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          maxLength={150}
          className={inputClass}
          {...errorProps("subject")}
        />
        <FieldError id="subject-error" message={errors.subject} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-text">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          className={`${inputClass} resize-y`}
          {...errorProps("message")}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div>
        <label
          htmlFor="consent"
          className="flex items-start gap-3 text-sm leading-relaxed text-text"
        >
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-0.5 size-4.5 shrink-0 rounded border-border-strong accent-[var(--primary)]"
            {...errorProps("consent")}
          />
          <span>
            I agree that my details are stored so the site owner can reply to me.
            Read the{" "}
            <Link href="/privacy" className="font-semibold text-accent-text underline">
              privacy notice
            </Link>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>

      {turnstileSiteKey ? (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="auto"
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          Fields marked with <span aria-hidden="true">*</span>
          <span className="sr-only">an asterisk</span> are required.
        </p>
      </div>
    </form>
  );
}
