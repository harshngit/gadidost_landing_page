import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, X } from 'lucide-react'

const PortalNoticeContext = createContext({ open: () => {} })

export function usePortalNotice() {
  return useContext(PortalNoticeContext)
}

// Shown when a call to action points at a link that has not been configured
// in siteConfig yet, so no button on the page is ever a dead end.
export function PortalNoticeProvider({ children }) {
  const [label, setLabel] = useState(null)
  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)

  const open = useCallback((nextLabel) => {
    returnFocusRef.current = document.activeElement
    setLabel(nextLabel)
  }, [])

  const close = useCallback(() => {
    setLabel(null)
    returnFocusRef.current?.focus?.()
  }, [])

  useEffect(() => {
    if (!label) return
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [label, close])

  return (
    <PortalNoticeContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {label && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portal-notice-title"
              className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-device"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-ink"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
              <span className="grid size-12 place-items-center rounded-xl bg-pale text-brand">
                <Clock className="size-6" aria-hidden="true" />
              </span>
              <h2 id="portal-notice-title" className="mt-5 text-xl font-bold text-ink">
                {label} — link coming soon
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                The Gadi Dost portal link for this action hasn’t been published on this page yet. Please check back
                shortly.
              </p>
              <p className="mt-4 rounded-lg bg-surface px-3 py-2 font-mono text-xs text-muted">
                Placeholder · configure in src/data/siteConfig.js
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/#platform"
                  onClick={close}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  Explore the platform
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-line px-5 text-sm font-semibold text-ink hover:bg-surface"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PortalNoticeContext.Provider>
  )
}
