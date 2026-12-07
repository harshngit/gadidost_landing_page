import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Info } from 'lucide-react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import { handleTabKeys, panelProps, tabProps } from '../components/Tabs'
import { truckCategories } from '../data/content'

const ease = [0.22, 1, 0.36, 1]

export function TruckSelector() {
  const [active, setActive] = useState(0)
  const truck = truckCategories[active]
  const count = truckCategories.length

  return (
    <section id="truck-types" aria-labelledby="trucks-title" className="relative bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="trucks-title"
          eyebrow="Truck services"
          title="Find the Right Truck for Your Load"
          description="Explore truck options for different cargo sizes and transportation requirements."
        />

        <Reveal className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8">
          {/* category list */}
          <div
            role="tablist"
            aria-label="Truck categories"
            aria-orientation="vertical"
            onKeyDown={(e) => handleTabKeys(e, count, active, setActive)}
            className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-3 lg:overflow-visible lg:px-0"
          >
            {truckCategories.map((t, i) => {
              const selected = i === active
              return (
                <button
                  key={t.id}
                  type="button"
                  {...tabProps('truck', i, selected)}
                  onClick={() => setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-4 overflow-hidden rounded-2xl border p-2.5 pr-4 text-left transition-all duration-300 lg:pr-3 ${
                    selected
                      ? 'border-brand/40 bg-white shadow-lift'
                      : 'border-line bg-white/60 hover:border-brand/25 hover:bg-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="truck-active-bar"
                      className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-brand"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <img
                    src={t.image.src}
                    alt=""
                    loading="lazy"
                    className={`hidden h-14 w-20 shrink-0 rounded-xl object-cover transition-all duration-300 sm:block ${selected ? '' : 'grayscale-[40%]'}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className={`block whitespace-nowrap font-bold ${selected ? 'text-brand' : 'text-ink'}`}>{t.name}</span>
                    <span className="hidden truncate text-sm text-muted lg:block">{t.description}</span>
                  </span>
                  <ChevronRight
                    className={`hidden size-5 shrink-0 transition-all lg:block ${selected ? 'translate-x-0 text-brand' : '-translate-x-1 text-line group-hover:text-muted'}`}
                  />
                </button>
              )
            })}
          </div>

          {/* stage */}
          <div {...panelProps('truck', active)} className="relative overflow-hidden rounded-[1.75rem] bg-ink shadow-device">
            <div className="relative aspect-[4/5] sm:aspect-[16/10]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={truck.id}
                  src={truck.image.src}
                  alt={truck.image.alt}
                  className="absolute inset-0 size-full object-cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: 0.5 }, scale: { duration: 1.2, ease } }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tabular-nums text-white backdrop-blur">
                {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={truck.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease }}
                    className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                  >
                    <div className="max-w-md">
                      <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{truck.name}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/80">{truck.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {[...(truck.capacity ? [truck.capacity] : []), ...(truck.variants ?? []), ...truck.bestFor].map((item) => (
                          <li key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button link="booking" variant="white" arrow className="shrink-0">
                      Book {truck.name}
                    </Button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted">
          <Info className="size-3.5 shrink-0" aria-hidden="true" />
          Truck options and availability are shown in the Gadi Dost app when you search. Photos are representative.
        </p>
      </Container>
    </section>
  )
}
