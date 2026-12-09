# Visionova Digital Website

Production-ready frontend for **Visionova Digital** (digital marketing & creative solutions).
React 18 + Vite 5 + React Router 7 + Framer Motion + Lucide icons + custom CSS. English (default) and Arabic (full RTL).

## Pages
`/` Home · `/services` + 7 service pages (`/services/<slug>`) · `/work` · `/blog` + `/blog/<slug>` · `/about` · `/contact` · `/request-service` · `/privacy-policy` · `/design-system` (internal reference, `noindex`) · 404.

## Run on Windows
1. Install **Node.js 20 LTS or newer** from https://nodejs.org (one time).
2. Unzip the project and double-click **`START.bat`**. It installs dependencies on the first run, starts the dev server and opens http://localhost:5173.
3. Double-click **`BUILD.bat`** to create the production build in `dist/` (it asks for your website address, see `SITE_URL` below).

Manual commands: `npm install` · `npm run dev` · `npm run build` · `npm run preview` (serves `dist/` at http://localhost:4173).

## Production build
```
SITE_URL=https://www.your-domain.com npm run build     # macOS / Linux
set SITE_URL=https://www.your-domain.com && npm run build   # Windows cmd
```
`npm run build` = `vite build` + `scripts/postbuild.mjs`. The post-build step writes, for every route, an HTML file with the correct `<title>`, description, canonical, Open Graph / Twitter tags and JSON-LD, and generates `sitemap.xml` and `robots.txt`.
**Set `SITE_URL`** for real builds. Without it the build prints a warning, omits canonical/OG URLs from the static HTML and writes `https://YOUR-DOMAIN.com` into `sitemap.xml` / `robots.txt`.

## Deploy to Cloudflare Pages
**Option A: Git integration (recommended)**
1. Push this project to GitHub / GitLab.
2. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → select the repository.
3. Build settings: **Framework preset** `None` (or Vite) · **Build command** `npm run build` · **Build output directory** `dist`.
4. Environment variables (Production and Preview): `NODE_VERSION` = `20` and `SITE_URL` = `https://your-final-domain.com` (no trailing slash).
5. *Save and Deploy*. Then add your custom domain under *Custom domains*.

**Option B: Direct upload**
1. Run `BUILD.bat` (or `SITE_URL=... npm run build`).
2. *Workers & Pages* → *Create* → *Pages* → *Upload assets* → upload the `dist` folder (or `npx wrangler pages deploy dist`).

Notes
- Routing: the site is a single-page app. Cloudflare Pages serves `index.html` for unknown URLs automatically when the project has no `404.html` (do not add one). The in-app 404 page is `noindex`.
- `public/_headers` already sets security headers and long-term caching for `/assets/*`.
- After going live, submit `https://your-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## What you must configure before launch (`src/config/site.js`)
| Setting | Why |
|---|---|
| `email`, `address` | Still empty on purpose (not provided). The site shows highlighted placeholders (e.g. `[email@your-domain.com]`) until you fill them in. `phone` is set to the Visionova Digital number. |
| `socials` | Facebook (https://www.facebook.com/VisionovaDigital) is configured. Add Instagram, LinkedIn, YouTube etc. when they exist (commented examples are in the file); they also feed structured data. |
| `forms.endpoint` | **Forms do not reach a server until you set this.** See "Forms" below. |
| `twitterHandle` | Optional `twitter:site`. |
| `currency` | Currency label for the budget ranges on the request form (default `USD`). |
| `content.blogIsSample` | `true` = blog pages are `noindex` and excluded from the sitemap (the 7 articles are demonstration content). Set to `false` after replacing them with real articles. |
| `content.privacyIsDraft` | `true` = privacy page is `noindex`. It is a template with highlighted `[[placeholders]]` that the company and legal counsel must complete. Set to `false` when final. |

## Forms (contact + request service)
All forms submit through one integration layer: `src/lib/submissions.js`.
- `forms.endpoint` set → JSON `POST` to that URL (Formspree, Basin, Getform, your own API...). Fields: `formType`, `language`, `submittedAt`, plus the form fields.
- No endpoint but `email` set → opens the visitor's email app with the message pre-filled.
- Neither (current state) → **demo mode**: nothing is transmitted and the visitor is told so honestly ("Nothing was sent yet") with a copy button.

## Editing content
- All text: `src/i18n/locales/en*.js` and `ar*.js` (identical key structure; both languages must be updated together).
- Services: `src/data/services.js`, `servicePages.js` (identity, layout variants), copy in `*.services.js`.
- Blog: add an entry to `src/data/blog.js` and its copy in `en.blog.js` / `ar.blog.js`.
- Page titles, descriptions and structured data: `*.seo.js` and `src/seo/meta.js`.
- Colors, spacing and type scale: `src/styles/tokens.css`.

## Structure
```
src/
  config/site.js       Business info, form endpoint, launch flags
  seo/                 meta.js (per-route metadata + JSON-LD), head.js (tag builder)
  lib/                 submissions.js (form layer), validators.js, ph.jsx
  i18n/                EN/AR provider + locale files
  router/routes.jsx    Routes, lazy loading + preload on hover
  components/          layout, ui, forms, home, services, about, blog, brand
  pages/               One file per route
  styles/              tokens, base, layout, components, home, services, pages, polish
scripts/postbuild.mjs  Per-route HTML, sitemap.xml, robots.txt
public/                Icons, og-image.png, manifest, _headers
```

## Accessibility, performance, motion
- Skip link, focus management on route change, live announcer, visible focus rings, labelled forms, accessible tabs / accordions / mobile menu (focus trap, Escape).
- `prefers-reduced-motion` is respected (Framer Motion `MotionConfig` + CSS).
- Route-level code splitting, vendor chunks, font subsets (Arabic font only loads for Arabic), `content-visibility` on below-the-fold sections, compositor-driven animations.
