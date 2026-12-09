import { site } from '../config/site.js'
import { articles } from '../data/blog.js'
import { serviceList } from '../data/serviceSlugs.js'

// Pure (no React / DOM) so the same logic runs in the browser and in the build script (scripts/postbuild.mjs).
const STATIC = { '/services': 'services', '/work': 'work', '/blog': 'blog', '/about': 'about', '/contact': 'contact', '/request-service': 'request', '/privacy-policy': 'privacy', '/design-system': 'designSystem' }
export const staticPaths = ['/', ...Object.keys(STATIC)]
export const allPaths = [...staticPaths, ...serviceList.map((s) => `/services/${s.slug}`), ...articles.map((a) => `/blog/${a.slug}`)]

const clip = (s, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)
export const normalizePath = (p) => (p.replace(/\/+$/, '') || '/')

export function getRouteMeta(rawPath, t) {
  const path = normalizePath(rawPath)
  const name = t('meta.siteName')
  let title, description, kind = 'WebPage', noindex = false, id = 'notFound', crumbs = []
  const service = path.startsWith('/services/') && serviceList.find((s) => `/services/${s.slug}` === path)
  const article = path.startsWith('/blog/') && articles.find((a) => `/blog/${a.slug}` === path)

  if (path === '/') { id = 'home'; title = `${name} | ${t('seo.home.title')}`; description = t('seo.home.description') }
  else if (STATIC[path]) {
    id = STATIC[path]; title = `${t(`seo.${id}.title`)} | ${name}`; description = t(`seo.${id}.description`)
    crumbs = [[t(`seo.${id}.title`), path]]
    if (id === 'about') kind = 'AboutPage'
    if (id === 'contact') kind = 'ContactPage'
    if (id === 'blog') { kind = 'Blog'; noindex = site.content.blogIsSample }
    if (id === 'privacy') noindex = site.content.privacyIsDraft
    if (id === 'designSystem') noindex = true
  } else if (service) {
    id = `service:${service.key}`; const sTitle = t(`services.items.${service.key}.title`)
    title = `${sTitle} | ${name}`; description = clip(`${t(`servicePages.${service.key}.tagline`)} ${t(`services.items.${service.key}.long`)}`)
    kind = 'Service'; crumbs = [[t('seo.services.title'), '/services'], [sTitle, path]]
  } else if (article) {
    id = `article:${article.slug}`; const aTitle = t(`blog.articles.${article.slug}.title`)
    title = `${aTitle} | ${name}`; description = clip(t(`blog.articles.${article.slug}.excerpt`))
    kind = 'Article'; noindex = site.content.blogIsSample; crumbs = [[t('seo.blog.title'), '/blog'], [aTitle, path]]
  } else { id = 'notFound'; title = `${t('seo.notFound.title')} | ${name}`; description = t('seo.notFound.description'); noindex = true }

  const faqs = service ? t(`servicePages.${service.key}.faqs`) : path === '/contact' ? t('contact.faq.items') : null
  return { id, path, title, description, kind, noindex, crumbs, faqs, service, article, pageName: crumbs.length ? crumbs[crumbs.length - 1][0] : name, type: article ? 'article' : 'website' }
}

export function buildJsonLd(meta, base, t, lang) {
  const org = `${base}/#organization`
  const sameAs = site.socials.filter((s) => s.href && !s.placeholder).map((s) => s.href)
  const organization = {
    '@type': 'Organization', '@id': org, name: site.fullName, url: base, logo: `${base}/logo-512.png`, description: t('seo.home.description'),
    ...(sameAs.length ? { sameAs } : {}), ...(site.email ? { email: site.email } : {}), ...(site.phone ? { telephone: site.phone } : {}),
  }
  const website = { '@type': 'WebSite', '@id': `${base}/#website`, url: base, name: site.fullName, inLanguage: ['en', 'ar'], publisher: { '@id': org } }
  const url = `${base}${meta.path === '/' ? '/' : meta.path}`
  const graph = [organization, website]
  const page = { '@type': meta.kind === 'Service' || meta.kind === 'Article' || meta.kind === 'Blog' ? 'WebPage' : meta.kind, '@id': `${url}#webpage`, url, name: meta.title, description: meta.description, inLanguage: lang, isPartOf: { '@id': `${base}/#website` } }
  if (meta.id !== 'notFound') graph.push(page)
  if (meta.crumbs.length) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [[t('nav.home'), '/'], ...meta.crumbs].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${base}${p === '/' ? '/' : p}` })) })
  }
  if (meta.service) graph.push({ '@type': 'Service', name: t(`services.items.${meta.service.key}.title`), description: t(`services.items.${meta.service.key}.long`), url, provider: { '@id': org } })
  if (meta.faqs) graph.push({ '@type': 'FAQPage', mainEntity: meta.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  if (meta.kind === 'Blog' && !site.content.blogIsSample) graph.push({ '@type': 'Blog', '@id': `${url}#blog`, name: t('blog.title'), url, publisher: { '@id': org } })
  // BlogPosting is only emitted for real articles; the bundled demo articles are not described as published content.
  if (meta.article && !site.content.blogIsSample) {
    graph.push({ '@type': 'BlogPosting', headline: t(`blog.articles.${meta.article.slug}.title`), description: meta.description, datePublished: meta.article.date, inLanguage: lang, mainEntityOfPage: url, author: { '@id': org }, publisher: { '@id': org } })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
