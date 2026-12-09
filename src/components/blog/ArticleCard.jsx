import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import ArticleCover from './ArticleCover'
import { useI18n } from '../../i18n'

export default function ArticleCard({ article, featured = false }) {
  const { t } = useI18n()
  return (
    <article className={`acard ${featured ? 'acard--featured' : ''}`}>
      <Link to={`/blog/${article.slug}`} className="acard__link" aria-label={article.title}>
        <ArticleCover article={article} className="acard__cover" />
        <div className="acard__body">
          <div className="acard__meta">
            <span className="acard__cat">{article.categoryLabel}</span>
            <span className="demo-tag">{t('blog.sample')}</span>
          </div>
          <h3>{article.title}</h3>
          <p className="muted">{article.excerpt}</p>
          <div className="acard__foot">
            <span className="small muted"><time dateTime={article.date}>{article.dateText}</time></span>
            <span className="small muted acard__time"><Clock size={14} aria-hidden="true" />{t('blog.minRead', { n: article.minutes })}</span>
            <span className="acard__go" aria-hidden="true"><ArrowUpRight size={18} className="flip-rtl" /></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
