import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { paths } from '../app/router/paths'
import { ButtonLink } from '../shared/ui/Button'
import { PageHeader } from '../shared/ui/PageHeader'

export default function RouteErrorPage() {
  const error = useRouteError()
  const { tx } = useLocale()
  const message = isRouteErrorResponse(error) ? error.statusText : tx('errorBody')
  return (
    <div className="container-page py-16">
      <PageHeader title={tx('errorTitle')} lead={message} />
      <ButtonLink to={paths.home}>{tx('backHome')}</ButtonLink>
    </div>
  )
}
