import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { ActionLink } from '../components/Button'
import { footerColumns } from '../data/navigation'
import { siteConfig } from '../data/siteConfig'

const linkClass = 'text-sm text-slate-300 transition-colors hover:text-white'

export function Footer() {
  const { email, phone } = siteConfig.contact

  return (
    <footer className="bg-[#0b2a17] text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        <div className="max-w-xs">
          <a href="/#home" aria-label="Gadi Dost home">
            <Logo invert />
          </a>
          <p className="mt-5 text-sm leading-relaxed text-slate-300">{siteConfig.tagline}</p>
          {(email || phone) && (
            <div className="mt-5 space-y-1.5 text-sm">
              {email && (
                <a href={`mailto:${email}`} className={`block ${linkClass}`}>
                  {email}
                </a>
              )}
              {phone && (
                <a href={`tel:${phone.replace(/\s/g, '')}`} className={`block ${linkClass}`}>
                  {phone}
                </a>
              )}
            </div>
          )}
          {siteConfig.social.length > 0 && (
            <ul className="mt-5 flex gap-4">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-pale">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.items.map((item) => (
                <li key={item.label}>
                  <ActionLink link={item.link} href={item.href} className={linkClass}>
                    {item.label}
                  </ActionLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gadi Dost. All rights reserved.</p>
          <p>Online truck booking for goods transportation.</p>
        </Container>
      </div>
    </footer>
  )
}
