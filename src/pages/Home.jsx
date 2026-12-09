import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import Intro from '../components/home/Intro'
import ServicesSection from '../components/home/ServicesSection'
import WhySection from '../components/home/WhySection'
import ProcessSection from '../components/home/ProcessSection'
import WorkSection from '../components/home/WorkSection'
import CtaSection from '../components/home/CtaSection'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle('pages.home.title')
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <ServicesSection />
      <WhySection />
      <ProcessSection />
      <WorkSection />
      <CtaSection />
    </>
  )
}
