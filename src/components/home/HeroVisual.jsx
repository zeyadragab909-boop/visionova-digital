import { useId } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { TrendingUp, Zap } from 'lucide-react'
import { LogoMark } from '../brand/Logo'
import { useI18n } from '../../i18n'

const EASE = [0.22, 1, 0.36, 1]

// One floating dashboard element: parallax (pointer) > entrance > idle float
function Floating({ sx, sy, depth, float = 8, delay = 0, className, children }) {
  const reduce = useReducedMotion()
  const x = useTransform(sx, [-0.5, 0.5], [-depth, depth])
  const y = useTransform(sy, [-0.5, 0.5], [-depth, depth])
  return (
    <motion.div className={className} style={{ x, y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 + delay, ease: EASE }}
      >
        <div className="idle" style={{ '--amp': `${float}px`, '--dur': `${5.5 + delay * 2}s` }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

function GrowthChart({ label, sample }) {
  const id = useId()
  const line = 'M0 50 C18 46 26 32 44 36 S76 20 94 24 S126 8 160 6'
  return (
    <div className="hv__widget hv__w-chart">
      <div className="hv__w-head">
        <span className="hv__w-label">{label}</span>
        <span className="hv__w-sample">{sample}</span>
      </div>
      <div className="hv__w-value"><TrendingUp size={16} aria-hidden="true" /><span dir="ltr">+128%</span></div>
      <svg viewBox="0 0 160 60" className="hv__spark" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#00E6B8" stopOpacity=".35" />
            <stop offset="1" stopColor="#00E6B8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={`${line} L160 60 L0 60 Z`} fill={`url(#${id}-f)`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }} />
        <motion.path d={line} fill="none" stroke="#7FFFD4" strokeWidth="2.2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1.4, ease: 'easeOut' }} />
      </svg>
    </div>
  )
}

function EngagementRing({ label }) {
  const C = 2 * Math.PI * 22
  return (
    <div className="hv__widget hv__w-ring">
      <svg viewBox="0 0 56 56" className="hv__ring" aria-hidden="true">
        <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(127, 255, 212,.18)" strokeWidth="5" />
        <motion.circle cx="28" cy="28" r="22" fill="none" stroke="#00E6B8" strokeWidth="5" strokeLinecap="round"
          strokeDasharray={C} transform="rotate(-90 28 28)"
          initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * 0.14 }} transition={{ delay: 1.4, duration: 1.4, ease: 'easeOut' }} />
      </svg>
      <div className="hv__ring-text"><strong dir="ltr">86%</strong><span>{label}</span></div>
    </div>
  )
}

function CampaignList({ title, rows }) {
  return (
    <div className="hv__widget hv__w-list">
      <span className="hv__w-label">{title}</span>
      {rows.map(([name, pct], i) => (
        <div className="hv__row" key={name}>
          <span>{name}</span>
          <span className="hv__bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: pct / 100 }} transition={{ delay: 1.5 + i * 0.15, duration: 1, ease: EASE }} /></span>
        </div>
      ))}
    </div>
  )
}

export default function HeroVisual() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const stageX = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const stageY = useTransform(sy, [-0.5, 0.5], [-6, 6])

  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <div className="hv" onPointerMove={onMove} onPointerLeave={onLeave} role="img" aria-label={t('home.hero.visualLabel')}>
      <div className="hv__scene" aria-hidden="true">
        <motion.div className="hv__iso" style={{ x: stageX, y: stageY }}>
          <div className="hv__tilt">
            {[0, 1, 2].map((i) => (
              <motion.div key={i} className={`hv__plane hv__plane--${i}`}
                initial={reduce ? false : { opacity: 0, z: 0 }} animate={{ opacity: 1, z: i * 44 }}
                transition={{ delay: 0.25 + i * 0.2, duration: 1, ease: EASE }}>
                {i === 2 && <LogoMark className="hv__plane-logo" />}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <Floating sx={sx} sy={sy} depth={16} float={9} className="hv__pos hv__pos--chart">
          <GrowthChart label={t('home.hero.growth')} sample={t('home.hero.sample')} />
        </Floating>
        <Floating sx={sx} sy={sy} depth={24} float={7} delay={0.3} className="hv__pos hv__pos--ring">
          <EngagementRing label={t('home.hero.engagement')} />
        </Floating>
        <Floating sx={sx} sy={sy} depth={12} float={10} delay={0.5} className="hv__pos hv__pos--list">
          <CampaignList title={t('home.hero.campaigns')} rows={[[t('home.hero.awareness'), 88], [t('home.hero.conversion'), 62], [t('home.hero.retargeting'), 74]]} />
        </Floating>
        <Floating sx={sx} sy={sy} depth={20} float={6} delay={0.7} className="hv__pos hv__pos--chip">
          <div className="hv__chip"><span className="hv__live" /><Zap size={14} />{t('home.hero.live')}</div>
        </Floating>
      </div>
    </div>
  )
}
