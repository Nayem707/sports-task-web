import { useLocale } from '../app/providers/LocaleProvider'
import { paths } from '../app/router/paths'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { ButtonLink } from '../shared/ui/Button'
import { PageHeader } from '../shared/ui/PageHeader'

export default function NotFoundPage() {
  const { tx } = useLocale()
  useDocumentTitle(`${tx('notFoundTitle')} | BKSP`)
  return (
    <div className="container-page py-16">
      <PageHeader title={tx('notFoundTitle')} lead={tx('notFoundBody')} />
      <ButtonLink to={paths.home}>{tx('backHome')}</ButtonLink>
    </div>
  )
}
