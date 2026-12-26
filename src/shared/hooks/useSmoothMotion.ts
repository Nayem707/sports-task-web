import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { A11Y_EVENT } from '@/app/accessibility/types'
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion'

export function useSmoothMotion() {
  const prefersReduced = usePrefersReducedMotion()
  const motionReduced = useReducedMotion()
  const [stopped, setStopped] = useState(false)

  useEffect(() => {
    const sync = () => setStopped(document.documentElement.hasAttribute('data-a11y-stop-animations'))
    sync()
    window.addEventListener(A11Y_EVENT, sync)
    return () => window.removeEventListener(A11Y_EVENT, sync)
  }, [])

  return !prefersReduced && !motionReduced && !stopped
}
