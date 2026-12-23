import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { useActiveSection } from '../hooks/useActiveSection'
import LangToggle from './ui/LangToggle'
import Monogram from './ui/Monogram'
import ThemeToggle from './ui/ThemeToggle'

const NAV_IDS = ['home', 'services', 'projects', 'experience', 'stack', 'about', 'contact']

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  try {
    history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`)
  } catch {
    // no-op
  }
}

export default function HeaderBar({ isDark, onThemeChange }) {
  const { t } = useTranslation()
  const active = useActiveSection(NAV_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  // Bloquea el scroll del body y permite cerrar con Escape
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    // Espera a que se cierre el menú para no pelear con el bloqueo de scroll
    requestAnimationFrame(() => scrollToId(id))
  }

  const links = NAV_IDS.filter((id) => id !== 'home' && id !== 'contact')

  return (
    <>
      <header
        className={
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ' +
          (scrolled || open
            ? 'border-b border-deep/10 bg-cream/80 backdrop-blur-xl dark:border-cream/10 dark:bg-night/75'
            : 'border-b border-transparent')
        }
      >
        <div
          className={
            'container-x flex items-center justify-between gap-4 transition-[height] duration-300 ' +
            (scrolled ? 'h-16' : 'h-20')
          }
        >
          <a
            href="#home"
            onClick={(e) => go(e, 'home')}
            className="group flex items-center gap-3 rounded-lg"
            aria-label={t('brand')}
          >
            <motion.span whileHover={{ rotate: -8 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
              <Monogram size={36} />
            </motion.span>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline">{t('brand')}</span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {links.map((id) => {
              const isActive = active === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors ' +
                    (isActive
                      ? 'text-deep dark:text-cream'
                      : 'text-deep/60 hover:text-deep dark:text-cream/55 dark:hover:text-cream')
                  }
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-deep/[0.07] dark:bg-cream/[0.08]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  {t(`nav.${id}`)}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LangToggle idPrefix="lang-desktop" />
            </div>
            <ThemeToggle isDark={isDark} onChange={onThemeChange} label={t('toggles.theme')} />
            <a
              href="#contact"
              onClick={(e) => go(e, 'contact')}
              className="btn-primary hidden !min-h-[40px] !px-4 md:inline-flex"
            >
              {t('nav.contact')}
              <FiArrowUpRight />
            </a>
            <button
              type="button"
              className="icon-btn md:hidden"
              aria-label={open ? t('toggles.close') : t('toggles.menu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="grid place-items-center"
                >
                  {open ? <FiX size={20} /> : <FiMenu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Barra de progreso de lectura */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-deep dark:bg-taupe"
          style={{ scaleX: progress }}
        />
      </header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-40 flex flex-col bg-cream/95 px-5 pb-8 pt-24 backdrop-blur-xl md:hidden dark:bg-night/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.1 } }}
          >
            <nav aria-label="Móvil" className="flex flex-col">
              {NAV_IDS.map((id, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
                  className={
                    'flex items-baseline gap-4 border-b border-deep/10 py-4 text-3xl font-bold tracking-tight dark:border-cream/10 ' +
                    (active === id ? 'text-deep dark:text-cream' : 'text-deep/55 dark:text-cream/50')
                  }
                >
                  <span className="font-mono text-xs font-medium text-deep/40 dark:text-cream/35">0{i + 1}</span>
                  {t(`nav.${id}`)}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mt-auto flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.35 } }}
              exit={{ opacity: 0 }}
            >
              <LangToggle idPrefix="lang-mobile" />
              <a href="mailto:rodrijime34@gmail.com" className="text-sm font-medium text-deep/70 dark:text-cream/70">
                rodrijime34@gmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
