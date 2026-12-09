import { ConsultationSection, IntegratedIntro, ServiceRows, ServicesHero } from '../components/services/Overview'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Services() {
  useDocumentTitle('pages.services.title')
  return (
    <>
      <ServicesHero />
      <IntegratedIntro />
      <ServiceRows />
      <ConsultationSection />
    </>
  )
}
