import { motion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { photos } from '../data/media'
import { siteConfig } from '../data/siteConfig'
import { usePageTransition } from '../components/PageTransition'

export function CTASection() {
  const { email, phone } = siteConfig.contact
  const { linkTo } = usePageTransition()

  return (
    <section id="contact" aria-labelledby="cta-title" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand">
          <svg
            className="pointer-events-none absolute inset-0 size-full text-white/10"
            viewBox="0 0 1200 500"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-20 470 C 240 420, 380 300, 600 320 S 900 440, 1220 240" stroke="currentColor" strokeWidth="1.5" />
            <motion.path
              d="M-20 420 C 200 360, 300 200, 520 230 S 860 380, 1220 120"
              stroke="#22c55e"
              strokeOpacity="0.55"
              strokeWidth="2.5"
              strokeDasharray="4 12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative grid items-center lg:grid-cols-[1.1fr_1fr]">
            <div className="px-6 py-14 sm:px-12 sm:py-16 lg:py-20 lg:pl-16">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-pale">Get started</p>
                <h2 id="cta-title" className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                  Your Next Truck Booking Starts Here.
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
                  Make your next goods transportation booking easier with Gadi Dost.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button link="booking" variant="white" size="lg" arrow className="w-full sm:w-auto">
                    Book a Truck Now
                  </Button>
                  <Button href="/contact" onClick={linkTo('/contact', 'Contact Us')} variant="outlineWhite" size="lg" className="w-full sm:w-auto">
                    Contact Us
                  </Button>
                </div>
                {(email || phone) && (
                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                    {email && (
                      <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-white">
                        <Mail className="size-4" aria-hidden="true" />
                        {email}
                      </a>
                    )}
                    {phone && (
                      <a href={`tel:${phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-white">
                        <Phone className="size-4" aria-hidden="true" />
                        {phone}
                      </a>
                    )}
                  </div>
                )}
              </Reveal>
            </div>

            <motion.div
              className="relative h-64 sm:h-80 lg:h-full lg:min-h-[480px]"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={photos.ctaTruck.src}
                alt={photos.ctaTruck.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-brand via-brand/20 to-transparent lg:bg-gradient-to-r lg:from-brand lg:via-brand/30" />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
