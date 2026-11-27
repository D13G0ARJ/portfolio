import { motion, useReducedMotion } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

import { EASE } from '../../lib/motion'

/**
 * Aparición al hacer scroll. En móvil usa menos desplazamiento y duración
 * más corta; con reduced-motion solo hace fade.
 */
export default function Reveal({ as = 'div', delay = 0, y = 24, className, children, amount = 0.2, ...rest }) {
  const reduce = useReducedMotion()
  const isSmall = useMediaQuery('(max-width: 767px)')
  const Comp = motion[as] ?? motion.div

  const offset = reduce ? 0 : isSmall ? Math.min(y, 14) : y
  const duration = isSmall ? 0.45 : 0.7

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration, ease: EASE, delay: isSmall ? delay * 0.6 : delay }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
