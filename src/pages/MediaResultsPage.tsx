import { useState } from 'react'
import { useLocale } from '../app/providers/LocaleProvider'
import { useMediaList } from '../features/media/hooks/useMedia'
import { formatDate } from '../shared/lib/dates'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Card, EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { FormField, SelectInput } from '../shared/ui/FormField'
import { Icon, IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function MediaResultsPage() {
  const { locale, localize, tx } = useLocale()
  const [category, setCategory] = useState('all')
  const media = useMediaList(category)
  useDocumentTitle(`${tx('media')} | BKSP`)

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={<IconBadge name="copy" />}
        title={tx('media')}
        lead={locale === 'bn' ? 'ফলাফল ও নির্দেশিকা ডকুমেন্ট ডাউনলোড করুন।' : 'Download result and guideline documents.'}
      />
      <FormField id="media-category" label={tx('filter')}>
        <SelectInput id="media-category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">{tx('all')}</option>
          <option value="result">{tx('results')}</option>
          <option value="guideline">{locale === 'bn' ? 'নির্দেশিকা' : 'Guidelines'}</option>
        </SelectInput>
      </FormField>
      <div className="mt-6 space-y-3">
        {media.status === 'loading' ? <PageSkeleton label={tx('loading')} /> : null}
        {media.status === 'error' ? (
          <ErrorState title={tx('errorTitle')} body={tx('errorBody')} retryLabel={tx('retry')} onRetry={media.reload} />
        ) : null}
        {media.data?.items.length === 0 ? <EmptyState title={tx('emptyTitle')} body={tx('emptyBody')} /> : null}
        {media.data?.items.map((item) => (
          <Card key={item.id}>
            <div className="flex items-start gap-3">
              <IconBadge name={item.category === 'result' ? 'results' : 'copy'} />
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Icon name="events" className="h-4 w-4" />
                  {formatDate(item.publishedAt, locale)} · {item.fileType}
                </p>
                <h2 className="font-bold text-navy">{localize(item.title)}</h2>
                <a className="mt-2 inline-flex items-center gap-1 underline" href={item.fileUrl} download>
                  <Icon name="download" className="h-4 w-4" />
                  {tx('download')}
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
