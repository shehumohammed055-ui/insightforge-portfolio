import type { Metadata } from "next";
import { SkillsTabs, type SkillCategoryView } from "@/components/skills-tabs";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  skillCategories,
  skillLevelDescriptions,
  skillLevelLabels,
  type SkillLevel,
} from "@/content/skills";
import { getProjectsUsingTechnology } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Skills and technologies across Python, SQL, Power BI, machine learning, NLP and web development, with an honest Established or Learning level.",
  alternates: { canonical: "/skills" },
};

const levels: SkillLevel[] = ["established", "learning", "to-confirm"];

const levelDot: Record<SkillLevel, string> = {
  established: "bg-[var(--success-border)]",
  learning: "bg-[var(--info-border)]",
  "to-confirm": "bg-border-strong",
};

export default function SkillsPage() {
  // Link each skill to the projects that use it (generated from project files).
  const categories: SkillCategoryView[] = skillCategories.map((category) => ({
    id: category.id,
    title: category.title,
    description: category.description,
    skills: category.skills.map((skill) => ({
      name: skill.name,
      level: skill.level,
      projects: getProjectsUsingTechnology(skill.name).map((project) => ({
        slug: project.slug,
        title: project.title,
      })),
    })),
  }));

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative py-14 sm:py-16">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
            Skills and technologies
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-text sm:text-5xl">
            What I can use, and what I am still learning
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Every skill has an honest label instead of a score. An{" "}
            <strong className="text-text">Established</strong> skill links to a
            real project that uses it. <strong className="text-text">Learning</strong>{" "}
            means I am studying it now.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-wrap gap-3">
          {levels.map((level) => (
            <span
              key={level}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted"
            >
              <span
                className={cn("size-2 rounded-full", levelDot[level])}
                aria-hidden="true"
              />
              <strong className="font-semibold text-text">
                {skillLevelLabels[level]}
              </strong>
              <span className="hidden sm:inline">— {skillLevelDescriptions[level]}</span>
            </span>
          ))}
        </div>

        <SkillsTabs categories={categories} />
      </Section>

      <Section tone="surface" className="pt-0">
        <SectionHeading
          eyebrow="Keeping it honest"
          title="Why there are no percentage bars"
          description="Skill percentages are arbitrary. Two clear labels, plus links to real project evidence, say more and invite trust. Update levels in content/skills.ts."
        />
      </Section>
    </>
  );
}
