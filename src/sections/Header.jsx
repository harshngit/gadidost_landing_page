import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { GooglePlayIcon } from '../components/GooglePlayIcon'
import { Button } from '../components/Button'
import { LoginDropdown } from '../components/LoginDropdown'
import { navItems, sectionToNav } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { usePageTransition } from '../components/PageTransition'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection()
  const { path } = usePageTransition()
  const activeNav = path === '/contact' ? 'contact' : path === '/' ? (sectionToNav[activeSection] ?? 'home') : null

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 1280 && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header
      className="sticky top-2 z-50 mx-auto mt-2 w-[calc(100%-1.5rem)] sm:top-3 sm:mt-3 sm:w-[calc(100%-3rem)] lg:w-5/6 lg:max-w-[1600px]"
    >
      <div className={`flex h-[60px] w-full items-center justify-between gap-3 rounded-full border border-line/80 py-1.5 pl-4 pr-2 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 sm:pl-5 lg:pl-6 ${scrolled ? 'bg-white/85 shadow-[0_8px_32px_rgb(17_24_39/0.10)]' : 'bg-white/70 shadow-[0_3px_16px_rgb(17_24_39/0.04)]'}`}>
        <a href="/#home" aria-label="Gadi Dost home" onClick={close}>
          <Logo compact />
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-2 xl:gap-4">
            {navItems.map((item) => {
              const active = activeNav === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={active ? 'true' : undefined}
                    className={`relative isolate inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                      active ? 'text-brand' : 'text-muted hover:bg-surface/80 hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 -z-10 rounded-full bg-pale/70"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Button link="downloadApp" variant="secondary" size="sm" className="!rounded-full whitespace-nowrap bg-white/60">
            <GooglePlayIcon className="size-5" />
            Download Android App
          </Button>
          <LoginDropdown />
        </div>

        <button
          type="button"
          className="grid size-9 place-items-center rounded-full border border-white/80 bg-white/50 text-ink xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-[calc(100%+12px)] max-h-[calc(100dvh-112px)] overflow-y-auto rounded-3xl border border-white/70 bg-white/85 shadow-[0_16px_48px_rgb(17_24_39/0.12)] ring-1 ring-brand/5 backdrop-blur-2xl backdrop-saturate-150 xl:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Container className="py-4">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={activeNav === item.id ? 'page' : undefined}
                        onClick={close}
                        className={`flex items-center justify-between rounded-full px-4 py-3 text-base font-semibold ${
                          activeNav === item.id ? 'bg-mint text-brand' : 'text-ink hover:bg-surface'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 grid gap-3 border-t border-line pt-4">
                <Button link="downloadApp" variant="secondary" size="sm" className="!rounded-full" onClick={close}>
                  <GooglePlayIcon className="size-5" />
                  Download Android App
                </Button>
                <LoginDropdown />
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
