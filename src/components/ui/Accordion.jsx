import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

// Generic accessible accordion. items: [{ q, a }]
export default function Accordion({ items, idPrefix = 'acc', defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
            <h3><button type="button" className="faq__q" aria-expanded={isOpen} aria-controls={`${idPrefix}-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{f.q}</span>{isOpen ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
            </button></h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`${idPrefix}-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: 'hidden' }}>
                  <p className="faq__a muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
