import { motion, useReducedMotion } from 'framer-motion'
import Container from './Container'
import GlowBackground from './GlowBackground'
import Badge from './Badge'

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function PageHero({ badge, title, subtitle, children }) {
  const reduce = useReducedMotion()
  return (
    <header className="page-hero">
      <GlowBackground />
      <Container>
        <motion.div
          className="page-hero__inner"
          initial={reduce ? 'show' : 'hidden'}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {badge && <motion.div variants={item}><Badge>{badge}</Badge></motion.div>}
          <motion.h1 variants={item}>{title}</motion.h1>
          {subtitle && <motion.p className="lead" variants={item}>{subtitle}</motion.p>}
          {children && <motion.div variants={item}>{children}</motion.div>}
        </motion.div>
      </Container>
    </header>
  )
}
