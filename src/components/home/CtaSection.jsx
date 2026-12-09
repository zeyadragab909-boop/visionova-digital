import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { useI18n } from '../../i18n'
import ContactValue from '../ui/ContactValue'

export default function CtaSection() {
  const { t } = useI18n()
  return (
    <section className="cta-section">
      <Container>
        <Reveal>
          <div className="cta">
            <div className="cta__grid" aria-hidden="true" />
            <h2>{t('home.cta.title')}</h2>
            <p className="lead">{t('home.cta.text')}</p>
            <div className="cta__actions">
              <Button to="/contact" variant="light" size="lg" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('home.cta.button')}</Button>
              <p className="small cta__mail">{t('home.cta.email')} <ContactValue field="email" /></p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
