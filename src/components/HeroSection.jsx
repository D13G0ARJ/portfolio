import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { SiAngular, SiDocker, SiLaravel, SiMysql, SiPhp, SiReact } from 'react-icons/si'
import { techCount } from '../data/skills'
import { SOCIALS } from '../data/socials'
import { useGitHubProfile } from '../hooks/useGitHubProfile'
import { useCanHover } from '../hooks/useMediaQuery'
import Counter from './ui/Counter'
import { EASE } from '../lib/motion'

const ORBIT = [SiLaravel, SiAngular, SiReact, SiPhp, SiMysql, SiDocker]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

function SplitWords({ text, className }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 0.9, ease: EASE, delay: 0.25 + i * 0.08 } },
            }}
          >
            {w}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Portrait() {
  const { t } = useTranslation()
  const canHover = useCanHover()
  const reduce = useReducedMotion()
  const rx = useSpring(0, { stiffness: 150, damping: 18 })
  const ry = useSpring(0, { stiffness: 150, damping: 18 })

  const onMove = (e) => {
    if (!canHover || reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.92 },
        show: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE, delay: 0.3 } },
      }}
      className="relative mx-auto aspect-square w-full max-w-[380px] [perspective:1000px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* Anillos */}
        <div className="absolute inset-0 rounded-full border border-dashed border-deep/15 animate-spin-slow dark:border-cream/15" />
        <div className="absolute inset-[12%] rounded-full border border-deep/10 dark:border-cream/10" />

        {/* Iconos en órbita */}
        <div className="absolute inset-0 animate-spin-slow">
          {ORBIT.map((Icon, i) => {
            const angle = (i / ORBIT.length) * Math.PI * 2
            return (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-deep/10 bg-paper text-deep/70 shadow-sm [animation:spin-slow_22s_linear_infinite_reverse] dark:border-cream/10 dark:bg-coal dark:text-cream/70">
                  <Icon size={18} />
                </span>
              </span>
            )
          })}
        </div>

        {/* Monograma central */}
        <div className="absolute inset-[26%] [container-type:inline-size]" style={{ transform: 'translateZ(40px)' }}>
          <div className="absolute inset-0 rounded-[30%] bg-deep/30 blur-3xl dark:bg-taupe/20" />
          <div
            className="relative grid h-full w-full place-items-center rounded-[30%] bg-deep font-extrabold text-cream shadow-[0_30px_80px_-20px_rgba(18,52,88,0.6)] dark:bg-cream dark:text-night"
            style={{ fontSize: '40cqw', letterSpacing: '-0.06em' }}
            aria-hidden="true"
          >
            DR
            <span className="absolute bottom-[24%] right-[17%] h-[5%] w-[13%] rounded-sm bg-taupe dark:bg-deep" />
          </div>
        </div>

        <div className="absolute -bottom-2 inset-x-0 flex justify-center" style={{ transform: 'translateZ(60px)' }}>
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-deep/10 bg-paper px-4 py-2 text-xs font-medium text-deep/75 shadow-sm dark:border-cream/10 dark:bg-coal dark:text-cream/75">
            <FiMapPin /> {t('hero.location')}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HeroSection() {
  const { t } = useTranslation()
  const { profile } = useGitHubProfile({ username: 'D13G0ARJ' })
  const canHover = useCanHover()

  // Spotlight que sigue al cursor (solo escritorio)
  const mx = useMotionValue(-400)
  const my = useMotionValue(-400)
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(18,52,88,0.10), transparent 70%)`
  const onMove = (e) => {
    if (!canHover) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  const stats = [
    { value: 3, suffix: '+', label: t('hero.stats.years') },
    { value: profile?.public_repos ?? null, suffix: '', label: t('hero.stats.repos') },
    { value: techCount, suffix: '+', label: t('hero.stats.tech') },
  ]

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pt-32"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -right-[10%] -top-[20%] h-[60vmax] w-[60vmax] animate-drift rounded-full bg-taupe/50 blur-[120px] dark:bg-deep/40" />
        <div className="absolute -bottom-[30%] -left-[15%] h-[45vmax] w-[45vmax] animate-drift rounded-full bg-deep/10 blur-[120px] [animation-delay:-9s] dark:bg-taupe/10" />
        {canHover && <motion.div className="absolute inset-0 dark:opacity-60" style={{ background: spotlight }} />}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10"
      >
        <div>
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/[0.08] px-3 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t('hero.available')}
          </motion.span>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-tightest text-deep sm:text-6xl lg:text-7xl dark:text-cream">
            <motion.span variants={item} className="block text-lg font-medium tracking-normal text-deep/60 sm:text-xl dark:text-cream/55">
              {t('hero.greeting')}
            </motion.span>
            <SplitWords text={t('hero.name')} className="mt-2 block" />
          </h1>

          <motion.p variants={item} className="mt-5 font-mono text-sm text-deep/80 sm:text-base dark:text-cream/75">
            <span className="text-deep/45 dark:text-taupe/70">&gt;_ </span>
            {t('hero.role')}
            <span className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-deep dark:bg-taupe" aria-hidden="true" />
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-deep/70 sm:text-lg dark:text-cream/65">
            {t('hero.lead')}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#contact" className="btn-primary group w-full sm:w-auto">
              {t('hero.cta.contact')}
              <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="/cv.pdf" download="Diego-Rodriguez-CV.pdf" className="btn-ghost group w-full sm:w-auto">
              <FiDownload className="transition-transform group-hover:translate-y-0.5" />
              {t('hero.cta.cv')}
            </a>
            <div className="flex items-center justify-center gap-2 pt-2 sm:pl-2 sm:pt-0">
              {SOCIALS.map(({ key, href, Icon, label }) => (
                <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="icon-btn">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-deep/10 border-t border-deep/10 pt-6 dark:divide-cream/10 dark:border-cream/10"
          >
            {stats.map((s) => (
              <div key={s.label} className="px-3 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-bold tracking-tight text-deep sm:text-3xl dark:text-cream">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-xs leading-snug text-deep/60 sm:text-sm dark:text-cream/55">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="order-first lg:order-none">
          <div className="mx-auto w-[220px] sm:w-[280px] lg:w-full">
            <Portrait />
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#projects"
        aria-label={t('hero.cta.projects')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-deep/50 md:flex dark:text-cream/45"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.4 } }}
      >
        {t('hero.scroll')}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <FiArrowDown />
        </motion.span>
      </motion.a>
    </section>
  )
}
