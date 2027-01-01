import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SmartText } from "@/components/ui/smart-text";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "What this website collects through the contact form, why, where it is stored, how long it is kept and how to ask for deletion.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const { owner } = siteConfig;

  return (
    <div className="py-14 sm:py-16">
      <Container size="narrow">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
          Privacy
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text">
          Privacy notice
        </h1>
        <p className="mt-3 text-sm text-muted">
          Short and plain. This site has no advertising trackers and no cookie
          banner.
        </p>

        <div className="prose-content mt-8">
          <h2>What I collect</h2>
          <ul>
            <li>Your name, email address, subject and message (from the contact form).</li>
            <li>
              A salted hash of your IP address, used only to limit spam and abuse.
              The raw IP address is never stored.
            </li>
            <li>The browser user agent string (truncated), for abuse diagnosis only.</li>
          </ul>

          <h2>Why</h2>
          <p>
            Only to reply to your message and to keep the contact form free of
            spam. Your details are not sold, shared or used for marketing.
          </p>

          <h2>Where it is stored</h2>
          <p>
            Messages are stored in a Neon PostgreSQL database (serverless
            Postgres), hosted on Amazon Web Services in the region{" "}
            <strong>aws-eu-west-2 (London)</strong>. The application is hosted on
            Vercel. Access to the database is restricted to the site owner.
          </p>

          <h2>How long it is kept</h2>
          <p>
            Contact messages are deleted or anonymised after{" "}
            <strong>12 months</strong> by a documented cleanup script.
          </p>

          <h2>Cookies and local storage</h2>
          <p>
            This site sets no tracking cookies. Your theme choice (Light, Dark
            or System) is saved in your browser&apos;s local storage only, and is
            never sent to the server. If privacy-friendly analytics are enabled
            later, they will be cookie-less.
          </p>

          <h2>Security</h2>
          <p>
            The site is served over HTTPS. Messages are stored with parameterised
            queries and are never shown publicly.
          </p>

          <h2>How to ask for deletion</h2>
          <p>
            Email{" "}
            <SmartText text={owner.email} />
            {" "}
            with the subject &quot;Delete my message&quot; and the email address
            you used, and I will delete your submission.
          </p>

          <h2>Changes</h2>
          <p>
            If this notice changes, the new version will be published on this
            page.
          </p>
        </div>
      </Container>
    </div>
  );
}
