import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import {
  projectFrontmatterSchema,
  type ProjectCategory,
  type ProjectFrontmatter,
} from "./schema";
import { slugifyHeading } from "./utils";

/**
 * Data-access layer for portfolio projects.
 *
 * Content lives in /content/projects/<slug>.mdx (source of truth, versioned in
 * Git). Every page reads through the functions below, so the source can be
 * swapped (for example to Neon) later without changing the UI.
 */

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export interface ProjectSection {
  id: string;
  title: string;
}

export interface Project extends ProjectFrontmatter {
  /** MDX body without frontmatter, with empty sections removed. */
  content: string;
  /** Headings that have real content, in document order (for the TOC). */
  sections: ProjectSection[];
}

interface ParsedFrontmatter {
  data: unknown;
  body: string;
}

function splitFrontmatter(raw: string): ParsedFrontmatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) {
    throw new Error("Missing frontmatter block (--- ... ---)");
  }
  return { data: parseYaml(match[1]), body: match[2] ?? "" };
}

/**
 * Split the MDX body on "## " headings. A heading with no content under it is
 * dropped (the brief: "a section with no content is hidden").
 */
export function pruneEmptySections(body: string): {
  content: string;
  sections: ProjectSection[];
} {
  const lines = body.split(/\r?\n/);
  const blocks: { heading?: string; lines: string[] }[] = [];
  const intro: { heading?: string; lines: string[] } = { lines: [] };
  blocks.push(intro);

  let inCodeFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) inCodeFence = !inCodeFence;
    const headingMatch = !inCodeFence ? /^##\s+(.+?)\s*$/.exec(line) : null;
    if (headingMatch) {
      blocks.push({ heading: headingMatch[1], lines: [] });
    } else {
      blocks[blocks.length - 1].lines.push(line);
    }
  }

  const kept: string[] = [];
  const sections: ProjectSection[] = [];

  for (const block of blocks) {
    const text = block.lines.join("\n").trim();
    if (!block.heading) {
      if (text) kept.push(text);
      continue;
    }
    if (!text) continue; // empty section: hide it
    kept.push(`## ${block.heading}\n\n${text}`);
    sections.push({ id: slugifyHeading(block.heading), title: block.heading });
  }

  return { content: kept.join("\n\n"), sections };
}

function loadProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const projects: Project[] = [];
  const seenSlugs = new Map<string, string>();

  for (const file of files) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
    const { data, body } = splitFrontmatter(raw);
    const result = projectFrontmatterSchema.safeParse(data);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
        .join("\n");
      throw new Error(
        `Invalid project frontmatter in content/projects/${file}:\n${details}`,
      );
    }

    const frontmatter = result.data;
    const expectedSlug = file.replace(/\.mdx$/, "");
    if (frontmatter.slug !== expectedSlug) {
      throw new Error(
        `content/projects/${file}: slug "${frontmatter.slug}" must match the file name "${expectedSlug}".`,
      );
    }
    const previous = seenSlugs.get(frontmatter.slug);
    if (previous) {
      throw new Error(
        `Duplicate slug "${frontmatter.slug}" in ${previous} and ${file}.`,
      );
    }
    seenSlugs.set(frontmatter.slug, file);

    const { content, sections } = pruneEmptySections(body);
    projects.push({ ...frontmatter, content, sections });
  }

  return projects;
}

let cachedProjects: Project[] | null = null;

function allProjects(): Project[] {
  if (!cachedProjects) cachedProjects = loadProjects();
  return cachedProjects;
}

/** Default order: completed first, then newest first. */
function compareDefault(a: Project, b: Project): number {
  const aCompleted = a.status === "completed" ? 0 : 1;
  const bCompleted = b.status === "completed" ? 0 : 1;
  if (aCompleted !== bCompleted) return aCompleted - bCompleted;
  const aDate = a.completedOn ?? a.startedOn ?? "";
  const bDate = b.completedOn ?? b.startedOn ?? "";
  return bDate.localeCompare(aDate) || a.title.localeCompare(b.title);
}

export function getProjects(): Project[] {
  return [...allProjects()].sort(compareDefault);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects().find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getProjects().filter((project) => project.category === category);
}

/**
 * Featured strip on the Home page: only real (non-placeholder) featured
 * projects. The strip is hidden when this returns an empty list.
 */
export function getFeaturedProjects(): Project[] {
  return getProjects()
    .filter((project) => project.featured && !project.isPlaceholder)
    .sort(
      (a, b) =>
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
          (b.featuredOrder ?? Number.MAX_SAFE_INTEGER) ||
        (b.completedOn ?? "").localeCompare(a.completedOn ?? ""),
    )
    .slice(0, 4);
}

/** Previous / next project within the same category. */
export function getAdjacentProjects(slug: string): {
  prev?: Project;
  next?: Project;
} {
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const siblings = getProjectsByCategory(project.category);
  const index = siblings.findIndex((item) => item.slug === slug);
  return {
    prev: index > 0 ? siblings[index - 1] : undefined,
    next: index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : undefined,
  };
}

/** Technologies that exist in the content, for the technology filter. */
export function getAllTechnologies(): string[] {
  const set = new Set<string>();
  for (const project of allProjects()) {
    for (const tech of project.technologies) set.add(tech);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

/** Projects that use a given skill name (case-insensitive match). */
export function getProjectsUsingTechnology(name: string): Project[] {
  const needle = name.toLowerCase();
  return getProjects().filter((project) =>
    project.technologies.some((tech) => {
      const value = tech.toLowerCase();
      return value === needle || value.includes(needle) || needle.includes(value);
    }),
  );
}
