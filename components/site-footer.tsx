import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { navigation, siteConfig } from "@/content/site";
import { Container } from "@/components/ui/container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";

/**
 * Footer: key links, area links, social links, copyright and privacy notice.
 * Missing social URLs are shown as plain placeholders, never as fake links.
 */
export function SiteFooter() {
  const { owner } = siteConfig;

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <Container size="wide" className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold tracking-tight">
              Insight<span className="text-accent-text">Forge</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm text-muted">{owner.displayName}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-text">Pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Professional areas">
            <h2 className="text-sm font-semibold text-text">Areas</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/projects?category=${category.id}`}
                    className="text-muted transition-colors hover:text-text"
                  >
                    {category.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-text">Connect</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {owner.github ? (
                <li>
                  <a
                    href={owner.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
                  >
                    <GithubIcon className="size-4" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ) : (
                <li className="text-muted">
                  <span className="inline-flex items-center gap-2">
                    <GithubIcon className="size-4" aria-hidden="true" />
                    GitHub:{" "}
                    <span className="rounded border border-dashed border-[var(--warning-border)] bg-[var(--warning-bg)] px-1.5 text-xs text-[var(--warning-text)]">
                      [PLACEHOLDER: GitHub URL]
                    </span>
                  </span>
                </li>
              )}
              {owner.linkedin ? (
                <li>
                  <a
                    href={owner.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
                  >
                    <LinkedinIcon className="size-4" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ) : (
                <li className="text-muted">
                  <span className="inline-flex items-center gap-2">
                    <LinkedinIcon className="size-4" aria-hidden="true" />
                    LinkedIn:{" "}
                    <span className="rounded border border-dashed border-[var(--warning-border)] bg-[var(--warning-bg)] px-1.5 text-xs text-[var(--warning-text)]">
                      [PLACEHOLDER: LinkedIn URL]
                    </span>
                  </span>
                </li>
              )}
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-text"
          >
            Privacy notice
          </Link>
        </div>
      </Container>
    </footer>
  );
}
