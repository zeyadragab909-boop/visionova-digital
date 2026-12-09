import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import WorkSection from '../components/home/WorkSection'
import ServiceScene from '../components/services/Scenes'
import { services } from '../data/services'
import { servicePages } from '../data/servicePages'
import { useI18n } from '../i18n'

export default function Work() {
  const { t } = useI18n()
  return (
    <>
      <PageHero badge={t('workPage.hero.badge')} title={t('workPage.hero.title')} subtitle={t('workPage.hero.text')}>
        <p className="blog__note"><Info size={16} aria-hidden="true" />{t('workPage.notice')}</p>
      </PageHero>

      <WorkSection headless showAll={false} />

      <Section tone="alt">
        <SectionHeading badge={t('workPage.concepts.badge')} title={t('workPage.concepts.title')} text={t('workPage.concepts.text')} />
        <ul className="wk-grid">
          {services.map((s, i) => {
            const cfg = servicePages[s.key]
            return (
              <li key={s.slug}>
                <Reveal delay={(i % 2) * 0.08}>
                  <Link to={`/services/${s.slug}`} className="wk-card" style={{ '--sv-accent': cfg.accent, '--sv-accent2': cfg.accent2 }}>
                    <div className="wk-card__visual"><ServiceScene serviceKey={s.key} still /></div>
                    <div className="wk-card__text">
                      <h3>{t(`services.items.${s.key}.title`)}</h3>
                      <p className="muted small">{t(`services.items.${s.key}.short`)}</p>
                      <span className="wk-card__go">{t('workPage.concepts.view')}<ArrowUpRight size={16} className="flip-rtl" aria-hidden="true" /></span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section narrow>
        <div className="wk-soon">
          <h2>{t('workPage.soon.title')}</h2>
          <p className="lead">{t('workPage.soon.text')}</p>
        </div>
      </Section>

      <section className="cta-section">
        <Container>
          <Reveal>
            <div className="cta">
              <div className="cta__grid" aria-hidden="true" />
              <h2>{t('workPage.cta.title')}</h2>
              <p className="lead">{t('workPage.cta.text')}</p>
              <div className="cta__actions"><Button to="/request-service" variant="light" size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('workPage.cta.button')}</Button></div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
