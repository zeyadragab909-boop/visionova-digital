import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import GlowBackground from '../ui/GlowBackground'
import ParticleField from './ParticleField'
import HeroVisual from './HeroVisual'
import { useI18n } from '../../i18n'

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <GlowBackground />
      <ParticleField />
      <Container className="hero__inner">
        <motion.div className="hero__copy" initial={reduce ? 'show' : 'hidden'} animate="show" variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}>
          <motion.div variants={item}><Badge>{t('home.hero.badge')}</Badge></motion.div>
          <motion.h1 id="hero-title" className="text-gradient" variants={item}>{t('home.hero.title')}</motion.h1>
          <motion.p className="lead" variants={item}>{t('home.hero.text')}</motion.p>
          <motion.div className="hero__actions" variants={item}>
            <Button to="/contact" size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('home.hero.primary')}</Button>
            <Button href="#services" variant="outline" size="lg">{t('home.hero.secondary')}</Button>
          </motion.div>
        </motion.div>
        <div className="hero__visual"><HeroVisual /></div>
      </Container>
    </section>
  )
}
