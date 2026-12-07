import { useEffect, useRef } from 'react'
import { AnimatePresence, animate, isMotionValue, motion, useMotionValue, useReducedMotion } from 'framer-motion'
import { Check, Truck } from 'lucide-react'
import { usePathFollower } from '../hooks/usePathFollower'

// A stylised city map drawn in SVG. Roads are the gaps between blocks.
export const MAP_W = 600
export const MAP_H = 440
const XS = [0, 70, 190, 330, 470, 560, 600]
const YS = [0, 80, 200, 320, 400, 440]
const ROAD = 7 // half road width

const PARKS = new Set(['2-1', '0-3', '5-2'])
const LAKE = '3-2'
const AREA_LABELS = [
  { x: 260, y: 142, text: 'City Park' },
  { x: 260, y: 262, text: 'Industrial Area' },
  { x: 400, y: 362, text: 'Residential' },
]

const ease = [0.22, 1, 0.36, 1]
const pct = (x, y) => ({ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` })

function CityBlocks() {
  const blocks = []
  for (let i = 0; i < XS.length - 1; i++) {
    for (let j = 0; j < YS.length - 1; j++) {
      const key = `${i}-${j}`
      const x = XS[i] + (i === 0 ? 0 : ROAD)
      const y = YS[j] + (j === 0 ? 0 : ROAD)
      const w = XS[i + 1] - (i === XS.length - 2 ? 0 : ROAD) - x
      const h = YS[j + 1] - (j === YS.length - 2 ? 0 : ROAD) - y
      const fill = key === LAKE ? '#d6ecf5' : PARKS.has(key) ? '#d9f5e2' : '#ffffff'
      blocks.push(<rect key={key} x={x} y={y} width={w} height={h} rx="10" fill={fill} />)
      // a few building footprints for texture
      if (fill === '#ffffff' && w > 60 && h > 50) {
        blocks.push(
          <rect key={`${key}-a`} x={x + 12} y={y + 12} width={w * 0.32} height={h * 0.3} rx="4" fill="#f1f5f3" />,
          <rect key={`${key}-b`} x={x + w * 0.52} y={y + h * 0.55} width={w * 0.34} height={h * 0.28} rx="4" fill="#f1f5f3" />,
        )
      }
    }
  }
  return blocks
}

function Pin({ x, y, color, delivered = false }) {
  return (
    <motion.g
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      <circle cx={x} cy={y} r="16" fill={color} fillOpacity="0.15" />
      <circle cx={x} cy={y} r="8" fill={color} stroke="#fff" strokeWidth="3" />
      {delivered && (
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r="13" fill="#166534" stroke="#fff" strokeWidth="3" />
          <Check x={x - 7} y={y - 7} width="14" height="14" color="#fff" strokeWidth={3} />
        </motion.g>
      )}
    </motion.g>
  )
}

/**
 * @param route        { d, pickup, drop, waypoint?, markers? } in map units
 * @param routeMode    'hidden' | 'faint' | 'active'
 * @param progress     MotionValue or number (0–1): truck position / travelled part
 * @param showTruck    show the truck marker on the route
 * @param radius       search radius in map units, or null
 * @param showWaypoint show the extra loading point
 * @param delivered    mark the drop point as completed
 * @param pickupLabel / dropLabel  chip text near the markers (HTML overlay)
 */
export function InteractiveRouteMap({
  route,
  routeMode = 'active',
  progress = 0,
  showTruck = false,
  radius = null,
  showWaypoint = false,
  delivered = false,
  showTravelled = false,
  pickupLabel = 'Pickup',
  dropLabel = 'Drop',
  className = '',
  children,
}) {
  const reduceMotion = useReducedMotion()
  const internal = useMotionValue(isMotionValue(progress) ? 0 : progress)
  const mv = isMotionValue(progress) ? progress : internal
  const pathRef = useRef(null)
  const truckRef = useRef(null)
  usePathFollower(pathRef, truckRef, mv)

  useEffect(() => {
    if (isMotionValue(progress)) return
    const controls = animate(internal, progress, { duration: reduceMotion ? 0 : 0.9, ease: 'easeInOut' })
    return () => controls.stop()
  }, [progress, internal, reduceMotion])

  const [px, py] = route.pickup
  const [dx, dy] = route.drop

  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 size-full" role="img" aria-label="Illustrative route map">
        <rect width={MAP_W} height={MAP_H} fill="#e6ede8" />
        <CityBlocks />
        {/* dashed lane markings on the main roads */}
        <g stroke="#ffffff" strokeWidth="1.2" strokeDasharray="6 8" opacity="0.9">
          {YS.slice(1, -1).map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2={MAP_W} y2={y} />
          ))}
          {XS.slice(1, -1).map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2={MAP_H} />
          ))}
        </g>
        <g fontSize="9" fontWeight="700" letterSpacing="1.2" fill="#94a3b8" textAnchor="middle" fontFamily="inherit">
          {AREA_LABELS.map((l) => (
            <text key={l.text} x={l.x} y={l.y}>
              {l.text.toUpperCase()}
            </text>
          ))}
        </g>

        {/* search radius + illustrative truck markers */}
        <AnimatePresence>
          {radius != null && (
            <motion.g key="radius" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.circle
                cx={px}
                cy={py}
                fill="#22c55e"
                fillOpacity="0.1"
                stroke="#166534"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="5 6"
                initial={{ r: 0 }}
                animate={{ r: radius }}
                transition={{ duration: 0.6, ease }}
              />
              {route.markers?.map(([mx, my], i) => {
                const inside = Math.hypot(mx - px, my - py) <= radius
                return (
                  <motion.g
                    key={`${mx}-${my}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: inside ? 1 : 0.35, scale: inside ? 1 : 0.8 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
                    style={{ transformOrigin: `${mx}px ${my}px` }}
                  >
                    <circle cx={mx} cy={my} r="13" fill={inside ? '#166534' : '#94a3b8'} stroke="#fff" strokeWidth="2.5" />
                    <Truck x={mx - 7} y={my - 7} width="14" height="14" color="#fff" strokeWidth={2.4} />
                  </motion.g>
                )
              })}
            </motion.g>
          )}
        </AnimatePresence>

        {/* route */}
        <path
          ref={pathRef}
          d={route.d}
          fill="none"
          stroke="#166534"
          strokeOpacity={routeMode === 'hidden' ? 0 : 0.28}
          strokeWidth="4"
          strokeDasharray="2 8"
          strokeLinecap="round"
          style={{ transition: 'stroke-opacity .4s' }}
        />
        <motion.path
          d={route.d}
          fill="none"
          stroke="#166534"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: routeMode === 'active' ? 1 : 0, opacity: routeMode === 'active' ? 1 : 0 }}
          transition={{ pathLength: { duration: reduceMotion ? 0 : 1.2, ease: 'easeInOut' }, opacity: { duration: 0.3 } }}
        />
        {showTravelled && (
          <motion.path
            d={route.d}
            fill="none"
            stroke="#22c55e"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: mv }}
          />
        )}

        {showWaypoint && route.waypoint && <Pin x={route.waypoint[0]} y={route.waypoint[1]} color="#f59e0b" />}
        <Pin x={px} y={py} color="#166534" />
        <Pin x={dx} y={dy} color="#ef4444" delivered={delivered} />

        {/* truck marker: outer <g> is positioned on the path, inner one animates */}
        <g ref={truckRef}>
          <AnimatePresence>
            {showTruck && (
              <motion.g
                key="truck"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              >
                <circle r="22" fill="#166534" fillOpacity="0.16" />
                <circle r="15" fill="#166534" stroke="#fff" strokeWidth="3" />
                <Truck x="-8" y="-8" width="16" height="16" color="#fff" strokeWidth={2.2} />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      </svg>

      {/* label chips */}
      {pickupLabel && (
        <span
          className="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-[170%] whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand shadow-card sm:block"
          style={pct(px, py)}
        >
          {pickupLabel}
        </span>
      )}
      {dropLabel && (
        <span
          className="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-[170%] whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-card sm:block"
          style={pct(dx, dy)}
        >
          {dropLabel}
        </span>
      )}
      {children}
    </div>
  )
}
