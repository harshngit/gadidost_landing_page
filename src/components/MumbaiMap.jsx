import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent } from 'framer-motion'
import { Check, Truck } from 'lucide-react'
import { mumbaiMap } from '../data/mumbaiMap'

const ease = [0.22, 1, 0.36, 1]
export const MAP_WATER = '#cde3ec'

// Length of the Santacruz → Vashi route in km.
export const routeKm = (() => {
  const pts = [...mumbaiMap.route.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])])
  let units = 0
  for (let i = 1; i < pts.length; i++) units += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
  return units * mumbaiMap.kmPerUnit
})()

// Real Mumbai base map (OpenStreetMap). `px` is SVG units per screen pixel,
// so road widths stay the same on screen at any zoom.
export function MumbaiMapLayers({ px }) {
  return (
    <>
      <path d={mumbaiMap.land} fill="#eef3ef" fillRule="evenodd" />
      <path d={mumbaiMap.park} fill="#d3eedb" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={mumbaiMap.minor} stroke="#ffffff" strokeWidth={1.6 * px} />
        <path d={mumbaiMap.major} stroke="#d6ded8" strokeWidth={5 * px} />
        <path d={mumbaiMap.major} stroke="#ffffff" strokeWidth={3 * px} />
      </g>
    </>
  )
}

export function MapLabel({ label, style, small = false }) {
  const tone = label.kind === 'water' ? 'italic text-sky-800/45' : label.kind === 'park' ? 'text-brand/50' : 'text-slate-500/70'
  return (
    <span
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-bold uppercase tracking-[0.16em] ${
        small ? 'text-[8px] sm:text-[10px]' : 'text-[10px] sm:text-[11px]'
      } ${tone}`}
      style={style}
    >
      {label.text}
    </span>
  )
}

export function MapPin({ style, dot, chip, chipClass = '', delay = 0, pulse = true, done = false }) {
  return (
    <motion.div
      className="pointer-events-none absolute"
      style={style}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease }}
    >
      {pulse && <span className={`absolute -left-5 -top-5 size-10 animate-ping rounded-full opacity-30 ${dot}`} />}
      <span className={`absolute -left-2.5 -top-2.5 grid size-5 place-items-center rounded-full shadow-card ring-4 ring-white transition-colors duration-300 ${dot}`}>
        {done && <Check className="size-3 text-white" strokeWidth={3.5} />}
      </span>
      {chip && (
        <span className={`absolute bottom-5 left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold shadow-card ${chipClass}`}>
          {chip}
        </span>
      )}
    </motion.div>
  )
}

export function TruckMarker({ moving = false, className = 'size-12 rounded-2xl sm:size-14', iconClassName = 'size-6 sm:size-7' }) {
  return (
    <span className="relative grid">
      {moving && <span className="absolute inset-0 animate-ping rounded-xl bg-accent/40" />}
      <span className={`relative grid place-items-center bg-brand text-white shadow-lift ring-4 ring-white ${className}`}>
        <Truck className={iconClassName} strokeWidth={2.2} />
      </span>
    </span>
  )
}

export function MapAttribution({ className = '' }) {
  return <p className={`pointer-events-none absolute text-[10px] text-slate-500 ${className}`}>Map data © OpenStreetMap contributors</p>
}

// Cropped view of the route, shaped like the tracking demo card.
const ASPECT = 600 / 440
const { pickup, drop } = mumbaiMap
const VIEW_W = (drop[0] - pickup[0]) * 1.42
const VIEW_H = VIEW_W / ASPECT
const VIEW_X = (pickup[0] + drop[0]) / 2 - VIEW_W / 2
const VIEW_Y = (pickup[1] + drop[1]) / 2 - VIEW_H / 2
const pct = ([x, y]) => ({ left: `${((x - VIEW_X) / VIEW_W) * 100}%`, top: `${((y - VIEW_Y) / VIEW_H) * 100}%` })
const inView = ([x, y], m = 0.05) =>
  x > VIEW_X + VIEW_W * m && x < VIEW_X + VIEW_W * (1 - m) && y > VIEW_Y + VIEW_H * m && y < VIEW_Y + VIEW_H * (1 - m)
const routeLabels = mumbaiMap.labels.filter(
  (l) => inView([l.x, l.y]) && Math.hypot(l.x - pickup[0], l.y - pickup[1]) > 40 && Math.hypot(l.x - drop[0], l.y - drop[1]) > 40,
)

/**
 * @param progress     MotionValue (0–1): truck position / travelled part
 * @param routeMode    'hidden' | 'active'
 * @param showTruck    show the truck marker on the route
 * @param moving       pulse the truck while it is driving
 * @param delivered    mark the drop point as completed
 */
export function MumbaiRouteMap({
  progress,
  routeMode = 'active',
  showTruck = false,
  moving = false,
  showTravelled = false,
  delivered = false,
  pickupLabel = 'Pickup',
  dropLabel = 'Drop',
  className = '',
  children,
}) {
  const ref = useRef(null)
  const routeRef = useRef(null)
  const truckRef = useRef(null)
  const [px, setPx] = useState(VIEW_W / 900)

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setPx(VIEW_W / Math.max(entry.contentRect.width, 1)))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const placeTruck = (p) => {
    const path = routeRef.current
    if (!path || !truckRef.current) return
    const point = path.getPointAtLength(Math.min(Math.max(p, 0), 1) * path.getTotalLength())
    Object.assign(truckRef.current.style, pct([point.x, point.y]))
  }
  useLayoutEffect(() => placeTruck(progress.get()))
  useMotionValueEvent(progress, 'change', placeTruck)

  const active = routeMode === 'active'
  const draw = {
    initial: false,
    animate: { pathLength: active ? 1 : 0, opacity: active ? 1 : 0 },
    transition: { pathLength: { duration: 1.2, ease: 'easeInOut' }, opacity: { duration: 0.3 } },
  }

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: ASPECT, background: MAP_WATER }}>
      <svg
        viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
        className="absolute inset-0 size-full"
        role="img"
        aria-label="Illustrative route map across Mumbai, from Santacruz to Vashi"
      >
        <MumbaiMapLayers px={px} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            ref={routeRef}
            d={mumbaiMap.route}
            stroke="#166534"
            strokeOpacity={routeMode === 'hidden' ? 0.3 : 0}
            strokeWidth={3 * px}
            strokeDasharray={`${1 * px} ${7 * px}`}
            style={{ transition: 'stroke-opacity .4s' }}
          />
          <motion.path d={mumbaiMap.route} stroke="#ffffff" strokeWidth={11 * px} {...draw} />
          <motion.path d={mumbaiMap.route} stroke="#166534" strokeWidth={6 * px} {...draw} />
          <motion.path d={mumbaiMap.route} stroke="#22c55e" strokeWidth={6 * px} opacity={showTravelled ? 1 : 0} style={{ pathLength: progress }} />
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(15_23_42/0.08))]" />

      {routeLabels.map((l) => (
        <MapLabel key={l.text} label={l} style={pct([l.x, l.y])} small />
      ))}

      <MapPin style={pct(pickup)} dot="bg-brand" pulse={false} chip={pickupLabel} chipClass="hidden text-brand sm:block" />
      <MapPin
        style={pct(drop)}
        dot={delivered ? 'bg-brand' : 'bg-red-500'}
        done={delivered}
        pulse={!delivered}
        chip={dropLabel}
        chipClass={`hidden sm:block ${delivered ? 'text-brand' : 'text-red-600'}`}
      />

      <div ref={truckRef} className="pointer-events-none absolute z-10">
        <AnimatePresence>
          {showTruck && (
            <motion.div
              key="truck"
              className="-translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <TruckMarker moving={moving} className="size-9 rounded-xl sm:size-11" iconClassName="size-4 sm:size-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {children}
      <MapAttribution className="bottom-1.5 right-2.5" />
    </div>
  )
}
