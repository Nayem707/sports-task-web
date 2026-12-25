import { useParams } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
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
  const { locale, t } = useLocale(['admission', 'common'])
  const application = useAsync(() => getApplication(applicationId), [applicationId])
  useDocumentTitle(`${t('nav.downloadCopy', { ns: 'common' })} | BKSP`)

  if (application.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (application.status === 'error' || !application.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={application.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={application.reload}
        />
      </div>
    )
  }

  const record = application.data
  return (
    <div className="container-page py-10">
      <PageHeader
        title={t('copy.title')}
        lead={record.id}
        actions={
          <Button onClick={() => window.print()} className="no-print">
            {t('actions.print', { ns: 'common' })}
          </Button>
        }
      />
      {record.status !== 'paid' && record.feeAmount > 0 ? (
        <Alert tone="warning">
          {t('copy.unpaid')}{' '}
          <ButtonLink to={paths.payment(record.id)} className="ml-2">
            {t('nav.pay', { ns: 'common' })}
          </ButtonLink>
        </Alert>
      ) : (
        <Alert tone="success">{t('copy.ready')}</Alert>
      )}
      <article className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-xl font-bold text-navy">{record.applicant.nameEn}</h2>
        <p lang="bn">{record.applicant.nameBn}</p>
        <dl className="mt-4 grid gap-3 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">{t('copy.birthRegistration')}</dt>
            <dd>{record.applicant.birthRegistration}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t('copy.fee')}</dt>
            <dd>
              {formatBdt(record.feeAmount, locale)} · {record.status}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t('copy.sports')}</dt>
            <dd>{record.applicant.sportIds.join(', ') || '—'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t('copy.center')}</dt>
            <dd>{record.applicant.centerId}</dd>
          </div>
        </dl>
      </article>
    </div>
  )
}
