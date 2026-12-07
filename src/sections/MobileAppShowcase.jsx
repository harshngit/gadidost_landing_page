import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, CircleCheck } from 'lucide-react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { PhoneMockup } from '../components/DeviceMockups'
import { handleTabKeys, panelProps, tabProps } from '../components/Tabs'
import { mobileScreens } from '../data/content'

const ease = [0.22, 1, 0.36, 1]
const count = mobileScreens.length

// Primary phone with the two neighbouring screens angled behind it.
function PhoneStage({ active, onSelect, size = 'lg' }) {
  const item = mobileScreens[active]
  const prev = (active - 1 + count) % count
  const next = (active + 1) % count
  const main = size === 'lg' ? 'w-[255px]' : 'w-[220px]'
  const side = size === 'lg' ? 'w-[180px]' : 'w-[150px]'

  return (
    <div className="relative flex h-full items-center justify-center [perspective:1400px]">
      <div className="pointer-events-none absolute size-[78%] rounded-full bg-pale/80 blur-3xl" aria-hidden="true" />
      {[
        { i: prev, cls: '-translate-x-[62%] [transform:rotateY(22deg)_rotateZ(-4deg)]', label: 'previous' },
        { i: next, cls: 'translate-x-[62%] [transform:rotateY(-22deg)_rotateZ(4deg)]', label: 'next' },
      ].map(({ i, cls, label }) => (
        <button
          key={label}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Show ${mobileScreens[i].tab} screen`}
          className={`absolute hidden opacity-45 transition-opacity duration-300 hover:opacity-80 sm:block ${side}`}
        >
          <div className={cls}>
            <PhoneMockup screen={mobileScreens[i].screen} />
          </div>
        </button>
      ))}
      <div className={`relative z-10 ${main}`}>
        <PhoneMockup screen={item.screen}>
          <AnimatePresence initial={false}>
            <motion.img
              key={item.id}
              src={item.screen.src}
              alt={item.screen.alt}
              width={item.screen.width}
              height={item.screen.height}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-top"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            />
          </AnimatePresence>
        </PhoneMockup>
      </div>
    </div>
  )
}

function Bullets({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((b) => (
        <li key={b} className="flex items-center gap-3 text-[15px] font-medium text-ink">
          <CircleCheck className="size-5 shrink-0 text-brand" aria-hidden="true" />
          {b}
        </li>
      ))}
    </ul>
  )
}

// One scroll block on desktop; becomes active when it crosses the viewport middle.
function FeatureBlock({ item, index, active, onActive }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <div ref={ref} className="flex min-h-[64vh] items-center">
      <button
        type="button"
        onClick={() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
        className={`w-full rounded-3xl p-8 text-left transition-all duration-500 ${active ? 'bg-white shadow-card' : 'opacity-35 hover:opacity-60'}`}
        aria-current={active ? 'true' : undefined}
      >
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
          {String(index + 1).padStart(2, '0')} · {item.tab}
        </span>
        <h3 className="mt-3 text-2xl font-bold text-ink">{item.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
        <Bullets items={item.bullets} />
      </button>
    </div>
  )
}

export function MobileAppShowcase() {
  const [active, setActive] = useState(0)
  const item = mobileScreens[active]
  const go = (delta) => setActive((active + delta + count) % count)

  return (
    <section id="platform" aria-labelledby="mobile-title" className="relative bg-gradient-to-b from-mint via-mint to-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="mobile-title"
          eyebrow="The Gadi Dost app"
          title="Your Truck Bookings, Right at Your Fingertips."
          description="From booking a truck to reviewing transportation details, access your Gadi Dost experience on the go."
        />

        {/* desktop: sticky phone, scrolling story */}
        <div className="mt-6 hidden grid-cols-2 gap-16 lg:grid">
          <div className="py-[8vh]">
            {mobileScreens.map((s, i) => (
              <FeatureBlock key={s.id} item={s} index={i} active={i === active} onActive={setActive} />
            ))}
          </div>
          <div className="relative">
            <div className="sticky top-[calc(50vh-310px)] h-[620px]">
              <PhoneStage active={active} onSelect={setActive} />
              <div className="absolute -right-2 top-1/2 flex -translate-y-1/2 flex-col gap-2" aria-hidden="true">
                {mobileScreens.map((s, i) => (
                  <span key={s.id} className={`w-1.5 rounded-full transition-all duration-300 ${i === active ? 'h-8 bg-brand' : 'h-1.5 bg-brand/25'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* mobile & tablet: tabs */}
        <div className="mt-10 lg:hidden">
          <div
            role="tablist"
            aria-label="Mobile app screens"
            onKeyDown={(e) => handleTabKeys(e, count, active, setActive)}
            className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:justify-center"
          >
            {mobileScreens.map((s, i) => {
              const selected = i === active
              return (
                <button
                  key={s.id}
                  type="button"
                  {...tabProps('mobile', i, selected)}
                  onClick={() => setActive(i)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                    selected ? 'border-brand bg-brand text-white' : 'border-line bg-white text-muted'
                  }`}
                >
                  {s.tab}
                </button>
              )
            })}
          </div>
          <Reveal className="relative mt-8 h-[520px]">
            <PhoneStage active={active} onSelect={setActive} size="sm" />
          </Reveal>
          <div className="mt-4 flex justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous screen" className="grid size-10 place-items-center rounded-full border border-line bg-white">
              <ChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next screen" className="grid size-10 place-items-center rounded-full bg-brand text-white">
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div {...panelProps('mobile', active)} className="mx-auto mt-8 max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                <Bullets items={item.bullets} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
