"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { skillLevelDescriptions, skillLevelLabels, type SkillLevel } from "@/content/skills";

export interface SkillWithProjects {
  name: string;
  level: SkillLevel;
  projects: { slug: string; title: string }[];
}

export interface SkillCategoryView {
  id: string;
  title: string;
  description: string;
  skills: SkillWithProjects[];
}

const levelStyles: Record<SkillLevel, string> = {
  established:
    "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]",
  learning:
    "border-[var(--info-border)] bg-[var(--info-bg)] text-[var(--info-text)]",
  "to-confirm":
    "border-border bg-surface text-muted",
};

/** Tabs by skill category with accessible chips and project links. */
export function SkillsTabs({ categories }: { categories: SkillCategoryView[] }) {
  const [active, setActive] = useState(categories[0]?.id ?? "");

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const current = categories.findIndex((category) => category.id === active);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (current + 1) % categories.length
        : (current - 1 + categories.length) % categories.length;
    const nextId = categories[next].id;
    setActive(nextId);
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const selected = category.id === active;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`skills-tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`skills-panel-${category.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(category.id)}
              onKeyDown={onKeyDown}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-bg text-muted hover:border-border-strong hover:text-text",
              )}
            >
              {category.title}
              <span className="ml-1.5 text-xs opacity-75">
                ({category.skills.length})
              </span>
            </button>
          );
        })}
      </div>

      {categories.map((category) => (
        <div
          key={category.id}
          role="tabpanel"
          id={`skills-panel-${category.id}`}
          aria-labelledby={`skills-tab-${category.id}`}
          hidden={category.id !== active}
          className="mt-6 rounded-2xl border border-border bg-bg p-5 shadow-[var(--shadow)] sm:p-6"
        >
          <p className="text-sm text-muted">{category.description}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="rounded-xl border border-border bg-surface px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-text">
                    {skill.name}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold",
                      levelStyles[skill.level],
                    )}
                    title={skillLevelDescriptions[skill.level]}
                  >
                    {skillLevelLabels[skill.level]}
                  </span>
                </div>
                {skill.projects.length > 0 ? (
                  <ul className="mt-2 space-y-1">
                    {skill.projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent-text underline decoration-border underline-offset-2 hover:text-text"
                        >
                          {project.title}
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
