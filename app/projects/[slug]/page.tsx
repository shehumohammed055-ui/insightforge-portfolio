import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
  PlayCircle,
  Star,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToProjects } from "@/components/back-to-projects";
import { CaseStudyToc } from "@/components/case-study-toc";
import { CategoryIcon } from "@/components/category-icon";
import { mdxComponents } from "@/components/mdx";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { GithubIcon } from "@/components/ui/social-icons";
import { StatusBadge, statusMeta } from "@/components/ui/status-badge";
import { siteConfig } from "@/content/site";
import { getCategory } from "@/lib/categories";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjects,
} from "@/lib/projects";
import { renderMdx } from "@/lib/mdx-render";
import { formatDate } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.summary;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const category = getCategory(project.category);
  const { prev, next } = getAdjacentProjects(slug);
  const pageUrl = `${siteConfig.url}/projects/${project.slug}`;

  const linkEntries = [
    project.links?.github && {
      href: project.links.github,
      label: "GitHub repository",
      Icon: GithubIcon,
    },
    project.links?.live && {
      href: project.links.live,
      label: "Live project",
      Icon: ExternalLink,
    },
    project.links?.demo && {
      href: project.links.demo,
      label: "Demo",
      Icon: PlayCircle,
    },
    project.links?.notebook && {
      href: project.links.notebook,
      label: "Notebook",
      Icon: BookOpen,
    },
    project.links?.report && {
      href: project.links.report,
      label: "Report",
      Icon: FileText,
    },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GithubIcon }[];

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: pageUrl,
    ...(project.completedOn ? { datePublished: project.completedOn } : {}),
    keywords: project.technologies.join(", "),
    genre: category?.label,
    ...(project.role ? { contributor: { "@type": "Person", name: siteConfig.owner.fullName } } : {}),
    creator: {
      "@type": "Person",
      name: siteConfig.owner.fullName,
      url: siteConfig.url,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteConfig.url}/projects`,
      },
      ...(category
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: category.label,
              item: `${siteConfig.url}/projects?category=${category.id}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: category ? 4 : 3,
        name: project.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <article className="py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Container>
        <div className="mb-6">
          <BackToProjects />
        </div>

        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-text">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/projects" className="hover:text-text">
                Projects
              </Link>
            </li>
            {category ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={`/projects?category=${category.id}`}
                    className="hover:text-text"
                  >
                    {category.shortLabel}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-text">
              {project.title}
            </li>
          </ol>
        </nav>

        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {category ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${category.tileClass}`}
              >
                <CategoryIcon name={category.icon} className="size-3.5" />
                {category.label}
              </span>
            ) : null}
            <StatusBadge status={project.status} />
            {project.featured ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--info-border)] bg-[var(--info-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--info-text)]">
                <Star className="size-3.5" aria-hidden="true" />
                Featured
              </span>
            ) : null}
            {project.isPlaceholder ? (
              <span className="inline-flex items-center rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--warning-text)]">
                Sample content
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>

          {/* Metadata bar */}
          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {project.completedOn ? (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Completed on</dt>
                <CalendarDays className="size-4 text-muted" aria-hidden="true" />
                <dd>
                  <span className="text-muted">Completed </span>
                  <time dateTime={project.completedOn} className="font-medium text-text">
                    {formatDate(project.completedOn)}
                  </time>
                </dd>
              </div>
            ) : project.startedOn ? (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Started on</dt>
                <CalendarDays className="size-4 text-muted" aria-hidden="true" />
                <dd>
                  <span className="text-muted">Started </span>
                  <time dateTime={project.startedOn} className="font-medium text-text">
                    {formatDate(project.startedOn)}
                  </time>
                </dd>
              </div>
            ) : null}
            {project.role ? (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Role</dt>
                <UserRound className="size-4 text-muted" aria-hidden="true" />
                <dd className="text-text">{project.role}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <Chip key={tech} className="text-text">
                {tech}
              </Chip>
            ))}
          </div>

          {linkEntries.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {linkEntries.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-text transition-colors hover:border-border-strong"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <div className="mt-8">
          {project.isPlaceholder ? (
            <div className="mb-8 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] p-4 text-sm leading-relaxed text-[var(--warning-text)]">
              <strong>Sample content.</strong> This case study is a sample used
              to demonstrate the layout. It will be replaced with a real project
              before launch.
            </div>
          ) : null}

          {project.status !== "completed" ? (
            <div className="mb-8 rounded-xl border border-[var(--info-border)] bg-[var(--info-bg)] p-4 text-sm leading-relaxed text-[var(--info-text)]">
              <strong>{statusMeta[project.status].label}:</strong>{" "}
              {statusMeta[project.status].description} Details on this page may
              change as the work continues.
            </div>
          ) : null}

          {project.aiAssisted || project.category === "ai-assisted-development" ? (
            <div className="mb-8 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-text">
              <strong>AI-assisted development.</strong> This project was built
              with AI-assisted development. I defined the requirements, guided
              the build, reviewed the code and tested the application.
            </div>
          ) : null}
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-14">
          <div className="min-w-0">
            <CaseStudyToc sections={project.sections} variant="mobile" />
            <div className="prose-content max-w-3xl">
              {await renderMdx(project.content, mdxComponents)}
            </div>

            {/* Previous / next within the same category */}
            {prev || next ? (
              <nav
                aria-label="More projects in this category"
                className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
              >
                {prev ? (
                  <Link
                    href={`/projects/${prev.slug}`}
                    className="group rounded-2xl border border-border bg-bg p-4 transition-colors hover:border-border-strong"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      Previous project
                    </span>
                    <span className="mt-1.5 block font-semibold text-text">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link
                    href={`/projects/${next.slug}`}
                    className="group rounded-2xl border border-border bg-bg p-4 text-right transition-colors hover:border-border-strong"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                      Next project
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 block font-semibold text-text">
                      {next.title}
                    </span>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>

          <CaseStudyToc sections={project.sections} variant="desktop" />
        </div>
      </Container>
    </article>
  );
}
