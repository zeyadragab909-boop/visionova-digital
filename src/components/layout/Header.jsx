import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import Container from '../ui/Container'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import { navRoutes, preloadForPath } from '../../router/routes'
import { useI18n } from '../../i18n'

const list = { show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }
const row = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } }

export default function Header() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  // Mobile menu: lock scroll, Escape closes, Tab stays inside, focus moves in and returns to the button.
  useEffect(() => {
    if (!open) return undefined
    document.body.style.overflow = 'hidden'
    const burger = burgerRef.current
    const focusables = () => [...menuRef.current.querySelectorAll('a[href], button:not([disabled])')]
    focusables()[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); return }
      if (e.key !== 'Tab') return
      const items = [burger, ...focusables()]
      const i = items.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus() }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); burger?.focus({ preventScroll: true }) }
  }, [open])

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <Container className="site-header__inner">
          <Logo />
          <nav className="nav" aria-label={t('nav.primary')}>
            {navRoutes.map(({ path, labelKey }) => (
              <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                onPointerEnter={() => preloadForPath(path)} onFocus={() => preloadForPath(path)}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    {t(labelKey)}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="site-header__actions">
            <LanguageSwitcher />
            <Button to="/request-service" size="sm" iconEnd={<ArrowRight size={16} className="flip-rtl" />}>{t('cta.startProject')}</Button>
            <button ref={burgerRef} type="button" className="burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t(open ? 'nav.close' : 'nav.menu')}>
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav ref={menuRef} id="mobile-menu" aria-label={t('nav.mobile')} className="drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <motion.div className="drawer__links" initial="hidden" animate="show" variants={list}>
              {navRoutes.map(({ path, labelKey }) => (
                <motion.div key={path} variants={row}>
                  <NavLink to={path} end={path === '/'} className={({ isActive }) => `drawer__link ${isActive ? 'is-active' : ''}`}>
                    {t(labelKey)}<ArrowRight size={20} className="flip-rtl" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={row} initial="hidden" animate="show" transition={{ delay: 0.35 }}>
              <Button to="/request-service" size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('cta.startProject')}</Button>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
