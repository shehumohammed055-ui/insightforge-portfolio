import {
  ArrowRight,
  BookOpen,
  Compass,
  Download,
  Lightbulb,
  MessageSquareText,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { SmartText } from "@/components/ui/smart-text";
import { siteConfig } from "@/content/site";
import { skillCategories } from "@/content/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who I am, how I approach data and technology problems, what I am learning and how I use AI in my work.",
  alternates: { canonical: "/about" },
};

const approach = [
  {
    title: "Understand the problem",
    text: "Start with the business context, the people involved and what a good outcome looks like.",
    Icon: Compass,
  },
  {
    title: "Collect and clean the data",
    text: "Find reliable sources, check data quality and prepare the data before any analysis.",
    Icon: Wrench,
  },
  {
    title: "Analyse and model",
    text: "Explore the data, choose a method that fits the question and evaluate it honestly.",
    Icon: Target,
  },
  {
    title: "Build practical solutions",
    text: "Turn findings into dashboards, models, systems or applications that people can use.",
    Icon: Lightbulb,
  },
  {
    title: "Communicate and improve",
    text: "Explain results in plain language, note limitations and recommend the next step.",
    Icon: MessageSquareText,
  },
];

const timeline = [
  {
    period: "[PLACEHOLDER: period, e.g. 2023 – present]",
    title: "[PLACEHOLDER: milestone, e.g. started learning data analytics]",
    text: "[PLACEHOLDER: one or two sentences about what happened and what you learned]",
  },
  {
    period: "[PLACEHOLDER: period]",
    title: "[PLACEHOLDER: milestone, e.g. first end-to-end project]",
    text: "[PLACEHOLDER: one or two sentences]",
  },
  {
    period: "[PLACEHOLDER: period]",
    title: "[PLACEHOLDER: milestone, e.g. started building AI-assisted applications]",
    text: "[PLACEHOLDER: one or two sentences]",
  },
];

/** Skills currently marked "learning" (used in the "Currently learning" block). */
const learningSkills = skillCategories
  .flatMap((category) => category.skills)
  .filter((skill) => skill.level === "learning")
  .map((skill) => skill.name);

export default function AboutPage() {
  const { owner, cv } = siteConfig;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: owner.fullName,
    alternateName: siteConfig.name,
    description: owner.summary,
    url: siteConfig.url,
    ...(owner.github ? { sameAs: [owner.github, owner.linkedin].filter(Boolean) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Intro */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
              About me
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Analytical thinking, business understanding and practical technology.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              <SmartText text={owner.displayName} className="font-semibold text-text" />
              {" "}
              is an aspiring data and technology professional with interests
              across data analytics, business intelligence, machine learning,
              natural language processing and AI-assisted software and systems
              development.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              The goal is simple: combine analysis, business understanding and
              technology to develop useful solutions to real problems, and to
              explain the work clearly, including its limits.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/projects">
                View projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={cv.file}
                download={cv.downloadName}
                variant="secondary"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-border bg-bg shadow-[var(--shadow)]">
            <Image
              src="/images/profile-placeholder.svg"
              alt="Profile photo placeholder. Replace public/images/profile-placeholder.svg with your own photo."
              fill
              unoptimized
              sizes="(min-width: 1024px) 300px, 80vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-dashed border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-1 text-xs font-medium text-[var(--warning-text)]">
              [PLACEHOLDER: profile photo]
            </span>
          </div>
        </div>
      </section>

      {/* Interests */}
      <Section>
        <SectionHeading
          eyebrow="What interests me"
          title="The problems I like to work on"
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Understanding business and organisational problems before choosing a tool.",
            "Collecting, cleaning and analysing data to answer questions with evidence.",
            "Building predictive models and evaluating them honestly.",
            "Extracting insight from text and unstructured data with NLP.",
            "Developing practical software and management systems.",
            "Using artificial intelligence to improve productivity and software development.",
          ].map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-border bg-bg p-5 text-sm leading-relaxed text-text shadow-[var(--shadow)]"
            >
              <Sparkles className="mt-0.5 size-4.5 shrink-0 text-accent-text" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Approach */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="My approach"
          title="How I solve problems"
          description="Five steps, from the business question to a clear recommendation."
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {approach.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 40} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-border bg-bg p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-surface text-accent-text">
                      <step.Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-muted">0{index + 1}</span>
                  </div>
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

      {/* Learning journey */}
      <Section>
        <SectionHeading
          eyebrow="Learning journey"
          title="Milestones so far"
          description="Replace these placeholders with your real milestones in content/site.ts or this page."
        />
        <ol className="relative mt-10 space-y-6 border-l border-border pl-6">
          {timeline.map((item, index) => (
            <li key={index} className="relative">
              <span
                className="absolute top-1.5 -left-[1.95rem] size-3.5 rounded-full border-2 border-bg bg-accent"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold tracking-wide text-accent-text uppercase">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-bold tracking-tight text-text">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Currently learning + AI statement */}
      <Section tone="surface">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-bg p-6 sm:p-8">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface text-accent-text">
              <BookOpen className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-text">
              What I am currently learning
            </h2>
            {learningSkills.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {learningSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-text"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-base leading-relaxed text-muted">
                Skill levels are not confirmed yet. Update
                <code className="mx-1 rounded bg-surface px-1.5 py-0.5 font-mono text-xs">
                  content/skills.ts
                </code>
                to mark skills you are studying as{" "}
                <strong className="text-text">&quot;learning&quot;</strong>, and they
                will appear here.
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-muted">
              I mark skills as <strong className="text-text">Established</strong>{" "}
              only after using them in a real project, and{" "}
              <strong className="text-text">Learning</strong> while I am studying
              them.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-bg p-6 sm:p-8">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface text-accent-text">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-text">
              How I use AI
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              I use AI tools as an assistant, not as a replacement for
              understanding. On every build I define the business problem and
              requirements, plan the solution, guide the AI, review the code,
              make the technical decisions, test the result and fix issues.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              When a project is built this way, the case study says so clearly:
              it is presented as AI-assisted software and systems development,
              with a plain statement of what I did myself and what the AI tools
              generated.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
