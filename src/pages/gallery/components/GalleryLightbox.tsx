import { useEffect, useId, useRef, useState } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import type { GalleryItem } from '../constants/galleryCatalog'

const controlClass =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-3 text-sm font-semibold text-white hover:bg-white/10'

type Props = {
  items: GalleryItem[]
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function GalleryLightbox({ items, index, onClose, onIndexChange }: Props) {
  const { localize, t } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [zoomState, setZoomState] = useState({ id: '', zoom: 1 })
  const open = index !== null
  const item = index === null ? null : items[index]
  const zoom = item && zoomState.id === item.id ? zoomState.zoom : 1

  function setZoom(next: (value: number) => number) {
    if (!item) return
    setZoomState({ id: item.id, zoom: next(zoom) })
  }

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (open) {
      if (!node.open) node.showModal()
    } else if (node.open) {
      node.close()
    }
  }, [open])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const handleClose = () => onClose()
    node.addEventListener('close', handleClose)
    return () => node.removeEventListener('close', handleClose)
  }, [onClose])

  useEffect(() => {
    if (!open || index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % items.length)
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + items.length) % items.length)
      if (!item) return
      if (event.key === '+' || event.key === '=') setZoomState({ id: item.id, zoom: Math.min(2.5, zoom + 0.25) })
      if (event.key === '-') setZoomState({ id: item.id, zoom: Math.max(1, zoom - 0.25) })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, item, items.length, onIndexChange, open, zoom])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-0 h-svh max-h-none w-screen max-w-none border-0 bg-navy/95 p-0 text-white backdrop:bg-navy/80"
    >
      {item ? (
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <h2 id={titleId} className="min-w-0 flex-1 truncate text-base font-bold sm:text-lg">
              {localize(item.caption)}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={controlClass} onClick={() => setZoom((value) => Math.max(1, value - 0.25))}>
                {t('pages.galleryZoomOut')}
              </button>
              <button type="button" className={controlClass} onClick={() => setZoom((value) => Math.min(2.5, value + 0.25))}>
                {t('pages.galleryZoomIn')}
              </button>
              <button type="button" className={controlClass} onClick={onClose}>
                {t('nav.close')}
              </button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-4 pb-4">
            <button
              type="button"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/60 text-2xl"
              onClick={() => onIndexChange((index! - 1 + items.length) % items.length)}
            >
              <span aria-hidden="true">‹</span>
              <span className="sr-only">{t('pages.galleryPrev')}</span>
            </button>
            <img
              src={item.src}
              alt={localize(item.caption)}
              className="max-h-full max-w-full object-contain transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/60 text-2xl"
              onClick={() => onIndexChange((index! + 1) % items.length)}
            >
              <span aria-hidden="true">›</span>
              <span className="sr-only">{t('pages.galleryNext')}</span>
            </button>
          </div>
          <p className="px-4 pb-4 text-center text-sm text-white/75">{localize(item.eventTitle)}</p>
        </div>
      ) : null}
    </dialog>
  )
}
