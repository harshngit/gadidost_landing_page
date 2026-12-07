import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PhoneMockup } from '../components/DeviceMockups'
import { photos, screens } from '../data/media'
import { usePathFollower } from '../hooks/usePathFollower'

const ease = [0.22, 1, 0.36, 1]
// Route from the phone (pickup) arching up to the drop pin inside the green arch.
const ROUTE = 'M206 236 C 262 214, 270 140, 340 128 S 452 150, 480 92'

export function HeroProductVisual() {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)
  const pathRef = useRef(null)
  const dotRef = useRef(null)
  const travel = useMotionValue(0)
  usePathFollower(pathRef, dotRef, travel)

  // minimal parallax: the phone drifts up slightly as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 20])

  useEffect(() => {
    const controls = animate(travel, 0.93, { delay: reduceMotion ? 0 : 2, duration: reduceMotion ? 0 : 2.6, ease: 'easeInOut' })
    return () => controls.stop()
  }, [travel, reduceMotion])

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[600px]">
      {/* green arch backdrop with a faint road grid */}
      <motion.div
        className="absolute right-[3%] top-[2%] h-[82%] w-[66%] overflow-hidden rounded-b-[2.5rem] rounded-t-full bg-gradient-to-b from-brand to-brand-hover"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
      >
        <svg className="absolute inset-0 size-full text-white/[0.07]" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="10" fill="none">
            <path d="M0 140 H400 M0 300 H400 M110 0 V500 M270 0 V500" />
          </g>
          <circle cx="300" cy="80" r="140" fill="#22c55e" fillOpacity="0.18" />
        </svg>
      </motion.div>

      {/* realistic truck */}
      <motion.div
        className="absolute bottom-[4%] right-0 w-[74%] overflow-hidden rounded-3xl border-[5px] border-white bg-pale shadow-device"
        style={{ y: photoY }}
        initial={{ opacity: 0, x: 48 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease }}
      >
        <img
          src={photos.heroTruck.src}
          alt={photos.heroTruck.alt}
          width="1400"
          height="933"
          fetchpriority="high"
          className="aspect-[4/3] w-full object-cover"
        />
      </motion.div>

      {/* route: phone (pickup) → drop */}
      <svg viewBox="0 0 600 600" className="pointer-events-none absolute inset-0 z-20 size-full" fill="none" aria-hidden="true">
        <motion.path
          ref={pathRef}
          d={ROUTE}
          stroke="#ffffff"
          strokeWidth="3"
          strokeDasharray="1 9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.8, ease: 'easeInOut' }}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <circle cx="206" cy="236" r="9" fill="#22c55e" stroke="#fff" strokeWidth="3" />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.4 }}>
          <circle cx="480" cy="92" r="18" fill="#fff" fillOpacity="0.2" />
          <circle cx="480" cy="92" r="9" fill="#ef4444" stroke="#fff" strokeWidth="3" />
        </motion.g>
        <g ref={dotRef}>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
            <circle r="7" fill="#fff" />
            <circle r="3.5" fill="#166534" />
          </motion.g>
        </g>
      </svg>

      {/* real mobile app screen */}
      <motion.div
        className="absolute left-[3%] top-[9%] z-10 w-[36%] max-w-[218px]"
        style={{ y: phoneY }}
        initial={{ opacity: 0, y: 60, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.9, delay: 0.4, ease }}
      >
        <PhoneMockup screen={screens.mobileHome} priority />
      </motion.div>

      {/* micro labels */}
      <motion.span
        className="absolute left-[36%] top-[43%] z-20 hidden rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand shadow-card sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        Book in the app
      </motion.span>
      <motion.span
        className="absolute right-[12%] top-[5%] z-20 hidden rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-card sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        Drop
      </motion.span>
    </div>
  )
}
