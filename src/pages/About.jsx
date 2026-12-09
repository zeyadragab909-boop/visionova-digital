import { AboutCta, AboutHero, AboutIntro, AboutStory, Expertise, Future, Philosophy, Values, VisionMission } from '../components/about/AboutSections'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function About() {
  useDocumentTitle('about.title')
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutStory />
      <VisionMission />
      <Values />
      <Expertise />
      <Philosophy />
      <Future />
      <AboutCta />
    </>
  )
}
