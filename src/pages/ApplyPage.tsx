import { useParams } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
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
  const { locale, localize, tx } = useLocale()
  const event = useEventDetails(eventId)
  useDocumentTitle(`${tx('apply')} | BKSP`)

  if (event.status === 'loading') return <PageSkeleton label={tx('loading')} />
  if (event.status === 'error' || !event.data) {
    return (
      <div className="container-page py-10">
        <ErrorState title={tx('errorTitle')} body={event.error?.message ?? tx('errorBody')} retryLabel={tx('retry')} onRetry={event.reload} />
      </div>
    )
  }

  return (
    <div className="container-page py-10">
      <Breadcrumb
        items={[
          { label: tx('home'), to: paths.home },
          { label: localize(event.data.title), to: paths.event(event.data.id) },
          { label: tx('apply') },
        ]}
      />
      <PageHeader
        icon={<IconBadge name="apply" />}
        title={locale === 'bn' ? 'ভর্তি আবেদন ফরম' : 'Admission application form'}
        lead={localize(event.data.title)}
      />
      <Stepper
        current={0}
        icons={['apply', 'pay', 'copy']}
        steps={[
          locale === 'bn' ? 'ফরম পূরণ' : 'Fill form',
          locale === 'bn' ? 'পেমেন্ট' : 'Payment',
          locale === 'bn' ? 'আবেদনপত্র' : 'Applicant copy',
        ]}
      />
      {!event.data.canApply ? (
        <Alert tone="warning">{locale === 'bn' ? 'আবেদন গ্রহণ বন্ধ।' : 'Applications are closed.'}</Alert>
      ) : (
        <ApplicationForm event={event.data} />
      )}
    </div>
  )
}
