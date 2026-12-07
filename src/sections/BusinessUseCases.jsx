import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { useCases } from '../data/content'

// First two cards are wider on desktop to break up the grid rhythm.
const spans = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2']

export function BusinessUseCases() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="use-cases-title"
          eyebrow="Who can use Gadi Dost"
          title="Built for Everyday Business Transportation"
          description="Whether you're moving stock, fulfilling orders, or arranging goods transportation, Gadi Dost helps simplify the booking process."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {useCases.map(({ icon: Icon, title, text, image }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className={`${spans[i]} ${i === 4 ? 'sm:col-span-2' : ''}`}>
              <article className="group relative h-72 overflow-hidden rounded-2xl bg-ink sm:h-80">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent transition-colors duration-300 group-hover:from-brand-hover/95" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="grid size-10 place-items-center rounded-xl bg-white/15 text-white backdrop-blur">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/80">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted">Illustrative use cases. Photos are representative.</p>
      </Container>
    </section>
  )
}
