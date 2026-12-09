import { ArrowRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()
  useDocumentTitle('pages.notFound.title')
  return (
    <PageHero badge="404" title={t('pages.notFound.title')} subtitle={t('pages.notFound.subtitle')}>
      <Button to="/" iconEnd={<ArrowRight size={18} className="flip-rtl" />}>{t('cta.backHome')}</Button>
    </PageHero>
  )
}
