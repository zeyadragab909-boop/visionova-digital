import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from 'lucide-react'
import Container from '../ui/Container'
import Logo from '../brand/Logo'
import { navRoutes } from '../../router/routes'
import { services } from '../../data/services'
import { useI18n } from '../../i18n'
import ContactValue from '../ui/ContactValue'
import { site } from '../../config/site'

const socialIcons = { instagram: Instagram, facebook: Facebook, linkedin: Linkedin, youtube: Youtube }

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="muted small">{t('footer.tagline')}</p>
            {site.socials.length > 0 && (
              <div className="footer__social" aria-label={t('footer.follow')}>
                {site.socials.map(({ id, label, href }) => {
                  const Icon = socialIcons[id]
                  return Icon && href ? (
                    <a key={id} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={18} aria-hidden="true" /></a>
                  ) : null
                })}
              </div>
            )}
          </div>
          <div>
            <h2 className="footer__title">{t('footer.explore')}</h2>
            <ul className="footer__list">
              {navRoutes.map(({ path, labelKey }) => <li key={path}><Link to={path}>{t(labelKey)}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="footer__title">{t('footer.services')}</h2>
            <ul className="footer__list">
              {services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{t(`services.items.${s.key}.title`)}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="footer__title">{t('footer.getInTouch')}</h2>
            <ul className="footer__list">
              <li className="footer__contact"><Mail size={15} aria-hidden="true" /><ContactValue field="email" /></li>
              <li className="footer__contact"><Phone size={15} aria-hidden="true" /><ContactValue field="phone" /></li>
              <li className="muted small">{t('footer.languages')}</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
          <span className="footer__legal"><Link to="/privacy-policy">{t('footer.privacy')}</Link></span>
        </div>
      </Container>
    </footer>
  )
}
