import { useParams } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { ApplicationForm } from '../features/admission/components/ApplicationForm'
import { useEventDetails } from '../features/events/hooks/useEvents'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Alert, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { IconBadge } from '../shared/ui/Icon'
import { Breadcrumb, PageHeader } from '../shared/ui/PageHeader'
import { Stepper } from '../shared/ui/Stepper'

export default function ApplyPage() {
  const { eventId = '' } = useParams()
  const { localize, t } = useLocale(['admission', 'common'])
  const event = useEventDetails(eventId)
  useDocumentTitle(`${t('nav.apply', { ns: 'common' })} | BKSP`)

  if (event.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (event.status === 'error' || !event.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={event.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={event.reload}
        />
      </div>
    )
  }

  return (
    <div className="container-page py-10">
      <Breadcrumb
        items={[
          { label: t('nav.home', { ns: 'common' }), to: paths.home },
          { label: localize(event.data.title), to: paths.event(event.data.id) },
          { label: t('nav.apply', { ns: 'common' }) },
        ]}
      />
      <PageHeader icon={<IconBadge name="apply" />} title={t('formTitle')} lead={localize(event.data.title)} />
      <Stepper
        current={0}
        icons={['apply', 'pay', 'copy']}
        steps={[t('steps.form'), t('steps.payment'), t('steps.copy')]}
      />
      {!event.data.canApply ? (
        <Alert tone="warning">{t('closed')}</Alert>
      ) : (
        <ApplicationForm event={event.data} />
      )}
    </div>
  )
}
