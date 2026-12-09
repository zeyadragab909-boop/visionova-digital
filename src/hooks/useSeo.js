import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { getRouteMeta } from '../seo/meta'
import { buildHeadTags } from '../seo/head'
import { site } from '../config/site'

function upsert(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el) { el = create(); document.head.appendChild(el) }
  return el
}

// Central SEO manager: updates <title>, meta description, robots, canonical, Open Graph, Twitter and JSON-LD on every route / language change.
export default function useSeo() {
  const { pathname } = useLocation()
  const { t, lang } = useI18n()
  useEffect(() => {
    const base = (site.url || window.location.origin).replace(/\/$/, '')
    const tags = buildHeadTags(getRouteMeta(pathname, t), base, t, lang)
    document.title = tags.title
    tags.metas.forEach(([attr, key, content]) => {
      const el = upsert(`meta[${attr}="${key}"]`, () => { const m = document.createElement('meta'); m.setAttribute(attr, key); return m })
      el.setAttribute('content', content)
    })
    upsert('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l }).setAttribute('href', tags.canonical)
    upsert('script#ld-json', () => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-json'; return s }).textContent = tags.jsonLd
  }, [pathname, t, lang])
}
