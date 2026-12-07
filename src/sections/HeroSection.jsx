import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { GooglePlayIcon } from '../components/GooglePlayIcon'
import { heroBenefits } from '../data/content'
import { HeroProductVisual } from './HeroProductVisual'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
})

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-white via-white to-mint">
      {/* background pattern */}
      <div
        className="bg-route-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute -left-24 bottom-0 w-[720px] text-brand/10"
        viewBox="0 0 720 300"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 260 C 160 220, 220 120, 380 140 S 600 220, 720 90" stroke="currentColor" strokeWidth="2" />
        <path d="M0 290 C 180 250, 260 170, 400 190 S 620 260, 720 150" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
      </svg>

      <Container className="relative grid items-center gap-14 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pb-28 lg:pt-16">
        <div className="max-w-xl">
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand shadow-sm sm:text-xs"
          >
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Smarter truck transportation
          </motion.p>

          <motion.h1
            id="hero-title"
            {...rise(0.08)}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            Truck Booking,
            <br />
            <span className="text-brand">Made Simple.</span>
          </motion.h1>

          <motion.p {...rise(0.18)} className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            From local goods movement to larger transportation requirements, Gadi Dost helps you find suitable trucks,
            manage bookings, and track shipments through one convenient platform.
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button link="booking" size="lg" arrow className="w-full sm:w-auto">
              Book a Truck
            </Button>
            <Button link="downloadApp" variant="secondary" size="lg" className="w-full sm:w-auto">
              <GooglePlayIcon className="size-6" />
              Download Android App
            </Button>
          </motion.div>

          <motion.ul {...rise(0.38)} className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {heroBenefits.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-pale text-brand">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroProductVisual />
      </Container>
    </section>
  )
}
