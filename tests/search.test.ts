import { describe, expect, it } from "vitest";
import {
  buildProjectQueryString,
  DEFAULT_QUERY,
  filterAndSortProjects,
  isDefaultQuery,
  parseProjectQuery,
  type ProjectListItem,
} from "@/lib/search";

const projects: ProjectListItem[] = [
  {
    slug: "sales-analysis",
    title: "Sales Performance Analysis",
    category: "data-analytics",
    summary: "Exploratory analysis of sales data.",
    thumbnail: { src: "/a.jpg", alt: "a" },
    technologies: ["Python", "Pandas"],
    tags: ["sales"],
    status: "completed",
    completedOn: "2025-01-15",
    featured: true,
    featuredOrder: 1,
    isPlaceholder: false,
  },
  {
    slug: "review-sentiment",
    title: "Customer Review Sentiment Analysis",
    category: "nlp",
    summary: "Text classification of customer reviews.",
    thumbnail: { src: "/b.jpg", alt: "b" },
    technologies: ["Python", "TF-IDF", "Naive Bayes"],
    tags: ["sentiment"],
    status: "in-progress",
    completedOn: undefined,
    featured: false,
    isPlaceholder: false,
  },
  {
    slug: "farm-system",
    title: "Farm Management System",
    category: "ai-assisted-development",
    summary: "A management system for a small farm.",
    thumbnail: { src: "/c.jpg", alt: "c" },
    technologies: ["Next.js", "React"],
    tags: ["management"],
    status: "completed",
    completedOn: "2025-06-01",
    featured: false,
    isPlaceholder: false,
  },
];

describe("parseProjectQuery", () => {
  it("uses defaults for missing or invalid values", () => {
    const query = parseProjectQuery(
      new URLSearchParams("category=not-real&status=fake&sort=nope"),
    );
    expect(query).toEqual(DEFAULT_QUERY);
  });

  it("reads valid values", () => {
    const query = parseProjectQuery(
      new URLSearchParams("q=python&category=nlp&status=in-progress&tech=TF-IDF&sort=title"),
    );
    expect(query).toEqual({
      q: "python",
      category: "nlp",
      status: "in-progress",
      tech: "TF-IDF",
      sort: "title",
    });
  });
});

describe("buildProjectQueryString", () => {
  it("omits default values", () => {
    expect(buildProjectQueryString(DEFAULT_QUERY)).toBe("");
  });

  it("round-trips through parseProjectQuery", () => {
    const state = {
      q: "sales",
      category: "data-analytics" as const,
      status: "completed" as const,
      tech: "Python",
      sort: "newest" as const,
    };
    const qs = buildProjectQueryString(state);
    expect(parseProjectQuery(new URLSearchParams(qs))).toEqual(state);
  });
});

describe("filterAndSortProjects", () => {
  it("filters by category", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      category: "nlp",
    });
    expect(result.map((p) => p.slug)).toEqual(["review-sentiment"]);
  });

  it("filters by status", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      status: "in-progress",
    });
    expect(result.map((p) => p.slug)).toEqual(["review-sentiment"]);
  });

  it("filters by technology (case-insensitive)", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      tech: "tf-idf",
    });
    expect(result.map((p) => p.slug)).toEqual(["review-sentiment"]);
  });

  it("sorts newest first", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      sort: "newest",
    });
    expect(result.map((p) => p.slug)).toEqual([
      "farm-system",
      "sales-analysis",
      "review-sentiment",
    ]);
  });

  it("sorts by title A to Z", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      sort: "title",
    });
    expect(result.map((p) => p.slug)).toEqual([
      "review-sentiment",
      "farm-system",
      "sales-analysis",
    ]);
  });

  it("puts featured projects first by default", () => {
    const result = filterAndSortProjects(projects, DEFAULT_QUERY);
    expect(result[0].slug).toBe("sales-analysis");
  });

  it("is typo tolerant in search", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      q: "sentimnt",
    });
    expect(result.map((p) => p.slug)).toContain("review-sentiment");
  });

  it("returns an empty list when nothing matches", () => {
    const result = filterAndSortProjects(projects, {
      ...DEFAULT_QUERY,
      category: "nlp",
      status: "completed",
    });
    expect(result).toEqual([]);
  });

  it("detects default query", () => {
    expect(isDefaultQuery(DEFAULT_QUERY)).toBe(true);
    expect(isDefaultQuery({ ...DEFAULT_QUERY, q: "x" })).toBe(false);
  });
});
