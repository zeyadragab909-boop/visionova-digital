// Structured demo articles. Text lives in locales (blog.articles.<slug>); this file holds the non-text data.
// All articles are SAMPLE CONTENT for demonstration, not real published company news.
export const categories = ['digital', 'seo', 'branding', 'advertising', 'web', 'aiVideo']

export const articles = [
  { slug: 'integrated-marketing-beats-separate-campaigns', category: 'digital', date: '2026-11-18', cover: 'report', accent: '#00E6B8', accent2: '#7FFFD4', featured: true, service: 'social-media-management' },
  { slug: 'practical-seo-checklist-for-new-websites', category: 'seo', date: '2026-11-12', cover: 'serp', accent: '#81F8D1', accent2: '#8BFADE', service: 'seo' },
  { slug: 'what-makes-a-brand-identity-memorable', category: 'branding', date: '2026-11-05', cover: 'type', accent: '#79F9EA', accent2: '#8BFADE', service: 'graphic-design' },
  { slug: 'test-ad-creative-without-wasting-budget', category: 'advertising', date: '2026-10-29', cover: 'funnel', accent: '#00E6B8', accent2: '#ABFCF2', service: 'ads-management' },
  { slug: 'website-mistakes-that-cost-customers', category: 'web', date: '2026-10-22', cover: 'code', accent: '#00B894', accent2: '#00E6B8', service: 'web-development' },
  { slug: 'ai-video-for-brands-what-works', category: 'aiVideo', date: '2026-10-15', cover: 'story', accent: '#46EFDB', accent2: '#00B894', service: 'ai-video-production' },
  { slug: 'plan-a-month-of-social-content', category: 'digital', date: '2026-10-08', cover: 'calendar', accent: '#7FFFD4', accent2: '#79F9EA', service: 'social-media-management' },
]
export const getArticle = (slug) => articles.find((a) => a.slug === slug)

const strip = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '')

// Merge structure with the current language's copy
export function localize(article, t, lang) {
  const base = `blog.articles.${article.slug}`
  const body = t(`${base}.body`)
  const words = body.flatMap(([type, v]) => (Array.isArray(v) ? v : [v])).join(' ').split(/\s+/).filter(Boolean).length
  return {
    ...article,
    title: t(`${base}.title`),
    excerpt: t(`${base}.excerpt`),
    body,
    categoryLabel: t(`blog.categories.${article.category}`),
    minutes: Math.max(1, Math.ceil(words / (lang === 'ar' ? 130 : 150))),
    dateText: new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', { dateStyle: 'long' }).format(new Date(`${article.date}T00:00:00`)),
    searchText: strip([t(`${base}.title`), t(`${base}.excerpt`), t(`blog.categories.${article.category}`), body.flatMap(([, v]) => (Array.isArray(v) ? v : [v])).join(' ')].join(' ')),
  }
}
export const normalizeQuery = strip
