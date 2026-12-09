import { AlertTriangle } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { renderPh } from '../lib/ph'
import { useI18n } from '../i18n'

export default function PrivacyPolicy() {
  const { t } = useI18n()
  useDocumentTitle('privacy.title')
  const sections = t('privacy.sections')
  return (
    <>
      <PageHero badge={t('privacy.badge')} title={t('privacy.title')} subtitle={t('privacy.subtitle')}>
        <p className="small muted">{renderPh(t('privacy.updated'))}</p>
      </PageHero>
      <Section className="legal">
        <div className="legal__grid">
          <nav className="legal__toc" aria-label={t('privacy.onThisPage')}>
            <h2>{t('privacy.onThisPage')}</h2>
            <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.t}</a></li>)}</ol>
          </nav>
          <div className="legal__body">
            <div className="draft-note" role="note"><AlertTriangle size={20} aria-hidden="true" /><div><strong>{t('privacy.draft.title')}</strong><p>{renderPh(t('privacy.draft.text'))}</p></div></div>
            {sections.map((s, i) => (
              <Reveal key={s.id}>
                <section id={s.id} className="legal__section">
                  <h2><span dir="ltr">{String(i + 1).padStart(2, '0')}</span>{s.t}</h2>
                  {s.b.map(([type, v], j) => type === 'ul'
                    ? <ul key={j}>{v.map((li, k) => <li key={k}>{renderPh(li)}</li>)}</ul>
                    : <p key={j}>{renderPh(v)}</p>)}
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
