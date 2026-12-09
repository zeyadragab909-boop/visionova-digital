import { useParams } from 'react-router-dom'
import NotFound from './NotFound'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getService, services } from '../data/services'
import { servicePages } from '../data/servicePages'
import { useI18n } from '../i18n'
import {
  BenefitsSection, FaqSection, IncludesSection, ProblemsSection, ProcessSection, RelatedServices,
  ServiceCta, ServiceHero, ServiceIntro, ShowcaseSection,
} from '../components/services/Sections'

// One dedicated, data-driven page per service: unique hero scene, accent and section layouts.
export default function ServiceDetail() {
  const { slug } = useParams()
  const { t } = useI18n()
  const service = getService(slug)
  useDocumentTitle(service ? `services.items.${service.key}.title` : 'pages.notFound.title')
  if (!service) return <NotFound />
  const k = service.key
  const cfg = servicePages[k]
  const copy = t(`servicePages.${k}`)
  const index = services.indexOf(service)
  return (
    <div className="svc-page" style={{ '--sv-accent': cfg.accent, '--sv-accent2': cfg.accent2 }} data-service={k}>
      <ServiceHero k={k} cfg={cfg} service={service} copy={copy} />
      <ServiceIntro k={k} copy={copy} />
      <ProblemsSection cfg={cfg} copy={copy} />
      <IncludesSection cfg={cfg} copy={copy} />
      <ProcessSection cfg={cfg} copy={copy} />
      <BenefitsSection cfg={cfg} copy={copy} />
      <ShowcaseSection cfg={cfg} />
      <FaqSection copy={copy} />
      <ServiceCta service={service} k={k} />
      <RelatedServices index={index} />
    </div>
  )
}
