// Scaffold a new project case study.
// Run: npm run new-project
// Creates content/projects/<slug>.mdx and public/projects/<slug>/.
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

const CATEGORIES = [
  "data-analytics",
  "business-intelligence",
  "machine-learning",
  "nlp",
  "ai-assisted-development",
];
const STATUSES = ["completed", "in-progress", "experimental"];

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  const title = (await rl.question("Project title: ")).trim();
  if (!title) throw new Error("Title is required.");

  let slug = slugify((await rl.question(`Slug [${slugify(title)}]: `)).trim() || title);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) slug = slugify(title);

  console.log(`Categories: ${CATEGORIES.map((c, i) => `${i + 1}) ${c}`).join("  ")}`);
  const categoryAnswer = (await rl.question("Category [1]: ")).trim();
  const category = CATEGORIES[Number(categoryAnswer || 1) - 1] ?? CATEGORIES[0];

  console.log(`Statuses: ${STATUSES.map((s, i) => `${i + 1}) ${s}`).join("  ")}`);
  const statusAnswer = (await rl.question("Status [1]: ")).trim();
  const status = STATUSES[Number(statusAnswer || 1) - 1] ?? STATUSES[0];

  const today = new Date().toISOString().slice(0, 10);
  const completedOn =
    status === "completed"
      ? (await rl.question(`Completion date YYYY-MM-DD [${today}]: `)).trim() || today
      : "";
  const startedOn = (await rl.question(`Start date YYYY-MM-DD [${today}]: `)).trim() || today;

  const contentDir = path.join(process.cwd(), "content", "projects");
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (fs.existsSync(filePath)) throw new Error(`content/projects/${slug}.mdx already exists.`);

  const imageDir = path.join(process.cwd(), "public", "projects", slug);
  fs.mkdirSync(imageDir, { recursive: true });

  const frontmatter = [
    "---",
    `slug: ${slug}`,
    `title: ${JSON.stringify(title)}`,
    `category: ${category}`,
    `summary: "[PLACEHOLDER: one-line summary, 200 characters maximum]"`,
    "thumbnail:",
    `  src: /projects/${slug}/thumbnail.jpg`,
    `  alt: ${JSON.stringify(`Thumbnail for ${title}`)}`,
    "technologies:",
    `  - "[PLACEHOLDER: first technology]"`,
    "tags: []",
    `status: ${status}`,
    ...(startedOn ? [`startedOn: "${startedOn}"`] : []),
    ...(completedOn ? [`completedOn: "${completedOn}"`] : []),
    "featured: false",
    'role: "[PLACEHOLDER: what you did on this project]"',
    "isPlaceholder: true",
    "---",
  ].join("\n");

  const sections = [
    "Project overview",
    "Problem statement",
    "Project objectives",
    "Dataset or information sources",
    "Tools and technologies used",
    "Methodology and implementation",
    "Data preparation or system development process",
    "Results and key findings",
    "Visualisations, screenshots or demonstrations",
    "Business implications and recommendations",
    "Challenges encountered and lessons learned",
    "Links and further information",
  ];

  const body = [
    "",
    "<Callout type=\"warning\" title=\"Work in progress\">",
    "  Replace every [PLACEHOLDER: ...] with real content, then set `isPlaceholder: false`.",
    "</Callout>",
    "",
    ...sections.flatMap((heading) => [
      `## ${heading}`,
      "",
      "[PLACEHOLDER: write this section. Delete the heading if it does not apply.]",
      "",
    ]),
  ].join("\n");

  fs.writeFileSync(filePath, `${frontmatter}\n${body}`);
  console.log(`\nCreated content/projects/${slug}.mdx`);
  console.log(`Created public/projects/${slug}/`);
  console.log("\nNext steps:");
  console.log(`  1. Add a thumbnail at public/projects/${slug}/thumbnail.jpg (1200x750, under 300 KB).`);
  console.log(`  2. Fill in the case study and frontmatter.`);
  console.log(`  3. Commit and push; Vercel deploys automatically.`);
}

main()
  .catch((error) => {
    console.error(error.message ?? error);
    process.exitCode = 1;
  })
  .finally(() => rl.close());
