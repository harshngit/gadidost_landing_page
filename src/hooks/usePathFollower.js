import { useLayoutEffect } from 'react'
import { useMotionValueEvent } from 'framer-motion'

// Keeps an SVG <g> positioned on a <path> at `progress` (0–1, a MotionValue).
// Writes the transform directly so following the path never re-renders React.
export function usePathFollower(pathRef, targetRef, progress) {
  const place = (p) => {
    const path = pathRef.current
    const target = targetRef.current
    if (!path || !target) return
    const point = path.getPointAtLength(Math.min(Math.max(p, 0), 1) * path.getTotalLength())
    target.setAttribute('transform', `translate(${point.x} ${point.y})`)
  }

  useLayoutEffect(() => {
    place(progress.get())
  })

  useMotionValueEvent(progress, 'change', place)
}
