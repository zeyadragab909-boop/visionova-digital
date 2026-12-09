// Runs after `vite build`: writes per-route HTML with correct title / description / Open Graph / JSON-LD,
// plus sitemap.xml and robots.txt. The app itself is still a client-rendered SPA; this only makes the
// initial HTML (what crawlers and link previews read first) route-specific.
import fs from 'node:fs'
import path from 'node:path'
import en from '../src/i18n/locales/en.js'
import { allPaths, getRouteMeta } from '../src/seo/meta.js'
import { buildHeadTags } from '../src/seo/head.js'

const dist = path.resolve('dist')
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '')
const hasUrl = Boolean(siteUrl)
const BASE = siteUrl || 'https://YOUR-DOMAIN.com'
if (!hasUrl) console.warn('\n[postbuild] WARNING: SITE_URL is not set. Canonical / Open Graph URLs are omitted from the static HTML and sitemap.xml / robots.txt use the placeholder https://YOUR-DOMAIN.com.\n            Build with e.g.  SITE_URL=https://www.example.com npm run build\n')

const lookup = (o, p) => p.split('.').reduce((a, k) => (a && a[k] !== undefined ? a[k] : undefined), o)
const t = (key, vars) => {
  let v = lookup(en, key)
  if (v === undefined) return key
  if (typeof v === 'string' && vars) v = v.replace(/\{\{(\w+)\}\}/g, (_, n) => vars[n] ?? '')
  return v
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const URL_META = /^(og:url|og:image|twitter:image)/

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const assets = fs.existsSync(path.join(dist, 'assets')) ? fs.readdirSync(path.join(dist, 'assets')) : []
const preload = ['sora-latin-wght-normal', 'manrope-latin-wght-normal']
  .map((n) => assets.find((f) => f.startsWith(n) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

function render(routePath) {
  const meta = getRouteMeta(routePath, t)
  const tags = buildHeadTags(meta, BASE, t, 'en')
  const lines = [`<title>${esc(tags.title)}</title>`]
  for (const [attr, key, content] of tags.metas) {
    if (!hasUrl && URL_META.test(key)) continue
    lines.push(`<meta ${attr}="${key}" content="${esc(content)}" />`)
  }
  if (hasUrl) {
    lines.push(`<link rel="canonical" href="${tags.canonical}" />`)
    lines.push(`<script type="application/ld+json" id="ld-json">${tags.jsonLd.replace(/</g, '\\u003c')}</script>`)
  }
  const head = `${preload}\n    <!--seo:start-->\n    ${lines.join('\n    ')}\n    <!--seo:end-->`
  return { html: template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head), meta }
}

const indexable = []
for (const p of allPaths) {
  const { html, meta } = render(p)
  const file = p === '/' ? path.join(dist, 'index.html') : path.join(dist, p, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  if (!meta.noindex) indexable.push(p)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n${hasUrl ? '' : '<!-- SITE_URL was not set at build time: replace YOUR-DOMAIN.com with your real domain. -->\n'}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${BASE}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /design-system\n\nSitemap: ${BASE}/sitemap.xml\n`)

console.log(`[postbuild] wrote ${allPaths.length} route HTML files, sitemap.xml (${indexable.length} URLs) and robots.txt${hasUrl ? ` for ${siteUrl}` : ' (placeholder domain)'}`)
