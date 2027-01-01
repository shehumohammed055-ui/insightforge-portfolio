import { Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/ui/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { SmartText, isPlaceholderText } from "@/components/ui/smart-text";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a message about a data, business intelligence, NLP or software project, or connect on LinkedIn and GitHub.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { owner } = siteConfig;
  const emailIsReal = !isPlaceholderText(owner.email) && owner.email.includes("@");

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative py-14 sm:py-16">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Let us talk about your problem
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Tell me about the data, the business question or the system you have
            in mind. I usually reply by email.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-bg p-5 shadow-[var(--shadow)]">
                <h2 className="text-lg font-bold tracking-tight text-text">
                  Contact details
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4.5 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block text-muted">Email</span>
                      {emailIsReal ? (
                        <a
                          href={`mailto:${owner.email}`}
                          className="font-medium text-text underline decoration-border underline-offset-4"
                        >
                          {owner.email}
                        </a>
                      ) : (
                        <SmartText text={owner.email} />
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <LinkedinIcon className="mt-0.5 size-4.5 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block text-muted">LinkedIn</span>
                      {owner.linkedin ? (
                        <a
                          href={owner.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-text underline decoration-border underline-offset-4"
                        >
                          View profile
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <SmartText text="[PLACEHOLDER: LinkedIn URL]" />
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GithubIcon className="mt-0.5 size-4.5 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block text-muted">GitHub</span>
                      {owner.github ? (
                        <a
                          href={owner.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-text underline decoration-border underline-offset-4"
                        >
                          View profile
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <SmartText text="[PLACEHOLDER: GitHub URL]" />
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4.5 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block text-muted">Location</span>
                      <SmartText text={owner.location} />
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted">
                <p className="font-semibold text-text">What happens to your message?</p>
                <p className="mt-2">
                  Your message is stored securely so I can reply. Your IP address
                  is only kept as a salted hash to stop spam. Messages are
                  deleted after 12 months.{" "}
                  <a href="/privacy" className="font-medium text-accent-text underline">
                    Read the privacy notice
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-bg p-6 shadow-[var(--shadow)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-text">
                Send a message
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                All fields are required unless marked otherwise.
              </p>
              <div className="mt-6">
                <ContactForm fallbackEmail={emailIsReal ? owner.email : null} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
