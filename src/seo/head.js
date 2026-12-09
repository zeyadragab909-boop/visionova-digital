import { site } from '../config/site.js'
import { buildJsonLd } from './meta.js'

// Turns route metadata into a list of head tags. Used by the browser hook and by the build script.
export function buildHeadTags(meta, base, t, lang) {
  const url = `${base}${meta.path === '/' ? '/' : meta.path}`
  const image = `${base}/og-image.png`
  const ogLocale = lang === 'ar' ? 'ar_AR' : 'en_US'
  const metas = [
    ['name', 'description', meta.description],
    ['name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:type', meta.type], ['property', 'og:site_name', site.fullName], ['property', 'og:locale', ogLocale],
    ['property', 'og:title', meta.title], ['property', 'og:description', meta.description], ['property', 'og:url', url],
    ['property', 'og:image', image], ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'], ['property', 'og:image:alt', t('seo.ogAlt')],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', meta.title], ['name', 'twitter:description', meta.description], ['name', 'twitter:image', image], ['name', 'twitter:image:alt', t('seo.ogAlt')],
    ...(site.twitterHandle ? [['name', 'twitter:site', site.twitterHandle]] : []),
  ]
  return { title: meta.title, metas, canonical: url, jsonLd: JSON.stringify(buildJsonLd(meta, base, t, lang)) }
}
