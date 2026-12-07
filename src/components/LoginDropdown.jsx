import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Truck, User } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { buttonClasses } from './Button'

const options = [
  { title: 'Client', subtitle: 'Book and track shipments', icon: User, href: siteConfig.links.booking.href },
  { title: 'Broker / Lorry Owner', subtitle: 'Manage trucks and bookings', icon: Truck, href: 'http://shipper.gadidost.com/' },
]

export function LoginDropdown() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return

    const closeOnOutsideClick = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open])

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (!open || event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        trigger.current?.focus()
      }}
      ref={root}
    >
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          className={buttonClasses({
            size: 'sm',
            className: 'w-full whitespace-nowrap !rounded-full !pl-5 !pr-1.5 shadow-[0_4px_18px_rgb(22_101_52/0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          })}
          onClick={() => setOpen((value) => !value)}
        >
          Login / Sign Up
          <span className="ml-1 grid size-8 place-items-center rounded-full bg-brand-hover" aria-hidden="true">
            <ChevronDown className={`size-4 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      <div
        id={panelId}
        inert={open ? undefined : ''}
        className={`grid transition-[grid-template-rows,opacity,transform] duration-200 motion-reduce:transition-none xl:absolute xl:right-0 xl:top-full xl:w-72 ${
          open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none -translate-y-1 grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mx-1 mb-3 mt-2 rounded-2xl border border-line bg-white p-1.5 shadow-[0_4px_12px_rgb(17_24_39/0.10)]">
            {options.map(({ title, subtitle, icon: Icon, href }) => (
              <li key={title}>
                <a
                  href={href}
                  onClick={() => {
                    trigger.current?.focus()
                    setOpen(false)
                  }}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-ink transition-colors hover:bg-mint focus-visible:bg-mint focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
                >
                  <Icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-xs text-muted">{subtitle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
