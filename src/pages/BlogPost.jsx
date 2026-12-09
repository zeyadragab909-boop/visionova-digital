import { Fragment, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock, Info } from 'lucide-react'
import Container from '../components/ui/Container'
import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import ArticleCover from '../components/blog/ArticleCover'
import ArticleCard from '../components/blog/ArticleCard'
import NotFound from './NotFound'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { articles, getArticle, localize } from '../data/blog'
import { getService } from '../data/services'
import { useI18n } from '../i18n'

// One reusable article template driven by structured data (data/blog.js + locales).
export default function BlogPost() {
  const { slug } = useParams()
  const { t, lang } = useI18n()
  const base = getArticle(slug)
  const article = useMemo(() => (base ? localize(base, t, lang) : null), [base, t, lang])
  useDocumentTitle(base ? `blog.articles.${base.slug}.title` : 'pages.notFound.title')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  if (!article) return <NotFound />

  const toc = article.body.map(([type, v], i) => (type === 'h2' ? { id: `s-${i}`, text: v } : null)).filter(Boolean)
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3).map((a) => localize(a, t, lang))
  const service = getService(article.service)

  return (
    <article className="post" style={{ '--sv-accent': article.accent, '--sv-accent2': article.accent2 }}>
      <motion.div className="post__progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className="post__head">
        <Container narrow>
          <Link to="/blog" className="post__back"><ArrowLeft size={16} className="flip-rtl" aria-hidden="true" />{t('blog.back')}</Link>
          <div className="acard__meta">
            <span className="acard__cat">{article.categoryLabel}</span>
            <span className="demo-tag">{t('blog.sample')}</span>
          </div>
          <h1>{article.title}</h1>
          <p className="lead">{article.excerpt}</p>
          <div className="post__meta small muted">
            <span>{t('blog.by')}</span>
            <time dateTime={article.date}>{article.dateText}</time>
            <span className="acard__time"><Clock size={14} aria-hidden="true" />{t('blog.minRead', { n: article.minutes })}</span>
          </div>
        </Container>
      </header>

      <Container className="post__cover"><ArticleCover article={article} className="cover--hero" /></Container>

      <Container className="post__layout">
        {toc.length > 0 && (
          <aside className="post__toc" aria-label={t('blog.toc')}>
            <h2>{t('blog.toc')}</h2>
            <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
            {service && <Link to={`/services/${service.slug}`} className="post__service"><service.icon size={18} aria-hidden="true" /><span><small className="muted">{t('blog.share')}</small>{t(`services.items.${service.key}.title`)}</span><ArrowRight size={16} className="flip-rtl" aria-hidden="true" /></Link>}
          </aside>
        )}
        <div className="post__body">
          <p className="post__note"><Info size={16} aria-hidden="true" />{t('blog.sampleNote')}</p>
          {article.body.map(([type, v], i) => (
            <Fragment key={i}>
              {type === 'p' && <p>{v}</p>}
              {type === 'h2' && <h2 id={`s-${i}`}>{v}</h2>}
              {type === 'ul' && <ul>{v.map((li) => <li key={li}>{li}</li>)}</ul>}
              {type === 'quote' && <blockquote>{v}</blockquote>}
            </Fragment>
          ))}
        </div>
      </Container>

      <section className="cta-section">
        <Container>
          <Reveal>
            <div className="cta cta--sv">
              <div className="cta__grid" aria-hidden="true" />
              <h2>{t('blog.cta.title')}</h2>
              <p className="lead">{t('blog.cta.text')}</p>
              <div className="sh__actions" style={{ justifyContent: 'center' }}>
                <Button to={service ? `/request-service?service=${service.slug}` : '/request-service'} variant="light" size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('blog.cta.button')}</Button>
                <Button to="/contact" variant="outline" size="lg">{t('blog.cta.secondary')}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section className="post__related">
        <div className="post__related-head"><h2>{t('blog.related')}</h2><Button to="/blog" variant="ghost" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('blog.back')}</Button></div>
        <div className="blog__grid">{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
      </Section>
    </article>
  )
}
