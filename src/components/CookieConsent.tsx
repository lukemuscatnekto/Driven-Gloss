import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { CONSENT_STORAGE_KEY, syncAnalytics, readConsent, type Choice } from '../constants/analytics'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener('dg-consent', onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener('dg-consent', onChange)
  }
}

export function PreferencesButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event('dg-preferences'))}>
      Cookie preferences
    </button>
  )
}

export function CookieConsent() {
  const saved = useSyncExternalStore(subscribe, readConsent, () => undefined)
  const [dismissed, dismiss] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (saved !== undefined) syncAnalytics(saved)
  }, [saved])
  useEffect(() => {
    const open = () => {
      dialog.current?.querySelector('form')?.reset()
      dialog.current?.showModal()
    }
    window.addEventListener('dg-preferences', open)
    return () => window.removeEventListener('dg-preferences', open)
  }, [])

  function choose(value: Choice) {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value)
      window.dispatchEvent(new Event('dg-consent'))
    } catch {
      syncAnalytics(null)
    }
    dismiss(true)
    dialog.current?.close()
  }
  const shortcuts = (
    <>
      <button type="button" onClick={() => choose('none')}>
        Decline all
      </button>
      <button type="button" onClick={() => choose('both')}>
        Accept all
      </button>
    </>
  )

  return (
    <>
      {saved === null && !dismissed && (
        <aside className="consent" aria-label="Cookie consent">
          <p>
            Allow optional cookies for Google Analytics and Meta advertising?{' '}
            <a href="/policies/#cookies">Cookie policy</a>
          </p>
          <div>
            <button type="button" onClick={() => dialog.current?.showModal()}>
              Manage
            </button>
            {shortcuts}
          </div>
        </aside>
      )}
      <dialog ref={dialog} className="choices" aria-label="Cookie preferences">
        <form
          key={saved ?? 'first'}
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            choose(
              data.has('ga')
                ? data.has('meta')
                  ? 'both'
                  : 'analytics'
                : data.has('meta')
                  ? 'advertising'
                  : 'none',
            )
          }}
        >
          <div className="row-head">
            <strong>Cookie preferences</strong>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close ×
            </button>
          </div>
          <p>We save your choice in this browser. You can change it at any time using the footer.</p>
          <label>
            <input type="checkbox" name="ga" defaultChecked={saved === 'analytics' || saved === 'both'} />{' '}
            Google Analytics for site usage
          </label>
          <label>
            <input type="checkbox" name="meta" defaultChecked={saved === 'advertising' || saved === 'both'} />{' '}
            Meta Pixel for advertising
          </label>
          <div>
            {shortcuts}
            <button type="submit">Save choices</button>
          </div>
        </form>
      </dialog>
    </>
  )
}
