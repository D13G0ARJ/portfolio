import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useCanHover } from '../../hooks/useMediaQuery'

/**
 * Tarjeta con inclinación 3D sutil y brillo que sigue al cursor (solo con hover real).
 * En táctil hace un leve "press" al tocar.
 */
export default function TiltCard({ className = '', children, max = 6 }) {
  const canHover = useCanHover()
  const reduce = useReducedMotion()
  const enabled = canHover && !reduce

  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.10), transparent 60%)`

  const onMove = (e) => {
    if (!enabled) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max)
    rx.set(-(py - 0.5) * max)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div className="h-full [perspective:1200px]">
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileTap={canHover ? undefined : { scale: 0.985 }}
        style={enabled ? { rotateX: rx, rotateY: ry } : undefined}
        className={'group relative h-full ' + className}
      >
        {children}
        {enabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare }}
          />
        )}
      </motion.div>
    </div>
  )
}
