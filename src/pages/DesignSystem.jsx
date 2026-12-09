import { ArrowRight, Sparkles } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n'

const colors = [
  ['Background', '--bg', '#050706'], ['Secondary', '--bg-2', '#0B0F0E'], ['Primary Green', '--brand-accent', '#00E6B8'],
  ['Dark Teal', '--brand-deep', '#006B5A'], ['Teal Glow', '--brand', '#00B894'], ['Mint', '--brand-light', '#7FFFD4'],
  ['Dark Gray', '--bg-3', '#1A1A1A'], ['Slate Gray', '--gray-800', '#2E2E2E'], ['White', '--white', '#FFFFFF'], ['Secondary Text', '--text-2', '#A9B4B0'],
]
const scale = [['H1', 'h1'], ['H2', 'h2'], ['H3', 'h3'], ['H4', 'h4']] // specimens only: rendered as <p> so the page keeps a single real h1

export default function DesignSystem() {
  const { t } = useI18n()
  useDocumentTitle('pages.designSystem.title')
  const p = (k) => t(`pages.designSystem.${k}`)
  return (
    <>
      <PageHero title={p('title')} subtitle={p('subtitle')} />

      <Section>
        <SectionHeading title={p('colors')} />
        <div className="swatches">
          {colors.map(([name, token, hex]) => (
            <Reveal key={token}>
              <div className="swatch">
                <div className="swatch__color" style={{ background: `var(${token})`, borderBlockEnd: '1px solid var(--line)' }} />
                <div className="swatch__meta"><strong>{name}</strong><span className="muted" dir="ltr">{hex}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading title={p('typography')} />
        {scale.map(([label, cls]) => (
          <div className="type-row" key={label}>
            <span className="muted small">{label} · {p('displayFace')}</span>
            <p className={`ds-${cls}`} style={{ margin: 0 }}>Visionova Digital</p>
          </div>
        ))}
        <div className="type-row">
          <span className="muted small">{p('bodyFace')}</span>
          <p className="lead">{t('pages.home.subtitle')}</p>
        </div>
      </Section>

      <Section>
        <SectionHeading title={p('buttons')} />
        <div className="row-wrap">
          <Button size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('cta.startProject')}</Button>
          <Button variant="outline" size="lg">{t('cta.viewSystem')}</Button>
          <Button variant="ghost" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('cta.backHome')}</Button>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading title={p('cards')} />
        <Badge>{p('badge')}</Badge>
        <div className="grid grid--3" style={{ marginBlockStart: 'var(--space-6)' }}>
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 0.08}>
              <Card interactive icon={<Sparkles size={24} />} title={p('sampleCard')}>
                <p className="muted small">{p('sampleCardText')}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
