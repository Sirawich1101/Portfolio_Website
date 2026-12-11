import { useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { getAssetDims } from '../data/assetDimensions'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Lightbox({ items, currentIndex, onClose, onNavigate, lang }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const previouslyFocusedRef = useRef(null)
  const isOpen = currentIndex !== null && Boolean(items[currentIndex])

  // Capture trigger focus on open, move focus inside dialog, and restore on close
  useEffect(() => {
    if (!isOpen) return
    previouslyFocusedRef.current = document.activeElement
    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prevOverflow
      if (previouslyFocusedRef.current && typeof previouslyFocusedRef.current.focus === 'function') {
        previouslyFocusedRef.current.focus()
      }
      previouslyFocusedRef.current = null
    }
  }, [isOpen])

  // Keyboard navigation + focus trap (capture phase + stopPropagation so underlying views ignore keys)
  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault()
        e.stopPropagation()
        onNavigate((currentIndex + 1) % items.length)
        return
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault()
        e.stopPropagation()
        onNavigate((currentIndex - 1 + items.length) % items.length)
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
          (el) => el.offsetParent !== null,
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault()
            last.focus()
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKey, true)
    return () => window.removeEventListener('keydown', handleKey, true)
  }, [isOpen, currentIndex, items.length, onClose, onNavigate])

  if (!isOpen) return null

  const current = items[currentIndex]
  const caption =
    typeof current.caption === 'object' ? current.caption[lang] || current.caption.en : current.caption
  const { width, height } = getAssetDims(current.src, 1200, 800)

  const goPrev = (e) => {
    e.stopPropagation()
    onNavigate((currentIndex - 1 + items.length) % items.length)
  }

  const goNext = (e) => {
    e.stopPropagation()
    onNavigate((currentIndex + 1) % items.length)
  }

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/96 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={caption || (lang === 'th' ? 'ภาพตัวอย่างขนาดเต็ม' : 'Image gallery preview')}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label={lang === 'th' ? 'ปิดภาพตัวอย่าง' : 'Close lightbox'}
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 bg-[#111110] text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 transition-colors duration-150 cursor-pointer"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Desktop side prev/next buttons */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label={lang === 'th' ? 'ภาพก่อนหน้า' : 'Previous image'}
            className="hidden md:flex absolute left-6 z-10 h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 bg-[#111110] text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 transition-colors duration-150 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={lang === 'th' ? 'ภาพถัดไป' : 'Next image'}
            className="hidden md:flex absolute right-6 z-10 h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 bg-[#111110] text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 transition-colors duration-150 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center gap-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={caption || (lang === 'th' ? 'ภาพตัวอย่าง' : 'Preview')}
          width={width}
          height={height}
          decoding="async"
          className="max-h-[70vh] md:max-h-[78vh] w-auto max-w-full rounded-[8px] object-contain bg-[#1E1E1C]"
        />

        <div className="flex flex-col items-center gap-2.5 text-center w-full max-w-2xl">
          {caption && <p className="text-sm font-medium text-white/95 leading-snug">{caption}</p>}

          {/* Mobile Prev / Counter / Next bar cleanly below image (zero overlap on photo) */}
          {items.length > 1 && (
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === 'th' ? 'ภาพก่อนหน้า' : 'Previous image'}
                className="flex md:hidden h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 bg-[#1b1b19] text-white active:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <span className="text-xs font-medium text-white/75 tabular-nums min-w-[48px]">
                {currentIndex + 1} / {items.length}
              </span>

              <button
                type="button"
                onClick={goNext}
                aria-label={lang === 'th' ? 'ภาพถัดไป' : 'Next image'}
                className="flex md:hidden h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 bg-[#1b1b19] text-white active:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
