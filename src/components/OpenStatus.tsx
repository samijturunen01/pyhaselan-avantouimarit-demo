import { useEffect, useState } from 'react'
import { openStatus, type OpenStatus as Status } from '../data/hours'

/**
 * Live open status in Finnish time ("Auki nyt – sulkeutuu klo 22"). Computed only in the browser:
 * the prerendered HTML reserves the space but shows no status, so hydration stays consistent.
 * Re-evaluated on every full minute and when the tab becomes visible again.
 */
export function useOpenStatus(): Status | null {
  const [status, setStatus] = useState<Status | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      setStatus(openStatus(new Date()))
      const now = Date.now()
      timer = setTimeout(tick, 60_000 - (now % 60_000) + 50)
    }
    tick()
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        clearTimeout(timer)
        tick()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])
  return status
}

export function OpenStatus({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const status = useOpenStatus()
  const dot = status?.open ? 'bg-[#3fd17a]' : 'bg-[#e9a03b]'
  const text = tone === 'dark' ? 'text-white' : 'text-ink'
  return (
    <p className={`inline-flex min-h-7 items-center gap-2.5 font-display text-[1.08rem] font-bold tracking-[0.01em] ${text} ${className}`} data-open-status={status ? (status.open ? 'open' : 'closed') : 'pending'} aria-live="polite">
      {status ? (
        <>
          <span className={`inline-flex size-3 shrink-0 rounded-full ring-4 ring-current/15 ${dot}`} aria-hidden="true" />
          <span>{status.text}</span>
        </>
      ) : (
        <span className="sr-only">Aukiolotilanne päivittyy</span>
      )}
    </p>
  )
}
