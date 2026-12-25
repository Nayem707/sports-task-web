import { useLocale } from '@/i18n/hooks/useLocale'
import type { EventDetails } from '@/shared/types/event.types'
import { formatDate, formatDateRange } from '@/shared/lib/formatDate'
import { formatBdt } from '@/shared/lib/money'
import { Card } from '@/shared/ui/Feedback'
import { Icon } from '@/shared/ui/Icon'

export function EventFactCards({ item }: { item: EventDetails }) {
  const { locale, t } = useLocale(['events', 'common'])

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <h2 className="flex items-center gap-2 font-bold text-navy">
          <Icon name="events" className="h-5 w-5 text-primary" />
          {t('details.schedule')}
        </h2>
        <p className="mt-2 flex items-center gap-2">
          <Icon name="events" className="h-4 w-4 text-muted" />
          {formatDateRange(item.startDate, item.endDate, locale)}
        </p>
        {item.enrollmentStart && item.enrollmentEnd ? (
          <p className="mt-2 flex items-center gap-2 text-sm text-muted">
            <Icon name="apply" className="h-4 w-4" />
            {t('details.enrollment')}: {formatDate(item.enrollmentStart, locale)} – {formatDate(item.enrollmentEnd, locale)}
          </p>
        ) : null}
      </Card>
      <Card>
        <h2 className="flex items-center gap-2 font-bold text-navy">
          <Icon name="pay" className="h-5 w-5 text-primary" />
          {t('details.fee')}
        </h2>
        <p className="mt-2 text-2xl font-bold">{formatBdt(item.feePerSport, locale)}</p>
      </Card>
      <Card>
        <h2 className="flex items-center gap-2 font-bold text-navy">
          <Icon name="copy" className="h-5 w-5 text-primary" />
          {t('details.circular')}
        </h2>
        {item.circularUrl ? (
          <a className="mt-2 inline-flex items-center gap-1 underline" href={item.circularUrl} download>
            <Icon name="download" className="h-4 w-4" />
            {t('actions.download', { ns: 'common' })}
          </a>
        ) : (
          <p className="mt-2 text-muted">{t('details.notAttached')}</p>
        )}
      </Card>
    </div>
  )
}
