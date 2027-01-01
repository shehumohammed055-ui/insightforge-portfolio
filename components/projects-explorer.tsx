"use client";

import {
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CategoryIcon } from "@/components/category-icon";
import { NlpPipeline } from "@/components/nlp-pipeline";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/categories";
import {
  buildProjectQueryString,
  DEFAULT_QUERY,
  filterAndSortProjects,
  isDefaultQuery,
  parseProjectQuery,
  SORT_OPTIONS,
  type ProjectListItem,
  type ProjectQuery,
  type SortKey,
} from "@/lib/search";
import { PROJECT_STATUSES, type ProjectCategory, type ProjectStatus } from "@/lib/schema";
import { statusMeta } from "@/components/ui/status-badge";

/** sessionStorage key used by "Back to projects" to restore filters. */
export const PROJECTS_QUERY_STORAGE_KEY = "insightforge:projects-query";

const selectClass =
  "h-10 w-full appearance-none rounded-xl border border-border bg-bg px-3 pr-8 text-sm font-medium text-text transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function SelectChevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
      aria-hidden="true"
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectsExplorer({
  projects,
  technologies,
}: {
  projects: ProjectListItem[];
  technologies: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo(
    () => parseProjectQuery(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );
  const results = useMemo(
    () => filterAndSortProjects(projects, query),
    [projects, query],
  );

  // The input keeps a local draft for instant typing; when the URL query
  // changes from outside (Reset, Back button), the draft follows it.
  const [searchText, setSearchText] = useState(query.q);
  const [lastUrlQuery, setLastUrlQuery] = useState(query.q);
  if (query.q !== lastUrlQuery) {
    setLastUrlQuery(query.q);
    setSearchText(query.q);
  }

  // Remember the current filters so the case-study "Back to projects" link
  // returns to the same view.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        PROJECTS_QUERY_STORAGE_KEY,
        searchParams.toString(),
      );
    } catch {
      // Storage can be blocked; the back link still goes to /projects.
    }
  }, [searchParams]);

  function update(
    patch: Partial<ProjectQuery>,
    mode: "push" | "replace" = "push",
  ) {
    const next: ProjectQuery = { ...query, ...patch };
    const qs = buildProjectQueryString(next);
    const url = qs ? `${pathname}?${qs}` : pathname;
    if (mode === "replace") {
      router.replace(url, { scroll: false });
    } else {
      router.push(url, { scroll: false });
    }
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const project of projects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const controlsDisabled = projects.length === 0;

  return (
    <div>
      {query.category === "nlp" ? <NlpPipeline /> : null}

      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
        {/* Category tabs */}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={query.category === "all"}
            onClick={() => update({ category: "all" })}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              query.category === "all"
                ? "border-primary bg-primary text-primary-fg"
                : "border-border bg-bg text-muted hover:border-border-strong hover:text-text"
            }`}
          >
            All
            <span className="text-xs opacity-75">({projects.length})</span>
          </button>
          {categories.map((category) => {
            const active = query.category === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  update({ category: category.id as ProjectCategory })
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-fg"
                    : "border-border bg-bg text-muted hover:border-border-strong hover:text-text"
                }`}
              >
                <CategoryIcon name={category.icon} className="size-3.5" />
                {category.shortLabel}
                <span className="text-xs opacity-75">
                  ({categoryCounts[category.id] ?? 0})
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div className="relative lg:col-span-1">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchText}
              disabled={controlsDisabled}
              onChange={(event) => {
                const value = event.target.value;
                setSearchText(value);
                update({ q: value }, "replace");
              }}
              placeholder="Search projects, tools, tags..."
              className="h-10 w-full rounded-xl border border-border bg-bg pr-9 pl-9 text-sm text-text placeholder:text-muted/80 transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
            {searchText ? (
              <button
                type="button"
                onClick={() => {
                  setSearchText("");
                  update({ q: "" }, "replace");
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-text"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Status */}
          <div className="relative">
            <label htmlFor="project-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="project-status"
              value={query.status}
              disabled={controlsDisabled}
              onChange={(event) =>
                update({
                  status: event.target.value as "all" | ProjectStatus,
                })
              }
              className={selectClass}
            >
              <option value="all">All statuses</option>
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {statusMeta[status].label}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>

          {/* Technology */}
          <div className="relative">
            <label htmlFor="project-tech" className="sr-only">
              Filter by technology or tag
            </label>
            <select
              id="project-tech"
              value={query.tech}
              disabled={controlsDisabled}
              onChange={(event) => update({ tech: event.target.value })}
              className={selectClass}
            >
              <option value="all">All technologies</option>
              {technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>

          {/* Sort */}
          <div className="relative">
            <label htmlFor="project-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="project-sort"
              value={query.sort}
              disabled={controlsDisabled}
              onChange={(event) =>
                update({ sort: event.target.value as SortKey })
              }
              className={selectClass}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p
            className="inline-flex items-center gap-2 text-sm text-muted"
            aria-live="polite"
            role="status"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Showing <strong className="font-semibold text-text">{results.length}</strong>{" "}
            of {projects.length}{" "}
            {projects.length === 1 ? "project" : "projects"}
          </p>
          {!isDefaultQuery(query) ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchText("");
                update(DEFAULT_QUERY);
              }}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset filters
            </Button>
          ) : null}
        </div>

        <details className="mt-4 text-sm text-muted">
          <summary className="cursor-pointer font-medium text-text">
            What do the status labels mean?
          </summary>
          <ul className="mt-2 space-y-1.5 pl-1">
            {PROJECT_STATUSES.map((status) => (
              <li key={status} className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${statusMeta[status].className}`}
                >
                  {statusMeta[status].label}
                </span>
                <span>{statusMeta[status].description}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>

      {results.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((project, index) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} priority={index < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <p className="text-lg font-semibold text-text">
            {projects.length === 0
              ? "No projects yet"
              : "No projects match these filters"}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            {projects.length === 0
              ? "New projects will appear here as they are added. Check back soon."
              : "Try a different search word, or clear the filters to see all projects."}
          </p>
          {projects.length > 0 ? (
            <Button
              className="mt-5"
              onClick={() => {
                setSearchText("");
                update(DEFAULT_QUERY);
              }}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Reset filters
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}
