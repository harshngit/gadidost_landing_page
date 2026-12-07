import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react'
import { Container } from '../components/Container'
import { termsSections } from '../data/terms'
import { siteConfig } from '../data/siteConfig'

export function TermsPage() {
  useEffect(() => {
    const previous = document.title
    document.title = 'Terms & Conditions | Gadi Dost'
    return () => { document.title = previous }
  }, [])

  return (
    <div className="bg-gradient-to-b from-mint via-white to-white pb-20 pt-10 sm:pb-28 sm:pt-14">
      <Container>
        <a href="/" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-muted transition-colors hover:text-brand">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Home
        </a>

        <div className="mb-10 mt-8 max-w-3xl sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            <FileText className="size-4" aria-hidden="true" /> Terms of use
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">Terms & Conditions</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">The ground rules for booking trucks, managing shipments, and using Gadi Dost.</p>
          <div className="mt-6 rounded-2xl border border-brand/15 bg-white/80 p-5 text-sm leading-relaxed text-muted">
            <p className="font-bold text-brand">Draft · not yet effective</p>
            <p className="mt-1">These terms are being prepared for Gadi Dost. The operating entity, effective date, and booking-specific policies are still to be confirmed.</p>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          <nav aria-label="Terms and conditions contents" className="rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-28">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-brand">On this page</p>
            <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {termsSections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#terms-${section.id}`} className="flex gap-2 rounded-lg px-2 py-2 text-sm leading-snug text-muted transition-colors hover:bg-mint hover:text-brand">
                    <span className="w-5 shrink-0 tabular-nums text-brand/70">{String(index + 1).padStart(2, '0')}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article aria-label="Gadi Dost draft terms and conditions" className="min-w-0 rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-9 lg:p-10">
            {termsSections.map((section, index) => (
              <section key={section.id} id={`terms-${section.id}`} aria-labelledby={`terms-heading-${section.id}`} className="border-b border-line py-8 first:pt-0 last:border-0 last:pb-0">
                <h2 id={`terms-heading-${section.id}`} className="text-xl font-bold tracking-tight text-ink sm:text-2xl"><span className="mr-2 text-brand">{index + 1}.</span> {section.title}</h2>
                <div className="mt-4 space-y-4 text-[15px] leading-7 text-muted">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.items && <ul className="list-disc space-y-2 pl-5 marker:text-brand">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                </div>
              </section>
            ))}
          </article>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-mint p-6 sm:flex-row sm:items-center lg:ml-[308px]">
          <div><h2 className="font-bold text-ink">Questions about these terms?</h2><p className="mt-1 text-sm leading-relaxed text-muted">Check the contact options available through Gadi Dost.</p></div>
          <a href={siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : '/contact'} className="inline-flex shrink-0 items-center gap-2 rounded-lg text-sm font-bold text-brand hover:text-brand-hover">Contact us <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </div>
      </Container>
    </div>
  )
}
