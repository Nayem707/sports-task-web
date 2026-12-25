import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'

type Props = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  closeLabel: string
}

export function Dialog({ open, title, onClose, children, closeLabel }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (open) {
      previouslyFocused.current = document.activeElement as HTMLElement | null
      if (!node.open) node.showModal()
    } else if (node.open) {
      node.close()
      previouslyFocused.current?.focus()
    }
  }, [open])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const handleClose = () => onClose()
    node.addEventListener('close', handleClose)
    return () => node.removeEventListener('close', handleClose)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-auto max-h-[90svh] w-[min(32rem,calc(100vw-1.5rem))] overflow-auto rounded-2xl border border-line p-0 shadow-xl backdrop:bg-navy/50"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line p-4">
        <h2 id={titleId} className="min-w-0 text-lg font-bold text-navy">
          {title}
        </h2>
        <Button variant="ghost" onClick={onClose} aria-label={closeLabel}>
          {closeLabel}
        </Button>
      </div>
      <div className="p-4">{children}</div>
    </dialog>
  )
}
