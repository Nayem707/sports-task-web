import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { ButtonLink } from '../shared/ui/Button'
import { PageHeader } from '../shared/ui/PageHeader'

export default function NotFoundPage() {
  const { t } = useLocale()
  useDocumentTitle(`${t('feedback.notFoundTitle')} | BKSP`)
  return (
    <div className="container-page py-16">
      <PageHeader title={t('feedback.notFoundTitle')} lead={t('feedback.notFoundBody')} />
      <ButtonLink to={paths.home}>{t('actions.backHome')}</ButtonLink>
    </div>
  )
}
