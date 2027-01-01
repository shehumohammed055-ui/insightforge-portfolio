import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Download,
  Mail,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/category-icon";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { SmartText } from "@/components/ui/smart-text";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/content/site";
import { categories } from "@/lib/categories";
import { getFeaturedProjects, getProjects } from "@/lib/projects";
import { toListItem } from "@/lib/search";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.owner.summary,
  alternates: { canonical: "/" },
};

const steps = [
  {
    title: "Understand the problem",
    text: "Start with the business question and the people who will use the answer.",
  },
  {
    title: "Prepare and analyse data",
    text: "Collect, clean and explore the data before modelling anything.",
  },
  {
    title: "Model and build",
    text: "Choose the simplest method that fits, then build and test it.",
  },
  {
    title: "Communicate and deliver",
    text: "Explain the findings plainly and recommend a practical next step.",
  },
];

export default function HomePage() {
  const { owner, cv } = siteConfig;
  const totalProjects = getProjects().length;
  const featured = getFeaturedProjects().map(toListItem);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 -right-24 size-[520px] rounded-full bg-accent/25 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative py-16 sm:py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent-text">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                Data · Business Intelligence · AI · Technology
              </p>

              <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-text sm:text-5xl lg:text-[3.4rem]">
                Transforming Data into <span className="text-accent-text">Insights</span>{" "}
                and Ideas into <span className="text-accent-text">Intelligent</span>{" "}
                Digital Solutions.
              </h1>

              <p className="mt-5 flex flex-wrap items-center gap-2 text-lg font-semibold text-text">
                <span>{siteConfig.name}</span>
                <span className="text-muted" aria-hidden="true">
                  ·
                </span>
                <SmartText text={owner.displayName} className="font-semibold" />
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {owner.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/projects" size="lg">
                  Explore Projects
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={cv.file}
                  download={cv.downloadName}
                  variant="secondary"
                  size="lg"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download CV
                </ButtonLink>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                {owner.github ? (
                  <a
                    href={owner.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-text"
                  >
                    <GithubIcon className="size-4" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-muted">
                    <GithubIcon className="size-4" aria-hidden="true" />
                    <SmartText text="[PLACEHOLDER: GitHub URL]" />
                  </span>
                )}
                {owner.linkedin ? (
                  <a
                    href={owner.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-text"
                  >
                    <LinkedinIcon className="size-4" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-muted">
                    <LinkedinIcon className="size-4" aria-hidden="true" />
                    <SmartText text="[PLACEHOLDER: LinkedIn URL]" />
                  </span>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-text"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Contact me
                </Link>
              </div>
            </div>

            {/* Portrait + small insight panel */}
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow)] lg:max-w-[380px]">
                <Image
                  src="/images/profile-placeholder.svg"
                  alt="Profile photo placeholder. Replace public/images/profile-placeholder.svg with your own photo."
                  fill
                  priority
                  unoptimized
                  sizes="(min-width: 1024px) 380px, 80vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-dashed border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-1 text-xs font-medium text-[var(--warning-text)]">
                  [PLACEHOLDER: profile photo]
                </span>
              </div>

              <div className="absolute -bottom-6 -left-2 hidden w-56 rounded-2xl border border-border bg-bg p-4 shadow-[var(--shadow)] sm:block lg:-left-10">
                <div className="flex items-center justify-between text-xs font-medium text-muted">
                  <span>Portfolio</span>
                  <BarChart3 className="size-4 text-accent-text" aria-hidden="true" />
                </div>
                <p className="mt-1 text-2xl font-bold tracking-tight text-text">
                  {totalProjects}{" "}
                  <span className="text-sm font-medium text-muted">
                    {totalProjects === 1 ? "project" : "projects"}
                  </span>
                </p>
                <div className="mt-3 flex h-10 items-end gap-1.5" aria-hidden="true">
                  {[35, 55, 40, 70, 60, 85, 100].map((height, index) => (
                    <span
                      key={index}
                      className="flex-1 rounded-sm bg-accent"
                      style={{ height: `${height}%`, opacity: 0.45 + index * 0.08 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Five professional areas */}
      <Section>
        <SectionHeading
          eyebrow="What I work on"
          title="Five areas, one practical goal"
          description="Each area links to the matching view of the project portfolio."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((category, index) => (
            <li
              key={category.id}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <Reveal delay={index * 40} className="h-full">
                <Link
                  href={`/projects?category=${category.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-bg p-5 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <span
                    className={`inline-flex size-11 items-center justify-center rounded-xl ${category.tileClass}`}
                  >
                    <CategoryIcon name={category.icon} className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base leading-snug font-bold tracking-tight text-text">
                    {category.label}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text">
                    View projects
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Featured projects (hidden until at least one real featured project exists) */}
      {featured.length > 0 ? (
        <Section tone="surface">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Selected work"
              title="Featured projects"
              description="A short selection of projects that show how I work."
            />
            <ButtonLink href="/projects" variant="secondary">
              All projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <li key={project.slug} className="h-full">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* How I work */}
      <Section tone={featured.length > 0 ? "default" : "surface"}>
        <SectionHeading
          eyebrow="How I work"
          title="Business problem first, tool second"
          description="A simple, repeatable process from question to recommendation."
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 50} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-border bg-bg p-5">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-fg">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold tracking-tight text-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Call to action */}
      <Section className="pt-0">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-fg sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-accent/25 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase opacity-80">
                <Sparkles className="size-4" aria-hidden="true" />
                Let us work together
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Have a data or technology problem worth solving?
              </h2>
              <p className="mt-3 text-base leading-relaxed opacity-85">
                Send a short message about the problem, the data or the system you
                have in mind.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-bg px-6 text-base font-semibold text-text transition-colors hover:bg-surface"
              >
                Contact me
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-12 items-center justify-center rounded-full border border-primary-fg/40 px-6 text-base font-semibold text-primary-fg transition-colors hover:bg-primary-fg/10"
              >
                <CheckCircle2 className="mr-2 size-4" aria-hidden="true" />
                See the work
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
