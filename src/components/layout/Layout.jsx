import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import useSeo from '../../hooks/useSeo'
import { useI18n } from '../../i18n'

// Keeps the outgoing page rendered while it fades out (otherwise the outlet swaps instantly).
function Frozen({ children }) {
  const [kept] = useState(children)
  return kept
}

export default function Layout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const mainRef = useRef(null)
  const first = useRef(true)
  const [announcement, setAnnouncement] = useState('')
  useSeo()

  // After a client-side navigation: move focus to the content and announce the new page to screen readers.
  useEffect(() => {
    if (first.current) { first.current = false; return undefined }
    const id = setTimeout(() => { setAnnouncement(document.title); mainRef.current?.focus({ preventScroll: true }) }, 450)
    return () => clearTimeout(id)
  }, [pathname])

  const fade = reduce ? 0 : 0.18
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); mainRef.current?.scrollIntoView() }}>{t('nav.skip')}</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="app-main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div key={pathname} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, transition: { duration: fade } }}>
            <Frozen>
              <Suspense fallback={<div className="page-loader" role="status" aria-label={t('loading')}><div className="page-loader__ring" /></div>}>{outlet}</Suspense>
            </Frozen>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollToTop />
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">{announcement}</div>
    </div>
  )
}
