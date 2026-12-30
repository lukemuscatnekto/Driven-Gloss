import { useEffect, useRef } from 'react'
type ServiceModalProps = {
  bookingId: string
  title: string
  description: string
  isOpen: boolean
  onClose: () => void
  returnFocusRef?: React.RefObject<HTMLElement | null>
}

export function ServiceModal({
  bookingId,
  title,
  description,
  isOpen,
  onClose,
  returnFocusRef,
}: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const trigger = returnFocusRef?.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const close = closeButtonRef.current
        const book = close?.parentElement?.querySelector('a')
        if (close && book) {
          event.preventDefault()
          if (document.activeElement === close) book.focus()
          else close.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      trigger?.focus({ preventScroll: true })
    }
  }, [isOpen, onClose, returnFocusRef])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/92 p-4 backdrop-blur-sm print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto border border-white/10 bg-surface-secondary p-6 md:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 flex min-h-11 min-w-11 items-center justify-center text-sm font-medium tracking-wide text-white/70 uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-light"
        >
          ×
        </button>
        <p className="font-display text-sm font-semibold tracking-wider text-pink uppercase">
          Mobile service
        </p>
        <h3
          id="service-modal-title"
          className="mt-2 pr-8 text-lg font-semibold tracking-wide text-white uppercase"
        >
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/65">{description}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          We come to your home or workplace in Malta. Enter your town and vehicle for a quote.
        </p>
        <a
          href={`#book-${bookingId}`}
          onClick={onClose}
          className="btn-mobile-rounded mt-6 inline-flex min-h-11 w-full items-center justify-center bg-blue text-sm font-semibold tracking-[0.08em] text-charcoal uppercase transition-colors hover:bg-blue-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-light md:rounded-sm"
        >
          Get a Quote
        </a>
      </div>
    </div>
  )
}
