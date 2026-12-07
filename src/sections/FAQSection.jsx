import { useState } from 'react'
import { MessageCircleQuestion } from 'lucide-react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import { AccordionItem } from '../components/Accordion'
import { faqs } from '../data/content'

export function FAQSection() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers about booking trucks and managing shipments with Gadi Dost."
          />
          <Reveal delay={0.1} className="mt-8 rounded-2xl border border-line bg-white p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-pale text-brand">
              <MessageCircleQuestion className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-bold text-ink">Ready to try it yourself?</p>
            <p className="mt-1 text-sm text-muted">The booking flow walks you through every step.</p>
            <Button link="booking" size="sm" arrow className="mt-5">
              Book a Truck
            </Button>
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              id={`faq-${i}`}
              question={faq.q}
              answer={faq.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
