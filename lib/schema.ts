import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "data-analytics",
  "business-intelligence",
  "machine-learning",
  "nlp",
  "ai-assisted-development",
] as const;

export const PROJECT_STATUSES = [
  "completed",
  "in-progress",
  "experimental",
] as const;

export const projectCategorySchema = z.enum(PROJECT_CATEGORIES);
export const projectStatusSchema = z.enum(PROJECT_STATUSES);

export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;

const httpsUrl = z.url({
  protocol: /^https$/,
  error: "Must be a valid https:// link",
});

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use an ISO date in the form YYYY-MM-DD");

const linksSchema = z
  .object({
    github: httpsUrl.optional(),
    live: httpsUrl.optional(),
    demo: httpsUrl.optional(),
    notebook: httpsUrl.optional(),
    report: httpsUrl.optional(),
  })
  .strict();

/**
 * Schema for the frontmatter of /content/projects/<slug>.mdx.
 * Unknown fields are rejected (`.strict()`) so typos fail the build.
 */
export const projectFrontmatterSchema = z
  .object({
    slug: z
      .string()
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must be lowercase letters, numbers and single hyphens",
      ),
    title: z.string().min(3, "Title is too short").max(120),
    category: projectCategorySchema,
    summary: z.string().min(10).max(200, "Summary must be 200 characters or fewer"),
    thumbnail: z
      .object({
        src: z.string().min(1),
        alt: z.string().min(1, "Thumbnail needs alt text"),
      })
      .strict(),
    technologies: z.array(z.string().min(1)).min(1, "Add at least one technology"),
    tags: z.array(z.string().min(1)).optional(),
    status: projectStatusSchema,
    completedOn: isoDate.optional(),
    startedOn: isoDate.optional(),
    featured: z.boolean(),
    featuredOrder: z.number().int().optional(),
    role: z.string().min(1).optional(),
    aiAssisted: z.boolean().optional(),
    links: linksSchema.optional(),
    isPlaceholder: z.boolean(),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        ogImage: z.string().optional(),
      })
      .strict()
      .optional(),
  })
  .strict()
  .superRefine((project, ctx) => {
    if (project.status === "completed" && !project.completedOn) {
      ctx.addIssue({
        code: "custom",
        path: ["completedOn"],
        message: "completedOn is required when status is 'completed'",
      });
    }
    const placeholderPattern = /^\[PLACEHOLDER:/i;
    if (placeholderPattern.test(project.thumbnail.src)) {
      ctx.addIssue({
        code: "custom",
        path: ["thumbnail", "src"],
        message: "Add a real thumbnail image path",
      });
    }
    if (placeholderPattern.test(project.thumbnail.alt)) {
      ctx.addIssue({
        code: "custom",
        path: ["thumbnail", "alt"],
        message: "Add real alt text for the thumbnail",
      });
    }
  });

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export const PLACEHOLDER_PATTERN = /\[PLACEHOLDER:[^\]]*\]/g;
