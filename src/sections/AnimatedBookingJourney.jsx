import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, MapPin, MessageSquareText, Plus, Truck, X } from 'lucide-react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { InteractiveRouteMap } from '../components/InteractiveRouteMap'
import { handleTabKeys, panelProps, tabProps } from '../components/Tabs'
import { journeyOptions, journeySteps, routes } from '../data/demo'

const ease = [0.22, 1, 0.36, 1]
const kmToMap = (km) => km * 12

function Segmented({ label, options, value, onChange }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-surface p-1" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const active = opt === value
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                active ? 'bg-white text-brand shadow-sm ring-1 ring-brand/20' : 'text-muted hover:text-ink'
              }`}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function LocationRow({ color, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
      <span className={`size-2.5 shrink-0 rounded-full ring-4 ${color}`} />
      <span className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{label}</span>
        <span className="block truncate text-sm font-semibold text-ink">{value}</span>
      </span>
    </div>
  )
}

function StepPanel({ step, state, set }) {
  switch (step) {
    case 'location':
      return (
        <div className="space-y-2.5">
          <LocationRow color="bg-brand ring-pale" label="Pickup" value={journeyOptions.pickupLabel} />
          {state.extraStop && (
            <LocationRow color="bg-amber-500 ring-amber-100" label="Loading point 2" value="Industrial Area" />
          )}
          <LocationRow color="bg-red-500 ring-red-100" label="Drop" value={journeyOptions.dropLabel} />
          <button
            type="button"
            onClick={() => set({ extraStop: !state.extraStop })}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-brand/40 bg-mint px-3 py-2 text-sm font-semibold text-brand hover:bg-pale"
          >
            {state.extraStop ? <X className="size-4" /> : <Plus className="size-4" />}
            {state.extraStop ? 'Remove loading point' : 'Add loading point'}
          </button>
        </div>
      )
    case 'load':
      return (
        <div className="space-y-4">
          <Segmented
            label="Booking type"
            options={journeyOptions.bookingTypes}
            value={state.bookingType}
            onChange={(v) => set({ bookingType: v })}
          />
          <Segmented
            label="Truck structure"
            options={journeyOptions.structures}
            value={state.structure}
            onChange={(v) => set({ structure: v })}
          />
        </div>
      )
    case 'search':
      return (
        <div className="space-y-4">
          <Segmented label="Truck type" options={journeyOptions.trucks} value={state.truck} onChange={(v) => set({ truck: v })} />
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="journey-radius" className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Search radius
              </label>
              <span className="rounded-full bg-pale px-2.5 py-0.5 text-xs font-bold text-brand">{state.radius} km</span>
            </div>
            <input
              id="journey-radius"
              type="range"
              min={journeyOptions.radius.min}
              max={journeyOptions.radius.max}
              value={state.radius}
              onChange={(e) => set({ radius: Number(e.target.value) })}
              className="mt-3 w-full accent-brand"
            />
          </div>
        </div>
      )
    case 'review':
      return (
        <dl className="divide-y divide-line text-sm">
          {[
            ['Route', `${journeyOptions.pickupLabel} → ${journeyOptions.dropLabel}${state.extraStop ? ' (+1 stop)' : ''}`],
            ['Booking type', state.bookingType],
            ['Truck', `${state.truck} · ${state.structure}`],
            ['Search radius', `${state.radius} km`],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      )
    case 'negotiation':
      return (
        <div>
          <div className="space-y-2">
            {[
              { from: 'you', text: 'Quote requested for this route' },
              { from: 'them', text: 'Offer shared for review' },
              ...(state.negotiation === 'countered' ? [{ from: 'you', text: 'Counter-offer sent' }] : []),
              ...(state.negotiation === 'accepted' ? [{ from: 'you', text: 'Offer accepted' }] : []),
            ].map((m, i) => (
              <motion.div
                key={`${m.text}-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                className={`flex ${m.from === 'you' ? 'justify-end' : 'justify-start'}`}
              >
                <span
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-[13px] font-medium ${
                    m.from === 'you' ? 'rounded-br-md bg-brand text-white' : 'rounded-bl-md bg-surface text-ink'
                  }`}
                >
                  {m.text}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => set({ negotiation: 'countered' })}
              className="rounded-xl border border-line px-3 py-2 text-sm font-semibold text-ink hover:border-brand/40 hover:text-brand"
            >
              Counter
            </button>
            <button
              type="button"
              onClick={() => set({ negotiation: 'accepted' })}
              className="rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Accept
            </button>
          </div>
          <p className="mt-3 text-[11px] leading-snug text-muted">
            Conceptual preview. Quotes and terms are agreed inside the Gadi Dost platform.
          </p>
        </div>
      )
    default:
      return null
  }
}

export function AnimatedBookingJourney() {
  const [active, setActive] = useState(0)
  const [state, setState] = useState({
    extraStop: false,
    bookingType: journeyOptions.bookingTypes[0],
    structure: journeyOptions.structures[1],
    truck: journeyOptions.trucks[1],
    radius: journeyOptions.radius.default,
    negotiation: 'open',
  })
  const set = (patch) => setState((s) => ({ ...s, ...patch }))
  const step = journeySteps[active]
  const count = journeySteps.length

  // How the map reacts to each step
  const map = {
    location: { routeMode: 'active', showTruck: false, radius: null },
    load: { routeMode: 'faint', showTruck: true, radius: null },
    search: { routeMode: 'faint', showTruck: false, radius: kmToMap(state.radius) },
    review: { routeMode: 'active', showTruck: true, radius: null },
    negotiation: { routeMode: 'active', showTruck: true, radius: null, progress: 0.06 },
  }[step.id]

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        {/* left: story + step navigation */}
        <div className="lg:py-4">
          <SectionHeading
            id="how-title"
            align="left"
            eyebrow="From pickup to delivery"
            title="Move Your Goods in a Few Simple Steps"
            description="Plan the route, describe the load, find a suitable truck and agree on terms — the same five steps you follow in Gadi Dost."
          />

          <Reveal delay={0.1} className="mt-10">
            <div
              role="tablist"
              aria-label="Booking steps"
              aria-orientation="vertical"
              onKeyDown={(e) => handleTabKeys(e, count, active, setActive)}
              className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
            >
              {journeySteps.map((s, i) => {
                const selected = i === active
                const done = i < active
                const Icon = s.icon
                return (
                  <button
                    key={s.id}
                    type="button"
                    {...tabProps('journey', i, selected)}
                    onClick={() => setActive(i)}
                    className="group relative flex shrink-0 items-start gap-4 rounded-2xl text-left lg:py-3"
                  >
                    {/* connector */}
                    {i < count - 1 && (
                      <span className="absolute left-[21px] top-[52px] hidden h-[calc(100%-40px)] w-0.5 overflow-hidden rounded bg-line lg:block">
                        <motion.span
                          className="block w-full bg-brand"
                          animate={{ height: done ? '100%' : '0%' }}
                          transition={{ duration: 0.4, ease }}
                        />
                      </span>
                    )}
                    <span
                      className={`relative grid size-11 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                        selected
                          ? 'border-brand bg-brand text-white shadow-lift'
                          : done
                            ? 'border-brand/30 bg-pale text-brand'
                            : 'border-line bg-white text-muted group-hover:border-brand/30 group-hover:text-brand'
                      }`}
                    >
                      {done ? <Check className="size-5" strokeWidth={2.5} /> : <Icon className="size-5" />}
                    </span>
                    <span className="hidden min-w-0 pt-0.5 lg:block">
                      <span className={`block text-xs font-bold uppercase tracking-[0.14em] ${selected ? 'text-brand' : 'text-muted'}`}>
                        Step {i + 1} · {s.label}
                      </span>
                      <span className={`mt-0.5 block text-lg font-bold transition-colors ${selected ? 'text-ink' : 'text-ink/60'}`}>
                        {s.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {selected && (
                          <motion.span
                            className="block overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <span className="block pt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    {/* compact label on small screens */}
                    <span className={`self-center pr-2 text-sm font-semibold lg:hidden ${selected ? 'text-brand' : 'text-muted'}`}>
                      {s.label}
                    </span>
                  </button>
                )
              })}
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted lg:hidden">
              <span className="font-bold text-ink">{step.title}.</span> {step.text}
            </p>
          </Reveal>
        </div>

        {/* right: live visual */}
        <Reveal delay={0.15}>
          <div
            {...panelProps('journey', active)}
            className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-3 shadow-device sm:p-4"
          >
            {/* top bar: step progress */}
            <div className="flex items-center justify-between gap-4 px-2 pb-3 pt-1">
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <span className="grid size-7 place-items-center rounded-lg bg-pale text-brand">
                  <step.icon className="size-4" />
                </span>
                <span>
                  {step.label}
                  <span className="font-medium text-muted"> · Step {active + 1} of {count}</span>
                </span>
              </div>
            </div>
            <div className="mb-3 grid grid-cols-5 gap-1.5 px-2" aria-hidden="true">
              {journeySteps.map((s, i) => (
                <span key={s.id} className="h-1 overflow-hidden rounded-full bg-line">
                  <motion.span
                    className="block h-full rounded-full bg-brand"
                    animate={{ width: i <= active ? '100%' : '0%' }}
                    transition={{ duration: 0.45, ease, delay: i <= active ? 0.05 * i : 0 }}
                  />
                </span>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl">
              <InteractiveRouteMap
                route={routes.booking}
                routeMode={map.routeMode}
                showTruck={map.showTruck}
                radius={map.radius}
                progress={map.progress ?? 0}
                showWaypoint={state.extraStop}
                pickupLabel={journeyOptions.pickupLabel}
                dropLabel={journeyOptions.dropLabel}
              >
                {/* contextual chip on the map */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute left-3 top-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-ink shadow-card backdrop-blur"
                  >
                    {step.id === 'location' && (
                      <>
                        <MapPin className="size-4 text-brand" /> Route highlighted
                      </>
                    )}
                    {step.id === 'load' && (
                      <>
                        <Truck className="size-4 text-brand" /> {state.bookingType} · {state.structure}
                      </>
                    )}
                    {step.id === 'search' && (
                      <>
                        <span className="size-2 rounded-full bg-accent" /> Illustrative truck markers
                      </>
                    )}
                    {step.id === 'review' && (
                      <>
                        <Check className="size-4 text-brand" /> {state.truck} selected
                      </>
                    )}
                    {step.id === 'negotiation' && (
                      <>
                        <MessageSquareText className="size-4 text-brand" /> Quote under discussion
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </InteractiveRouteMap>

              {/* floating step panel (overlays the map on large screens) */}
              <div className="mt-3 lg:absolute lg:bottom-4 lg:right-4 lg:mt-0 lg:w-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.35, ease }}
                    className="rounded-2xl border border-line bg-white/95 p-4 shadow-device backdrop-blur"
                  >
                    <p className="mb-3 text-sm font-bold text-ink">{step.title}</p>
                    <StepPanel step={step.id} state={state} set={set} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
              <button
                type="button"
                onClick={() => setActive(Math.max(0, active - 1))}
                disabled={active === 0}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-muted hover:text-ink disabled:opacity-40"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <button
                type="button"
                onClick={() => setActive((active + 1) % count)}
                className="group inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                {active === count - 1 ? 'Start again' : `Next: ${journeySteps[active + 1].label}`}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
