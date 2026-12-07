import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useAnimate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { mumbaiMap } from '../data/mumbaiMap'
import { MAP_WATER, MapAttribution, MapLabel, MapPin, MumbaiMapLayers, TruckMarker } from './MumbaiMap'

const ease = [0.22, 1, 0.36, 1]
const inOut = [0.65, 0, 0.35, 1]
const normalize = (path) => path.replace(/\/$/, '') || '/'

const PageTransitionContext = createContext({ path: '/', linkTo: () => undefined })

export function usePageTransition() {
  return useContext(PageTransitionContext)
}

// Client-side navigation between pages. The new page is swapped in underneath
// a short "truck drive across Mumbai" overlay, so there is no reload flash.
export function PageTransitionProvider({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  const [run, setRun] = useState(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback(
    (to, origin, label) => {
      const swap = () => {
        window.history.pushState(null, '', to)
        setPath(normalize(to))
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      if (reduceMotion) return swap()
      setRun((current) => current ?? { ...origin, label, swap })
    },
    [reduceMotion],
  )

  // onClick for an <a href={to}>; modifier clicks (new tab etc.) stay native.
  const linkTo = useCallback(
    (to, label) => (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const r = e.currentTarget.getBoundingClientRect()
      navigate(to, { x: r.left + r.width / 2, y: r.top + r.height / 2 }, label)
    },
    [navigate],
  )

  return (
    <PageTransitionContext.Provider value={{ path, linkTo }}>
      {children}
      {run && <TransitionOverlay run={run} onDone={() => setRun(null)} />}
    </PageTransitionContext.Provider>
  )
}

const { width: W, height: H } = mumbaiMap

// The map fills the screen like `preserveAspectRatio="xMidYMid slice"`;
// this maps SVG units to screen pixels so HTML markers stay a fixed size.
function useMapViewport() {
  const [viewport] = useState(() => {
    const vw = document.documentElement.clientWidth
    const vh = window.innerHeight
    const scale = Math.max(vw / W, vh / H)
    return {
      px: 1 / scale,
      toScreen: ([x, y]) => [(x - W / 2) * scale + vw / 2, (y - H / 2) * scale + vh / 2],
      visible: ([x, y], margin = 40) => {
        const [sx, sy] = [(x - W / 2) * scale + vw / 2, (y - H / 2) * scale + vh / 2]
        return sx > margin && sx < vw - margin && sy > margin && sy < vh - margin
      },
    }
  })
  return viewport
}

function TransitionOverlay({ run, onDone }) {
  const [scope, animate] = useAnimate()
  const { x, y, label, swap } = run
  const { px, toScreen, visible } = useMapViewport()
  const progress = useMotionValue(0)
  const routeRef = useRef(null)
  const truckRef = useRef(null)

  const placeTruck = (p) => {
    const path = routeRef.current
    if (!path || !truckRef.current) return
    const point = path.getPointAtLength(p * path.getTotalLength())
    const [sx, sy] = toScreen([point.x, point.y])
    truckRef.current.style.transform = `translate(${sx}px, ${sy}px)`
  }
  useLayoutEffect(() => placeTruck(progress.get()), [])
  useMotionValueEvent(progress, 'change', placeTruck)

  useEffect(() => {
    let alive = true
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const drive = animate(progress, 1, { duration: 2, ease: [0.45, 0, 0.3, 1] })
    const el = scope.current
    // clipPath runs as a browser (WAAPI) animation. Writing the end value inline
    // first means the frame after it finishes can't flash the previous clip.
    const clip = (from, to, options) => {
      el.style.clipPath = to
      return animate(el, { clipPath: [from, to] }, options)
    }

    const play = async () => {
      // 1. the map opens out of the button while the truck sets off
      const labelEl = el.querySelector('.pt-label')
      labelEl.style.opacity = '1'
      animate(labelEl, { opacity: [0, 0, 1], y: [14, 14, 0] }, { duration: 0.85, times: [0, 0.4, 1], ease })
      await clip(`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`, { duration: 0.7, ease: inOut })
      if (!alive) return

      // 2. swap the page underneath, then wipe the map away behind the truck
      swap()
      await new Promise((resolve) => setTimeout(resolve, 550))
      if (!alive) return
      labelEl.style.opacity = '0'
      animate(labelEl, { opacity: [1, 0], y: -10 }, { duration: 0.3 })
      await clip('inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)', { duration: 0.75, ease: inOut })
      if (!alive) return
      el.style.visibility = 'hidden'
      onDone()
    }
    play()
    return () => {
      alive = false
      drive.stop()
    }
  }, [])

  const { pickup, drop } = mumbaiMap
  const labels = mumbaiMap.labels.filter(
    (l) => visible([l.x, l.y]) && Math.hypot(l.x - pickup[0], l.y - pickup[1]) > 45 && Math.hypot(l.x - drop[0], l.y - drop[1]) > 45,
  )
  const routeDraw = { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, delay: 0.2, ease: 'easeInOut' } }
  const at = (point) => {
    const [left, top] = toScreen(point)
    return { left, top }
  }

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="fixed inset-0 z-[90] overflow-hidden"
      style={{ clipPath: `circle(0px at ${x}px ${y}px)`, background: MAP_WATER }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <MumbaiMapLayers px={px} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* the delivery route: drawn in, then filled as the truck drives it */}
          <motion.path ref={routeRef} d={mumbaiMap.route} stroke="#ffffff" strokeWidth={11 * px} {...routeDraw} />
          <motion.path d={mumbaiMap.route} stroke="#166534" strokeWidth={6 * px} {...routeDraw} />
          <motion.path d={mumbaiMap.route} stroke="#22c55e" strokeWidth={6 * px} style={{ pathLength: progress }} />
        </g>
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(15_23_42/0.14))]" />

      {labels.map((l) => (
        <MapLabel key={l.text} label={l} style={at([l.x, l.y])} />
      ))}

      <MapPin style={at(pickup)} dot="bg-brand" chip="You are here" chipClass="text-brand" delay={0.2} />
      <MapPin style={at(drop)} dot="bg-red-500" chip={label} chipClass="text-red-600" delay={0.5} />

      {/* truck: positioned on the route each frame */}
      <div ref={truckRef} className="absolute left-0 top-0 z-10">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <TruckMarker />
        </div>
      </div>

      <div className="pt-label absolute inset-x-0 top-[12%] flex justify-center px-4 opacity-0">
        <div className="rounded-2xl border border-white/80 bg-white/95 px-7 py-4 text-center shadow-card backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Next stop</p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{label}</p>
        </div>
      </div>

      <MapAttribution className="bottom-2 right-3" />
    </div>
  )
}
