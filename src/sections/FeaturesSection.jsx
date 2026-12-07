import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { FeatureCard } from '../components/FeatureCard'
import { whyFeatures } from '../data/content'

export function FeaturesSection() {
  return (
    <section id="services" aria-labelledby="why-title" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="why-title"
          eyebrow="Why Gadi Dost"
          title="Transportation Made More Convenient."
          description="Designed to simplify the way individuals and businesses arrange truck transportation."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {whyFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 0.08}>
              <FeatureCard {...feature} index={String(i + 1).padStart(2, '0')} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
