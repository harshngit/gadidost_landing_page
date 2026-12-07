import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { CircleCheck, ClipboardList, Hash, MapPin, Pause, Play, RotateCcw, Route, Truck } from 'lucide-react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { MumbaiRouteMap, routeKm } from '../components/MumbaiMap'
import { trackingDemo } from '../data/demo'

const { stages } = trackingDemo
const IN_TRANSIT = 3
const DELIVERED = 4
const STAGE_MS = 1500
const TRANSIT_S = 5
const stageIcons = [ClipboardList, CircleCheck, Truck, Route, MapPin]
const ease = [0.22, 1, 0.36, 1]

export function ShipmentTrackingDemo() {
  const reduceMotion = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const progress = useMotionValue(0)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-25% 0px' })
  const [covered, setCovered] = useState(0)
  useMotionValueEvent(progress, 'change', (p) => setCovered(Math.round(p * routeKm * 10) / 10))

  // Start the journey the first time the map scrolls into view.
  useEffect(() => {
    if (inView && !reduceMotion) setPlaying(true)
  }, [inView, reduceMotion])

  // Drive the sequence while playing.
  useEffect(() => {
    if (!playing) return
    if (stage < IN_TRANSIT) {
      const t = setTimeout(() => setStage((s) => s + 1), STAGE_MS)
      return () => clearTimeout(t)
    }
    if (stage === IN_TRANSIT) {
      const remaining = 1 - progress.get()
      const controls = animate(progress, 1, {
        duration: reduceMotion ? 0 : Math.max(remaining * TRANSIT_S, 0.2),
        ease: remaining > 0.98 ? 'easeInOut' : 'easeOut',
        onComplete: () => setStage(DELIVERED),
      })
      return () => controls.stop()
    }
    setPlaying(false)
  }, [playing, stage, progress, reduceMotion])

  const goTo = (i) => {
    setPlaying(false)
    setStage(i)
    const target = i < IN_TRANSIT ? 0 : i === IN_TRANSIT ? 0.5 : 1
    animate(progress, target, { duration: reduceMotion ? 0 : 0.8, ease: 'easeInOut' })
  }

  const replay = () => {
    progress.set(0)
    setStage(0)
    setPlaying(true)
  }

  const togglePlay = () => {
    if (stage === DELIVERED) return replay()
    setPlaying((p) => !p)
  }

  const current = stages[stage]
  const CurrentIcon = stageIcons[stage]
  const delivered = stage === DELIVERED

  return (
    <section id="tracking" aria-labelledby="tracking-title" className="relative overflow-hidden bg-mint py-20 sm:py-28">
      <div
        className="bg-route-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading
          id="tracking-title"
          eyebrow="Shipment tracking"
          title="Your Shipment, Every Step of the Way."
          description="Booking updates, shipment status and a clear view of the route — follow a sample journey across Mumbai, from request to delivery."
        />

        <Reveal className="mt-14" y={40}>
          <div
            ref={sectionRef}
            className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-device lg:grid-cols-[minmax(0,1fr)_340px]"
          >
            {/* map */}
            <div className="relative p-3 sm:p-4 lg:pr-0">
              <div className="relative overflow-hidden rounded-2xl">
                <MumbaiRouteMap
                  routeMode={stage >= 1 ? 'active' : 'hidden'}
                  progress={progress}
                  showTravelled={stage >= IN_TRANSIT}
                  showTruck={stage >= 2}
                  moving={stage === IN_TRANSIT && playing}
                  delivered={delivered}
                  pickupLabel={trackingDemo.pickupLabel}
                  dropLabel={trackingDemo.dropLabel}
                >
                  <div className="absolute right-3 top-3 flex items-center gap-2.5 rounded-xl bg-white/95 px-3 py-2 shadow-card backdrop-blur">
                    <span className="grid size-7 place-items-center rounded-lg bg-pale text-brand">
                      <Hash className="size-3.5" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Booking ID</span>
                      <span className="block text-sm font-bold text-ink">{trackingDemo.bookingId}</span>
                    </span>
                  </div>
                  <AnimatePresence>
                    {stage === 0 && (
                      <motion.div
                        key="request"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white px-4 py-3 text-center shadow-device"
                      >
                        <ClipboardList className="mx-auto size-5 text-brand" />
                        <p className="mt-1 text-sm font-bold text-ink">Booking request created</p>
                      </motion.div>
                    )}
                    {delivered && (
                      <motion.div
                        key="done"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute right-3 top-[68px] inline-flex items-center gap-2 rounded-xl bg-brand px-3 py-2 text-sm font-bold text-white shadow-lift"
                      >
                        <CircleCheck className="size-4" /> Delivered
                      </motion.div>
                    )}
                  </AnimatePresence>
                </MumbaiRouteMap>
              </div>
            </div>

            {/* status panel */}
            <div className="flex flex-col gap-5 p-5 sm:p-6">
              <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-hover p-5 text-white" aria-live="polite">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-pale/80">Shipment status</p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="mt-2 flex items-center gap-2 text-2xl font-extrabold">
                      <CurrentIcon className="size-6" /> {current.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/80">{current.text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-line p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                    <span className="size-2 rounded-full bg-brand" /> Pickup
                  </p>
                  <p className="mt-1 font-semibold text-ink">{trackingDemo.pickupLabel}</p>
                </div>
                <div className="rounded-xl border border-line p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                    <span className="size-2 rounded-full bg-red-500" /> Destination
                  </p>
                  <p className="mt-1 font-semibold text-ink">{trackingDemo.dropLabel}</p>
                </div>
              </div>

              <div className="rounded-xl border border-line p-3">
                <div className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  <span className="flex items-center gap-1.5">
                    <Route className="size-3.5 text-brand" aria-hidden="true" /> Distance covered
                  </span>
                  <span className="tabular-nums normal-case tracking-normal text-ink">
                    {covered.toFixed(1)} / {routeKm.toFixed(1)} km
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-brand to-accent" style={{ scaleX: progress }} />
                </div>
              </div>

              <ol className="relative flex-1" aria-label="Shipment timeline">
                {stages.map((s, i) => {
                  const done = i < stage
                  const isCurrent = i === stage
                  return (
                    <li key={s.id} className="relative">
                      {i < stages.length - 1 && (
                        <span className="absolute left-[13px] top-8 h-[calc(100%-20px)] w-0.5 overflow-hidden rounded bg-line" aria-hidden="true">
                          <motion.span
                            className="block w-full bg-brand"
                            animate={{ height: done ? '100%' : '0%' }}
                            transition={{ duration: 0.4, ease }}
                          />
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={isCurrent ? 'step' : undefined}
                        className="group flex w-full items-center gap-3 rounded-xl py-1.5 pr-2 text-left hover:bg-surface"
                      >
                        <span
                          className={`relative grid size-7 shrink-0 place-items-center rounded-full border-2 text-[11px] font-bold transition-all duration-300 ${
                            isCurrent
                              ? 'border-brand bg-brand text-white ring-4 ring-pale'
                              : done
                                ? 'border-brand bg-pale text-brand'
                                : 'border-line bg-white text-muted group-hover:border-brand/40'
                          }`}
                        >
                          {done ? <CircleCheck className="size-3.5" /> : i + 1}
                        </span>
                        <span className={`text-sm font-semibold ${isCurrent ? 'text-brand' : done ? 'text-ink' : 'text-muted'}`}>
                          {s.label}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                  {playing ? 'Pause' : delivered ? 'Play again' : 'Play journey'}
                </button>
                <button
                  type="button"
                  onClick={replay}
                  aria-label="Replay journey"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-ink hover:border-brand/40 hover:text-brand"
                >
                  <RotateCcw className="size-4" /> Replay
                </button>
              </div>
              <p className="-mt-2 text-xs text-muted">Illustration only — not a real shipment or live location.</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
