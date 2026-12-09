import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Info, Search, SearchX, X } from 'lucide-react'
import Section from '../components/ui/Section'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import ArticleCard from '../components/blog/ArticleCard'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { articles, categories, localize, normalizeQuery } from '../data/blog'
import { useI18n } from '../i18n'

export default function Blog() {
  const { t, lang } = useI18n()
  useDocumentTitle('blog.title')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const cat = categories.includes(params.get('cat')) ? params.get('cat') : 'all'
  const update = (next) => {
    const p = new URLSearchParams(params)
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)))
    setParams(p, { replace: true })
  }

  const list = useMemo(() => articles.map((a) => localize(a, t, lang)), [t, lang])
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c, list.filter((a) => a.category === c).length])), [list])
  const needle = normalizeQuery(q.trim())
  const filtered = list.filter((a) => (cat === 'all' || a.category === cat) && (!needle || a.searchText.includes(needle)))
  const filtering = Boolean(needle) || cat !== 'all'
  const featured = !filtering ? list.find((a) => a.featured) : null
  const rest = featured ? filtered.filter((a) => a.slug !== featured.slug) : filtered

  return (
    <>
      <PageHero badge={t('blog.badge')} title={t('blog.heroTitle')} subtitle={t('blog.subtitle')}>
        <div className="bsearch" role="search">
          <Search size={20} aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => update({ q: e.target.value })} placeholder={t('blog.searchPlaceholder')} aria-label={t('blog.searchLabel')} />
          {q && <button type="button" onClick={() => update({ q: '' })} aria-label={t('blog.clear')}><X size={18} /></button>}
        </div>
      </PageHero>

      <Section className="blog">
        <p className="blog__note"><Info size={16} aria-hidden="true" />{t('blog.sampleNote')}</p>

        <div className="blog__cats" role="group" aria-label={t('blog.categoriesLabel')}>
          {['all', ...categories].map((c) => (
            <button key={c} type="button" className={`chip ${cat === c ? 'is-on' : ''}`} aria-pressed={cat === c} onClick={() => update({ cat: c })}>
              {c === 'all' ? t('blog.all') : t(`blog.categories.${c}`)}<span className="chip__n">{c === 'all' ? list.length : counts[c]}</span>
            </button>
          ))}
        </div>

        <p className="small muted blog__count" role="status" aria-live="polite">{filtered.length === 1 ? t('blog.resultsOne') : t('blog.results', { n: filtered.length })}</p>

        {featured && (
          <div className="blog__featured">
            <h2 className="blog__label">{t('blog.featured')}</h2>
            <ArticleCard article={featured} featured />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="blog__empty">
            <SearchX size={36} aria-hidden="true" />
            <h2>{t('blog.noResults.title')}</h2>
            <p className="muted">{t('blog.noResults.text')}</p>
            <Button variant="outline" onClick={() => update({ q: '', cat: 'all' })}>{t('blog.noResults.reset')}</Button>
          </div>
        ) : (
          <>
            {rest.length > 0 && <h2 className="blog__label">{t('blog.latest')}</h2>}
            <div className="blog__grid">
              <AnimatePresence mode="popLayout">
                {rest.map((a) => (
                  <motion.div key={a.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                    <ArticleCard article={a} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </Section>
    </>
  )
}
