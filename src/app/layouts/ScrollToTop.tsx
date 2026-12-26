import { useEffect, useState } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion'
import { Icon } from '@/shared/ui/Icon'

export function ScrollToTop() {
  const { t } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      className="no-print fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark"
      aria-label={t('actions.scrollTop')}
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
    >
      <Icon name="chevronUp" className="h-5 w-5" />
    </button>
  )
}
