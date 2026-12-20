# Bharat Solutions — website

Marketing site for **Bharat Solutions** (Tirupati, Andhra Pradesh, India), built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

Pages: `/` (home), `/about`, `/services`, `/services/<slug>` (one per service: web-development,
mobile-apps, cloud-solutions, cybersecurity, data-analytics, it-support) and `/contact`.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Checks: `npx next typegen && npx tsc --noEmit` (typegen creates the route types on a fresh clone) and `npm run lint`.

## Deploy to GitHub Pages

`.github/workflows/deploy-pages.yml` builds a static export (`npm run build:pages`) and deploys it on
every push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Static hosting has no server, so on Pages the contact form validates in the browser and then opens
the visitor's email app pre-filled. To receive submissions directly instead, create a form on a static
form service (Formspree, Getform, Basin…) and add its URL as a repository variable named
`FORM_ENDPOINT` (**Settings → Secrets and variables → Actions → Variables**), then re-run the workflow.

To try the static build locally:

```bash
STATIC_EXPORT=true PAGES_BASE_PATH=/bharat-solutions-website npm run build
```

The output is in `out/`.

## Configure

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live URL for canonical / Open Graph / sitemap (default `https://bharateksolutions.com`) |
| `RESEND_API_KEY` | Enables server-side email delivery of the contact form via [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | Inbox for enquiries (default `contact@bharateksolutions.com`) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |

Without `RESEND_API_KEY` the form still validates, then opens the visitor's email app with the
message pre-filled, so no enquiry is lost.

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | **All copy and company facts.** Blocks marked `// Drafted copy — review` were newly written; `// Slot — awaiting data` blocks stay hidden until filled (social links, client logos, testimonials, WhatsApp). |
| `src/app/globals.css` | **All design tokens**: colour (light + dark), type scale, radius, motion, layout utilities. |
| `src/app/**/page.tsx` | One file per route. Inner-page copy is in `aboutPage`, `servicesPage`, `serviceDetails` and `contactPage` in `site.ts`. |
| `src/components/sections/*` | Page sections, shared between routes (home order is in `src/app/page.tsx`). |
| `src/components/ui/page-hero.tsx` | Breadcrumb + heading + photo block used at the top of every inner page. |
| `src/data/images.ts`, `src/assets/images/*` | Photos and their alt text. To use your own photo, replace the file with one of the same name. Sources: `CREDITS.md`. |
| `src/components/header.tsx` | Sticky header, Services dropdown, mobile drawer. |
| `src/components/contact-form.tsx`, `src/app/actions.ts`, `src/lib/contact-validation.ts` | Contact form, Server Action, shared validation. |
| `src/components/logo.tsx`, `public/brand/*` | Vector logo (light, dark, mark). |
| `src/app/opengraph-image.png`, `icon.svg`, `apple-icon.png` | Social card and icons. |
| `scripts/generate-seo-files.mjs` | Writes `robots.txt` and `sitemap.xml` before each dev/build. Add new routes to its list. |
| `src/lib/contact-transport*.ts` | Form delivery: Server Action (server build) or browser-only (static build). |

## Design notes

- Fonts (Google Fonts via `next/font`): **Source Serif 4** (display, weight 350), **Figtree** (body),
  **DM Mono** (eyebrows, buttons).
- Brand colours from the logo: navy `#0e223e`, orange `#e95c14`. Orange text uses `#b8470f` (light) /
  `#ff7a33` (dark) to meet WCAG AA.
- Light/dark theme follows the visitor's system setting until they choose one with the toggle.
- Photos are free-to-use Unsplash stock photos (see `CREDITS.md`). They are illustrative and do
  not show the company's own team or office, so swap in real photos when you have them.
- Scroll-reveal animations never hide content without JavaScript and are skipped when the visitor
  has reduced motion turned on.
