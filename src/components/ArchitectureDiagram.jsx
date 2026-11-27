import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { archEdges, archNodes } from '../data/architecture'
import { useCanHover, useMediaQuery } from '../hooks/useMediaQuery'
import { EASE } from '../lib/motion'

const CREAM = '#F1EFEC'
const TAUPE = '#D4C9BE'

function pick(v, lang) {
  return v && typeof v === 'object' ? v[lang] ?? v.es : v
}

/**
 * Diagrama de arquitectura animado de Nexus WMS: las conexiones se dibujan al
 * entrar en pantalla, los "paquetes" recorren cada flujo y al pasar el cursor
 * (o tocar) un componente se resaltan sus conexiones y se explica su papel.
 */
export default function ArchitectureDiagram({ index = 1 }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.startsWith('en') ? 'en' : 'es'
  const reduce = useReducedMotion()
  const canHover = useCanHover()
  const isSmall = useMediaQuery('(max-width: 639px)')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [active, setActive] = useState(null)

  const activeNode = archNodes.find((n) => n.id === active)
  const isLinked = (e) => !active || e.from === active || e.to === active
  const isNodeLit = (id) =>
    !active || id === active || archEdges.some((e) => isLinked(e) && (e.from === id || e.to === id))

  const enter = (id) => () => setActive(id)
  const leave = () => canHover && setActive(null)
  const toggle = (id) => () => setActive((cur) => (cur === id ? null : id))

  return (
    <div className="relative isolate flex flex-col overflow-hidden rounded-xl bg-deep p-4 text-cream md:p-5 dark:bg-[#0E2A47]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(241,239,236,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(241,239,236,0.07)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-taupe/25 blur-3xl" />

      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
        <span>/{String(index).padStart(2, '0')} · {t('projects.architecture')}</span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          live
        </span>
      </div>

      <svg
        ref={ref}
        viewBox="0 0 420 390"
        className="mt-3 w-full select-none"
        role="img"
        aria-label={t('projects.architectureLabel')}
        onMouseLeave={leave}
      >
        <defs>
          <filter id="arch-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Límite del entorno Docker */}
        <motion.rect
          x="6"
          y="78"
          width="408"
          height="300"
          rx="16"
          fill="rgba(241,239,236,0.03)"
          stroke={CREAM}
          strokeOpacity="0.25"
          strokeDasharray="5 6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        />
        <text x="20" y="98" fill={CREAM} fillOpacity="0.5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
          docker compose
        </text>

        {/* Conexiones */}
        {archEdges.map((e, i) => {
          const lit = isLinked(e)
          return (
            <g key={e.id}>
              <path id={e.id} d={e.d} fill="none" stroke="none" />
              <motion.path
                d={e.d}
                fill="none"
                stroke={active && lit ? TAUPE : CREAM}
                strokeWidth={active && lit ? 2 : 1.5}
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: lit ? (active ? 1 : 0.45) : 0.1 } : {}}
                transition={{
                  pathLength: { duration: 0.9, ease: EASE, delay: 0.3 + i * 0.12 },
                  opacity: { duration: 0.25 },
                }}
              />
              {/* Paquete de datos recorriendo el flujo */}
              {inView && !reduce && (
                <circle r="3.5" fill={TAUPE} filter="url(#arch-glow)" opacity={lit ? 1 : 0.15}>
                  <animateMotion dur={`${e.dur}s`} begin={`${1.2 + i * 0.25}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href={`#${e.id}`} />
                  </animateMotion>
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.1;0.85;1"
                    dur={`${e.dur}s`}
                    begin={`${1.2 + i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          )
        })}

        {/* Componentes */}
        {archNodes.map((n, i) => {
          const lit = isNodeLit(n.id)
          const selected = active === n.id
          return (
            <motion.g
              key={n.id}
              tabIndex={0}
              role="button"
              aria-pressed={selected}
              aria-label={`${n.title}: ${pick(n.detail, lang)}`}
              onMouseEnter={canHover ? enter(n.id) : undefined}
              onFocus={enter(n.id)}
              onBlur={leave}
              onClick={canHover ? undefined : toggle(n.id)}
              className="cursor-pointer outline-none"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={inView ? { opacity: lit ? 1 : 0.3, y: 0 } : {}}
              transition={{ opacity: { duration: 0.25, delay: active ? 0 : 0.1 + i * 0.08 }, y: { duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 } }}
            >
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                rx="10"
                fill={n.core ? CREAM : selected ? 'rgba(241,239,236,0.16)' : '#123458'}
                stroke={selected ? TAUPE : CREAM}
                strokeOpacity={n.core || selected ? 1 : 0.35}
                strokeWidth={selected ? 2 : 1}
                style={{ transition: 'fill 200ms, stroke 200ms' }}
              />
              <text
                x={n.x + n.w / 2}
                y={isSmall ? n.y + n.h / 2 + 6 : n.y + n.h / 2 - 3}
                textAnchor="middle"
                fill={n.core ? '#123458' : CREAM}
                fontSize={isSmall ? (n.core ? 20 : 17) : n.core ? 15 : 13}
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                {isSmall && n.short ? n.short : n.title}
              </text>
              {!isSmall && (
              <text
                x={n.x + n.w / 2}
                y={n.y + n.h / 2 + 12}
                textAnchor="middle"
                fill={n.core ? '#123458' : CREAM}
                fillOpacity="0.7"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {pick(n.sub, lang)}
              </text>
              )}
            </motion.g>
          )
        })}
      </svg>

      {/* Explicación del componente activo */}
      <div className="mt-2 min-h-[64px] border-t border-cream/15 pt-3" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active ?? 'hint'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-xs leading-relaxed text-cream/75 sm:text-[13px]"
          >
            {activeNode ? (
              <>
                <strong className="font-semibold text-cream">{activeNode.title} — </strong>
                {pick(activeNode.detail, lang)}
              </>
            ) : (
              <span className="text-cream/55">{canHover ? t('projects.archHintHover') : t('projects.archHintTap')}</span>
            )}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
