/**
 * Site-wide content and configuration.
 *
 * Fill in the [PLACEHOLDER: ...] values with your real details.
 * Everything else on the site reads from this file, so you only edit here.
 */

export const siteConfig = {
  name: "InsightForge",
  tagline: "Turning Data, Intelligence and Technology into Practical Solutions.",

  // Section 16 of the brief: the owner's details. Replace these placeholders.
  owner: {
    fullName: "[PLACEHOLDER: Your full name]",
    displayName: "[PLACEHOLDER: Your display name]",
    headline:
      "Transforming Data into Insights and Ideas into Intelligent Digital Solutions.",
    // Short summary used on the Home hero and the About page.
    summary:
      "I am an aspiring data and technology professional passionate about transforming raw data into meaningful insights and developing practical digital solutions. My interests span data analytics, business intelligence, machine learning, natural language processing and AI-assisted software development.",
    location: "[PLACEHOLDER: Your city, country]",
    // Contact details (shown on the Contact page and footer).
    email: "[PLACEHOLDER: Your email address]",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
    github: "", // e.g. "https://github.com/your-handle"
  },

  // Public CV file in /public/cv/. Replace the placeholder PDF with your real CV
  // (keep the same file name, or update `cv.file` here).
  cv: {
    file: "/cv/Placeholder-Name-CV.pdf",
    downloadName: "Placeholder-Name-CV.pdf",
    // Shown on the Resume page. Update after replacing the file.
    updatedOn: "[PLACEHOLDER: CV last-updated date]",
  },

  // Optional: Turnstile is enabled only when both keys are set in the environment.
  // See .env.example.

  // Used for canonical URLs, Open Graph and sitemap.
  // Set NEXT_PUBLIC_SITE_URL in Vercel once you have a domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // Footer copyright year. Update this once a year (a static value keeps every
  // page fully static; a runtime `new Date()` is not allowed during prerender).
  copyrightYear: 2026,
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;
