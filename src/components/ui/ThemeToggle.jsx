import { AnimatePresence, motion } from 'framer-motion'
import { flushSync } from 'react-dom'
import { FiMoon, FiSun } from 'react-icons/fi'

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
}

/** Botón de tema con revelado circular (View Transition API) desde el punto del clic. */
export default function ThemeToggle({ isDark, onChange, label }) {
  const handleClick = (event) => {
    const next = !isDark
    const root = document.documentElement

    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX || rect.left + rect.width / 2
    const y = event.clientY || rect.top + rect.height / 2

    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
      onChange(next)
      return
    }

    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)
    root.style.setProperty('--vt-r', `${r}px`)
    root.classList.add('vt')

    const transition = document.startViewTransition(() => {
      flushSync(() => onChange(next))
    })
    transition.finished.finally(() => root.classList.remove('vt'))
  }

  return (
    <button type="button" onClick={handleClick} aria-label={label} title={label} className="icon-btn overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ y: -18, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 18, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25 }}
          className="grid place-items-center"
        >
          {isDark ? <FiMoon size={18} /> : <FiSun size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
