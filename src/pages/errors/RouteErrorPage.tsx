import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { ButtonLink } from '@/shared/ui/Button'
import { PageHeader } from '@/shared/ui/PageHeader'

export default function RouteErrorPage() {
  const error = useRouteError()
  const { t } = useLocale()
  const message = isRouteErrorResponse(error) ? error.statusText : t('feedback.errorBody')
  return (
    <div className="container-page py-16">
      <PageHeader title={t('feedback.errorTitle')} lead={message} />
      <ButtonLink to={paths.home}>{t('actions.backHome')}</ButtonLink>
    </div>
  )
}
