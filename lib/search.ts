import Fuse from "fuse.js";
import { categories } from "./categories";
import { PROJECT_STATUSES, type ProjectCategory, type ProjectStatus } from "./schema";
import type { Project } from "./projects";

/**
 * Pure filter / search / sort logic for the Projects page.
 * Kept free of React so it can be unit tested.
 */

export type SortKey = "featured" | "newest" | "oldest" | "title";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured first" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A to Z" },
];

export interface ProjectQuery {
  q: string;
  category: "all" | ProjectCategory;
  status: "all" | ProjectStatus;
  tech: "all" | string;
  sort: SortKey;
}

export const DEFAULT_QUERY: ProjectQuery = {
  q: "",
  category: "all",
  status: "all",
  tech: "all",
  sort: "featured",
};

type RawParams =
  | URLSearchParams
  | Record<string, string | string[] | undefined>;

function readParam(input: RawParams, name: string): string {
  if (typeof URLSearchParams !== "undefined" && input instanceof URLSearchParams) {
    return input.get(name) ?? "";
  }
  const value = (input as Record<string, string | string[] | undefined>)[name];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

/** Read the query state from URL params, ignoring invalid values. */
export function parseProjectQuery(input: RawParams): ProjectQuery {
  const q = readParam(input, "q").trim().slice(0, 100);

  const rawCategory = readParam(input, "category");
  const category = categories.some((c) => c.id === rawCategory)
    ? (rawCategory as ProjectCategory)
    : "all";

  const rawStatus = readParam(input, "status");
  const status = PROJECT_STATUSES.includes(rawStatus as ProjectStatus)
    ? (rawStatus as ProjectStatus)
    : "all";

  const rawTech = readParam(input, "tech");
  const tech = rawTech ? rawTech : "all";

  const rawSort = readParam(input, "sort");
  const sort = SORT_OPTIONS.some((o) => o.value === rawSort)
    ? (rawSort as SortKey)
    : "featured";

  return { q, category, status, tech, sort };
}

/** Build a URL query string from state. Empty/default values are omitted. */
export function buildProjectQueryString(query: Partial<ProjectQuery>): string {
  const params = new URLSearchParams();
  const value = { ...DEFAULT_QUERY, ...query };
  if (value.q.trim()) params.set("q", value.q.trim());
  if (value.category !== "all") params.set("category", value.category);
  if (value.status !== "all") params.set("status", value.status);
  if (value.tech !== "all") params.set("tech", value.tech);
  if (value.sort !== "featured") params.set("sort", value.sort);
  return params.toString();
}

/** True when no filter, search or non-default sort is active. */
export function isDefaultQuery(query: ProjectQuery): boolean {
  return (
    !query.q.trim() &&
    query.category === "all" &&
    query.status === "all" &&
    query.tech === "all" &&
    query.sort === "featured"
  );
}

export type ProjectListItem = Pick<
  Project,
  | "slug"
  | "title"
  | "category"
  | "summary"
  | "thumbnail"
  | "technologies"
  | "tags"
  | "status"
  | "completedOn"
  | "featured"
  | "featuredOrder"
  | "isPlaceholder"
  | "links"
>;

/** Strip the MDX body for client components (smaller payload). */
export function toListItem(project: Project): ProjectListItem {
  return {
    slug: project.slug,
    title: project.title,
    category: project.category,
    summary: project.summary,
    thumbnail: project.thumbnail,
    technologies: project.technologies,
    tags: project.tags,
    status: project.status,
    completedOn: project.completedOn,
    featured: project.featured,
    featuredOrder: project.featuredOrder,
    isPlaceholder: project.isPlaceholder,
    links: project.links,
  };
}

function compareProjects(a: ProjectListItem, b: ProjectListItem, sort: SortKey): number {
  if (sort === "title") return a.title.localeCompare(b.title);
  if (sort === "newest" || sort === "oldest") {
    const direction = sort === "newest" ? -1 : 1;
    const aDate = a.completedOn ?? "";
    const bDate = b.completedOn ?? "";
    if (aDate && bDate) return aDate.localeCompare(bDate) * direction;
    if (aDate) return -1;
    if (bDate) return 1;
    return a.title.localeCompare(b.title);
  }
  // featured: featured (with order) first, then completed first, then newest
  const aFeatured = a.featured ? 0 : 1;
  const bFeatured = b.featured ? 0 : 1;
  if (aFeatured !== bFeatured) return aFeatured - bFeatured;
  if (a.featured && b.featured) {
    const order =
      (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.featuredOrder ?? Number.MAX_SAFE_INTEGER);
    if (order !== 0) return order;
  }
  const aCompleted = a.status === "completed" ? 0 : 1;
  const bCompleted = b.status === "completed" ? 0 : 1;
  if (aCompleted !== bCompleted) return aCompleted - bCompleted;
  const byDate = (b.completedOn ?? "").localeCompare(a.completedOn ?? "");
  return byDate || a.title.localeCompare(b.title);
}

/** Apply search, filters and sort to the project list. */
export function filterAndSortProjects<T extends ProjectListItem>(
  projects: T[],
  query: ProjectQuery,
): T[] {
  let result = projects;

  if (query.q.trim()) {
    const fuse = new Fuse(result, {
      keys: [
        { name: "title", weight: 0.4 },
        { name: "summary", weight: 0.25 },
        { name: "technologies", weight: 0.15 },
        { name: "tags", weight: 0.1 },
        { name: "category", weight: 0.1 },
      ],
      threshold: 0.38, // typo-tolerant
      ignoreLocation: true,
      minMatchCharLength: 2,
    });
    result = fuse.search(query.q.trim()).map((hit) => hit.item);
  }

  if (query.category !== "all") {
    result = result.filter((project) => project.category === query.category);
  }
  if (query.status !== "all") {
    result = result.filter((project) => project.status === query.status);
  }
  if (query.tech !== "all") {
    result = result.filter((project) =>
      project.technologies.some(
        (tech) => tech.toLowerCase() === query.tech.toLowerCase(),
      ),
    );
  }

  // Search without an explicit sort: keep relevance. Otherwise sort explicitly.
  if (query.q.trim() && query.sort === "featured") {
    return [...result].sort((a, b) => {
      const aCompleted = a.status === "completed" ? 0 : 1;
      const bCompleted = b.status === "completed" ? 0 : 1;
      return aCompleted - bCompleted;
    });
  }
  return [...result].sort((a, b) => compareProjects(a, b, query.sort));
}
