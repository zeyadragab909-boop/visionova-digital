import { motion } from 'framer-motion'
import { ArrowRight, Cpu, Lightbulb, TrendingUp } from 'lucide-react'
import Section from '../ui/Section'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { useI18n } from '../../i18n'

const circles = [
  { cx: 210, cy: 128, key: 'creativity', color: '#00B894' },
  { cx: 142, cy: 246, key: 'technology', color: '#00E6B8' },
  { cx: 278, cy: 246, key: 'growth', color: '#7FFFD4' },
]
const labelPos = { creativity: [210, 70], technology: [96, 292], growth: [324, 292] }

function Venn() {
  const { t } = useI18n()
  return (
    <svg viewBox="0 0 420 380" className="venn" role="img" aria-label={t('home.intro.diagram')}>
      {circles.map((c, i) => (
        <motion.circle key={c.key} cx={c.cx} cy={c.cy} r="112" fill={c.color} fillOpacity=".16" stroke={c.color} strokeOpacity=".7" strokeWidth="1.2"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }} />
      ))}
      {circles.map((c) => (
        <text key={c.key} x={labelPos[c.key][0]} y={labelPos[c.key][1]} textAnchor="middle" className="venn__label">{t(`home.intro.${c.key}`)}</text>
      ))}
      <text x="210" y="206" textAnchor="middle" className="venn__brand" dir="ltr">VISIONOVA</text>
    </svg>
  )
}

export default function Intro() {
  const { t } = useI18n()
  const principles = [
    { icon: Lightbulb, key: 'creativity' },
    { icon: Cpu, key: 'technology' },
    { icon: TrendingUp, key: 'growth' },
  ]
  return (
    <Section id="about-intro" className="intro">
      <div className="intro__grid">
        <Reveal className="intro__copy">
          <Badge>{t('home.intro.badge')}</Badge>
          <h2>{t('home.intro.title')}</h2>
          <p className="lead">{t('home.intro.text')}</p>
          <ul className="intro__list">
            {principles.map(({ icon: Icon, key }) => (
              <li key={key}>
                <span className="intro__icon"><Icon size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{t(`home.intro.${key}`)}</h3>
                  <p className="muted small">{t(`home.intro.${key}Text`)}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button to="/about" variant="ghost" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('home.intro.link')}</Button>
        </Reveal>
        <div className="intro__visual"><Venn /></div>
      </div>
    </Section>
  )
}
