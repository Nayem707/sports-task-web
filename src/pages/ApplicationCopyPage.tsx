import { useParams } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { getApplication } from '../shared/api/applications'
import { useAsync } from '../shared/hooks/useAsync'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { formatBdt } from '../shared/lib/money'
import { Button, ButtonLink } from '../shared/ui/Button'
import { Alert, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { PageHeader } from '../shared/ui/PageHeader'
import { paths } from '../app/router/paths'

export default function ApplicationCopyPage() {
  const { applicationId = '' } = useParams()
  const { locale, tx } = useLocale()
  const application = useAsync(() => getApplication(applicationId), [applicationId])
  useDocumentTitle(`${tx('downloadCopy')} | BKSP`)

  if (application.status === 'loading') return <PageSkeleton label={tx('loading')} />
  if (application.status === 'error' || !application.data) {
    return (
      <div className="container-page py-10">
        <ErrorState title={tx('errorTitle')} body={application.error?.message ?? tx('errorBody')} retryLabel={tx('retry')} onRetry={application.reload} />
      </div>
    )
  }

  const record = application.data
  return (
    <div className="container-page py-10">
      <PageHeader
        title={locale === 'bn' ? 'আবেদনপত্রের কপি' : 'Applicant copy'}
        lead={record.id}
        actions={
          <Button onClick={() => window.print()} className="no-print">
            {tx('print')}
          </Button>
        }
      />
      {record.status !== 'paid' && record.feeAmount > 0 ? (
        <Alert tone="warning">
          {locale === 'bn' ? 'পেমেন্ট সম্পন্ন না হলে এই কপি পরীক্ষায় গ্রহণযোগ্য নাও হতে পারে।' : 'This copy may not be accepted at the trial until payment is complete.'}{' '}
          <ButtonLink to={paths.payment(record.id)} className="ml-2">
            {tx('pay')}
          </ButtonLink>
        </Alert>
      ) : (
        <Alert tone="success">{locale === 'bn' ? 'আবেদন প্রস্তুত। প্রিন্ট করে পরীক্ষার দিন সঙ্গে আনুন।' : 'Application is ready. Print this copy and bring it to the trial.'}</Alert>
      )}
      <article className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-xl font-bold text-navy">{record.applicant.nameEn}</h2>
        <p lang="bn">{record.applicant.nameBn}</p>
        <dl className="mt-4 grid gap-3 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">{locale === 'bn' ? 'জন্মনিবন্ধন' : 'Birth registration'}</dt>
            <dd>{record.applicant.birthRegistration}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{locale === 'bn' ? 'ফি' : 'Fee'}</dt>
            <dd>
              {formatBdt(record.feeAmount, locale)} · {record.status}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{locale === 'bn' ? 'খেলা' : 'Sports'}</dt>
            <dd>{record.applicant.sportIds.join(', ') || '—'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{locale === 'bn' ? 'কেন্দ্র' : 'Center'}</dt>
            <dd>{record.applicant.centerId}</dd>
          </div>
        </dl>
      </article>
    </div>
  )
}
