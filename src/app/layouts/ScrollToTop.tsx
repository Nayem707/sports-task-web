import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion'
import { useSmoothMotion } from '@/shared/hooks/useSmoothMotion'
import { Icon } from '@/shared/ui/Icon'

export function ScrollToTop() {
  const { t } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const smooth = useSmoothMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          className="no-print fixed right-3 bottom-[4.75rem] z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark sm:right-5 sm:bottom-20"
          aria-label={t('actions.scrollTop')}
          initial={smooth ? { opacity: 0, scale: 0.86 } : false}
          animate={{ opacity: 1, scale: 1 }}
          exit={smooth ? { opacity: 0, scale: 0.86 } : undefined}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
        >
          <Icon name="chevronUp" className="h-5 w-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}
