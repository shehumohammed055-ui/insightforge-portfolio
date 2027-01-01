# Technical decisions

Short notes on the main choices, so the site is easy to maintain.

## Content in files, dynamic data in Neon

Project content lives in `/content/projects/<slug>.mdx`, versioned in Git.
This keeps content reviewable, fast (static pages) and free of database reads
per page view. Neon PostgreSQL stores only contact-form submissions. All
content reads go through `lib/projects.ts`, so a future move to database content
would not change the UI.

## Next.js 16 with Cache Components

The starter uses `cacheComponents: true` and `partialPrefetching: true`.
Content pages are static. The Projects page reads URL query state in a client
component inside a `<Suspense>` boundary. `new Date()` is not allowed during
prerender under Cache Components, so the footer uses `siteConfig.copyrightYear`
(update it once a year).

## MDX rendering: @mdx-js/mdx evaluate (not next-mdx-remote)

`next-mdx-remote` v6's RSC renderer dropped non-string JSX props (arrays and
numbers) in testing, which silently removed `<KeyTakeaways items={[...]}>` and
would break `<Tabs>`. `lib/mdx-render.tsx` compiles the MDX on the server with
`@mdx-js/mdx`'s `evaluate` and the React server `jsx-runtime`, which keeps all
props intact. No extra runtime dependency beyond `@mdx-js/mdx`.

## Tailwind CSS v4 with CSS variable tokens

Colours are CSS variables (`--bg`, `--surface`, `--text`, `--muted`,
`--primary`, `--accent`, `--border`, ...) mapped into Tailwind's theme with
`@theme inline`. Light mode is the default `:root`; dark mode is `.dark`
(managed by `next-themes`). Both modes use the same token names. Text-safe
accent colour (`--accent-text`) is separate from the light-blue decorative
accent so contrast meets WCAG 2.2 AA.

## Theme switching

`next-themes` with Light / Dark / System (default System). The theme class is
applied before first paint, so there is no flash of the wrong theme. The toggle
is a labelled native `<select>` for full keyboard and screen-reader support.

## Content Security Policy: static-friendly

A nonce-based CSP would force every page to render per request and lose static
generation. The CSP in `next.config.ts` therefore allows `'unsafe-inline'` for
scripts and styles (needed by Next.js hydration) and only whitelists Cloudflare
Turnstile. Other headers: HSTS, X-Frame-Options DENY, nosniff,
Referrer-Policy, Permissions-Policy, frame-ancestors 'none'.

## Contact form

- One Zod schema (`lib/contact-schema.ts`) is used in the browser and on the
  server; the server is the authority.
- A React server action (`app/actions/contact.ts`) handles submissions.
- Layered spam protection: honeypot field, minimum fill time, link-count check,
  optional Turnstile (verified server-side), and rate limiting (5 per hour per
  hashed IP). Suspected spam is stored with status `spam`, never dropped
  silently.
- Only a salted SHA-256 hash of the IP address is stored (`IP_HASH_SALT`).
- Email notification via Resend is optional and uses plain `fetch`, so no extra
  dependency is added.
- Origin check rejects cross-site submissions.

## Database access: Drizzle ORM + Neon HTTP driver

Drizzle gives typed, parameterised queries and committed SQL migrations.
`db/index.ts` returns `null` when `DATABASE_URL` is missing so the site still
builds and runs without a database. Migrations are applied with
`npm run db:migrate` using the unpooled connection.

## Search and filters: Fuse.js + URL state

Fuse.js gives typo-tolerant client-side search over title, summary,
technologies, tags and category. Filter, search and sort state lives in the URL
query string, so views can be shared and the Back button works. The last query
is kept in `sessionStorage` so "Back to projects" restores the same view.

## Accessibility approach

- Skip link as the first focusable element.
- Semantic landmarks, one `h1` per page, logical heading order.
- Status shown with text + icon, never colour alone.
- Native `<select>` controls for filters (keyboard and screen-reader friendly).
- Mobile menu is a modal dialog with focus trap, Escape to close and focus
  return.
- `prefers-reduced-motion` disables all animation and smooth scrolling.
- All animations are short (≤ 400 ms) and never block content.

## Icons and branding

Favicon is an SVG monogram ("IF") served from `app/icon.svg`; `app/apple-icon.png`
and `public/icons/*.png` are generated from it with `scripts/generate-icons.mjs`
(Sharp). GitHub and LinkedIn brand icons are small local SVGs because recent
lucide-react versions removed brand icons.

## Known caveats

- `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000`; set it in Vercel.
- The placeholder CV is a generated one-page PDF. Replace it with a real CV.
- Sample project images: one generated illustration and one hand-made SVG
  placeholder.
- Brand name check (trademark/domain) for "InsightForge" is recommended before
  commercial use; it does not block development.
