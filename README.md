# InsightForge — Personal Portfolio Website

**Tagline:** Turning Data, Intelligence and Technology into Practical Solutions.

A modern, responsive and accessible portfolio for a data and technology
professional. It covers five areas:

1. Data Analytics
2. Business Intelligence
3. Machine Learning and Predictive Analytics
4. Natural Language Processing (NLP) — with its own hub and pipeline view
5. AI-Assisted Software and Systems Development

Built with Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS
v4, Neon PostgreSQL and Drizzle ORM. Hosted on Vercel.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Useful commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Content check, then production build |
| `npm start` | Run the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright + local Chrome) |
| `npm run new-project` | Scaffold a new project case study |
| `npm run db:generate` | Generate a Drizzle migration from `db/schema.ts` |
| `npm run db:migrate` | Apply migrations to Neon |
| `npm run cleanup:submissions` | Delete contact messages older than 12 months (`-- --dry-run` to count only) |
| `npm run icons` | Regenerate PNG icons from `app/icon.svg` |

---

## Environment variables

Copy `.env.example` to `.env.local` (never commit real values).

| Variable | Needed | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes (contact form) | Neon **pooled** connection string used by the app |
| `DATABASE_URL_UNPOOLED` | Yes (migrations) | Neon direct connection string for `drizzle-kit` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public URL for canonical links, sitemap and Open Graph |
| `IP_HASH_SALT` | Recommended | Long random string; salts the IP hash used for rate limiting |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile site key (bot challenge on the contact form) |
| `TURNSTILE_SECRET_KEY` | Optional | Turnstile secret key, verified on the server |
| `RESEND_API_KEY` | Optional | Resend API key for new-message email notifications |
| `CONTACT_NOTIFY_EMAIL` | Optional | Where to send notification emails |

Turnstile and email are **off by default**. The contact form still works and
stores messages when they are not set. If `DATABASE_URL` is missing, the form
shows a clear message instead of failing silently.

---

## How to add a project (one file + one image, no code changes)

1. Run `npm run new-project`. Answer the prompts (title, category, status).
   This creates:
   - `content/projects/<slug>.mdx` with all frontmatter and the case-study
     headings pre-filled with `[PLACEHOLDER: ...]`
   - `public/projects/<slug>/` for your images
2. Add a thumbnail at `public/projects/<slug>/thumbnail.jpg` and any other
   images in the same folder.
3. Fill in the frontmatter and the MDX body. Delete headings that do not apply
   (empty sections are hidden automatically).
4. Set `isPlaceholder: false` when the content is real.
5. Commit and push. Vercel deploys automatically.

Frontmatter fields (`content/projects/<slug>.mdx`) are validated with Zod at
build time. An invalid file fails the build with a clear message. Key rules:

- `slug` must match the file name.
- `completedOn` (YYYY-MM-DD) is required when `status: completed`.
- Links must be `https://`.
- Unknown fields are rejected.
- `thumbnail.alt` is required.

You can use these components inside the MDX body:
`<Callout>`, `<KeyTakeaways items={[...]} />`, `<KeyMetrics>` + `<Metric label value />`,
`<Figure src alt caption />`, `<Comparison left right />`, `<Tabs tabs={[...]} />`,
`<Embed src title href />`, and fenced code blocks get a copy button.

Status values: `completed`, `in-progress`, `experimental`.

### Placeholder check

`npm run build` runs `scripts/check-content.mjs` first. It:

- lists every `[PLACEHOLDER: ...]` in `content/`, and rewrites `CONTENT_TODO.md`;
- fails in strict mode (`CHECK_CONTENT_STRICT=1`, used by CI) if a project has
  `status: completed` and `isPlaceholder: false` but still contains placeholder
  text.

Sample projects carry `isPlaceholder: true` and show a **Sample content**
badge. Delete or replace them before launch.

---

## How to update skills

Edit `content/skills.ts`. Each skill has a level:

- `established` — used in a real project. Links to projects are generated
  automatically from each project's `technologies` list.
- `learning` — currently studying (shown on the About page too).
- `to-confirm` — level not supplied yet (current default for all skills).

There are no percentage bars or star ratings, by design.

## How to update the CV and personal details

- Replace `public/cv/Placeholder-Name-CV.pdf` with your real CV. Keep the same
  file name, or update `cv.file`, `cv.downloadName` and `cv.updatedOn` in
  `content/site.ts`.
- Edit name, headline, bio, email, LinkedIn and GitHub in `content/site.ts`.
- Replace `public/images/profile-placeholder.svg` with your photo (same path,
  or update the `src` in `app/page.tsx` and `app/about/page.tsx`).
- Education and certifications live in `app/resume/page.tsx`.

All remaining missing content is listed in `CONTENT_TODO.md`.

---

## Project structure

```
app/                 Routes (Home, About, Projects, case study, Skills, Resume,
                     Contact, Privacy, 404, error), sitemap, robots, manifest,
                     Open Graph images, contact server action
components/          Header, footer, theme toggle, project card, projects
                     explorer, NLP pipeline, skills tabs, contact form
components/ui/       Button, Card primitives, badges, chips, placeholders
components/mdx/      MDX components (callouts, metrics, figures, code, tabs)
content/             Site config, skills, projects/<slug>.mdx
db/                  Drizzle schema + committed migrations
lib/                 Data access, Zod schemas, search/filter logic, helpers
scripts/             new-project, content check, icons, placeholder CV, cleanup
public/              Images, project thumbnails, CV PDF, icons
tests/               Unit tests (Vitest) and end-to-end tests (Playwright)
```

## Image guidelines

- Thumbnails: 1200 × 750 px (16:10), JPG or WebP, under 300 KB.
- Case-study figures: 1200–1600 px wide, under 500 KB each.
- Profile photo: square, at least 600 × 600 px.
- Always write meaningful alt text (or empty alt for decorative images).
- Never include real customer data, personal data, keys or internal URLs in a
  screenshot.

---

## Deployment (GitHub + Vercel + Neon)

1. Push the repository to GitHub (`main` = production).
2. Import the repository in Vercel.
3. Add the environment variables in Vercel for **Production**, **Preview** and
   **Development**. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL.
4. Neon: the project is `insightforge` in `aws-eu-west-2` (London). Use the
   pooled connection string for `DATABASE_URL`. For preview deployments, point
   `DATABASE_URL` at a separate Neon branch so previews never write to
   production data. The Vercel project sets its function region to `lhr1` to
   be close to the database (see `vercel.json`).
5. Migrations are committed in `db/migrations/`. To apply new ones, run
   `npm run db:migrate` with `DATABASE_URL_UNPOOLED` set.
6. Every push to `main` deploys to production; pull requests get preview URLs.
7. Custom domain: add it in Vercel → Domains, then update
   `NEXT_PUBLIC_SITE_URL` and redeploy.

### Security checklist

- `.env*` files are gitignored (only `.env.example` is committed).
- Security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy,
  Permissions-Policy) are set in `next.config.ts`.
- Contact submissions are validated on the server with Zod, stored with
  parameterised queries (Drizzle) and never exposed publicly.
- If a secret is ever committed: rotate it immediately, then remove it from
  history.

### Cleaning old contact submissions

```bash
npm run cleanup:submissions             # delete rows older than 12 months
npm run cleanup:submissions -- --dry-run
```

Run it monthly (for example from a scheduled GitHub Action or manually).

---

## How to rotate secrets

1. Create a new key in the provider (Neon, Turnstile, Resend).
2. Update the value in Vercel → Settings → Environment Variables.
3. Update `.env.local` locally and in any other environment.
4. Revoke the old key in the provider dashboard.
5. Redeploy.

---

## Docs

- `CONTENT_TODO.md` — generated list of remaining placeholders and missing information.
- `DECISIONS.md` — main technical choices and why.
- `TEST_REPORT.md` — what was tested, results and known issues.
