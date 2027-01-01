# Test report

Date: 2026-12-31. Environment: Windows, Node 26, npm 12, local production build
(`next start`) with the Neon `insightforge` database (aws-eu-west-2).

## Automated checks run

| Check | Command | Result |
| --- | --- | --- |
| TypeScript (strict) | `npx tsc --noEmit` | Pass, 0 errors |
| Lint | `npx eslint .` | Pass, 0 errors, 0 warnings |
| Unit tests | `npx vitest run` | Pass, 24 tests in 2 files |
| Content check + production build | `npm run build` | Pass, 18 static routes generated |
| End-to-end tests | `E2E_CONTACT=1 npx playwright test` | Pass, 9 tests in Chrome |
| Database smoke test | `node scripts/smoke-db.mjs` | Pass (insert, select, delete) |

### Unit tests (Vitest)

- `tests/schema.test.ts`: project frontmatter validation (required completion
  date, unknown fields rejected, https-only links, summary length, placeholder
  alt text), contact form validation (trimming, minimum lengths, consent,
  email format, control-character stripping).
- `tests/search.test.ts`: query parsing and defaults, query string
  round-trip, category/status/technology filters, sort orders, typo-tolerant
  search, empty results, reset detection.

### End-to-end tests (Playwright, desktop Chrome 1440-ish + mobile 390×844)

1. Home shows headline, primary actions and five area tiles.
2. Skip link is the first focusable element.
3. Mobile menu opens as a dialog and closes with Escape, returning focus.
4. Theme select switches to dark, persists after reload, switches back to light.
5. Projects: category filter updates URL, NLP view shows the NLP hub; Back
   button restores previous view; typo search ("sentimnt") finds the sentiment
   project; Reset filters restores both projects; sort updates URL.
6. Case study opens from a filtered list, shows Key takeaways and "On this
   page", and "Back to projects" restores the filter.
7. CV download URL returns a PDF.
8. Contact form: empty submit shows accessible field error, marks the field
   `aria-invalid` and moves focus to it.
9. Contact form: valid submit returns the success message and the row is stored
   in Neon with status `new` and a 64-character IP hash. Test rows were deleted
   after the run.

### Manual checks run

- Curl of every route: `/`, `/about`, `/projects`, both sample case studies,
  `/skills`, `/resume`, `/contact`, `/privacy`, `/sitemap.xml`, `/robots.txt`,
  `/manifest.webmanifest`, both Open Graph image routes, and an unknown URL
  (returns 404 with the friendly page).
- Security headers present on responses (CSP, HSTS, X-Frame-Options, nosniff,
  Referrer-Policy, Permissions-Policy).
- Case-study HTML contains section ids for the table of contents, the sample
  content notice, key takeaways and MDX components.
- Home page hides the Featured strip when no real featured project exists.
- Contact submissions stored with hashed IP only; no raw IP column exists.

Live site (https://insightforge-portfolio.vercel.app): every route returned
200 (404 for an unknown URL), the sitemap uses the production URL, security
headers are present, the CV PDF downloads, and all 9 end-to-end tests passed
against the live deployment, including a contact form submission stored in
Neon with status `new`.

## Not tested here

- Lighthouse scores (not run in this environment). Targets: 90+ on mobile Home,
  Projects and one case study.
- Automated axe accessibility scan and screen-reader pass (not run).
- Turnstile and Resend paths (optional features, no keys configured) were not
  exercised.
- Visual review at all five widths (360, 768, 1024, 1280, 1536) beyond the
  Playwright desktop and mobile viewports.
- Email delivery, preview deployments and custom domain.

## Known issues

- Deployment verification depends on the live Vercel URL; see the handover notes.
