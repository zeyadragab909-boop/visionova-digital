import { ArrowRight } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { BrowserMockup, PhoneMockup, VideoMockup } from './Mockups'
import { useI18n } from '../../i18n'

const projects = [
  { key: 'web', Mockup: BrowserMockup, size: 'lead', tone: 'a' },
  { key: 'campaign', Mockup: PhoneMockup, size: 'side', tone: 'b' },
  { key: 'video', Mockup: VideoMockup, size: 'side', tone: 'c' },
]

export default function WorkSection({ headless = false, showAll = true }) {
  const { t } = useI18n()
  return (
    <Section className="work">
      {headless && <h2 className="visually-hidden">{t('home.work.title')}</h2>}
      {!headless && <SectionHeading badge={t('home.work.badge')} title={t('home.work.title')} text={t('home.work.text')} />}
      <div className="work__grid">
        {projects.map(({ key, Mockup, size, tone }, i) => (
          <Reveal key={key} delay={i * 0.1} className={`work__item work__item--${size}`}>
            <article className="work__article">
              <div className={`work__stage work__stage--${tone}`}><Mockup /></div>
              <div className="work__info">
                <span className="demo-tag">{t('home.work.demo')}</span>
                <h3>{t(`home.work.items.${key}.title`)}</h3>
                <span className="work__category">{t(`home.work.items.${key}.category`)}</span>
                <p className="muted small">{t(`home.work.items.${key}.text`)}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {showAll && <div className="work__all"><Button to="/work" variant="outline" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('home.work.all')}</Button></div>}
    </Section>
  )
}
