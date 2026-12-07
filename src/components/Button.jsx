import { ArrowRight } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { usePortalNotice } from './PortalNotice'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-brand text-white shadow-sm shadow-brand/20 hover:bg-brand-hover hover:shadow-md hover:shadow-brand/25',
  secondary: 'border border-line bg-white text-ink hover:border-brand/40 hover:bg-mint hover:text-brand',
  ghost: 'text-ink hover:bg-surface hover:text-brand',
  white: 'bg-white text-brand shadow-sm hover:bg-pale',
  outlineWhite: 'border border-white/30 text-white hover:border-white/60 hover:bg-white/10',
}

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

export function buttonClasses({ variant = 'primary', size = 'md', className = '' } = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

function Arrow() {
  return <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
}

/**
 * One button for every call to action on the page.
 * - `href="#section"` scrolls to a section
 * - `link="booking"` resolves a configurable URL from siteConfig.links; when it
 *   is not configured yet, a labelled "coming soon" notice opens instead.
 */
export function Button({ link, href, variant, size, className, arrow = false, children, onClick, ...rest }) {
  const notice = usePortalNotice()
  const cls = buttonClasses({ variant, size, className })
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  )

  const target = link ? siteConfig.links[link] : null
  const resolvedHref = href ?? target?.href

  if (resolvedHref) {
    return (
      <a href={resolvedHref} className={cls} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  }

  if (target) {
    return (
      <button
        type="button"
        className={cls}
        onClick={(e) => {
          onClick?.(e)
          notice.open(target.label)
        }}
        {...rest}
      >
        {content}
      </button>
    )
  }

  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {content}
    </button>
  )
}

// Text link with the same link-resolution rules as Button.
export function ActionLink({ link, href, className = '', children, onClick }) {
  const notice = usePortalNotice()
  const target = link ? siteConfig.links[link] : null
  const resolvedHref = href ?? target?.href
  if (resolvedHref) {
    return (
      <a href={resolvedHref} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      className={`${className} text-left`}
      onClick={(e) => {
        onClick?.(e)
        notice.open(target?.label ?? children)
      }}
    >
      {children}
    </button>
  )
}
