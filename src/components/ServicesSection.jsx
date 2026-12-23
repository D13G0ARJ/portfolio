import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowUpRight, FiCheck, FiCpu, FiLayout, FiMonitor, FiTool } from 'react-icons/fi'
import { EASE } from '../lib/motion'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const SERVICES = [
  { key: 'custom', Icon: FiLayout },
  { key: 'maintenance', Icon: FiTool },
  { key: 'apps', Icon: FiMonitor },
  { key: 'integrations', Icon: FiCpu },
]

export default function ServicesSection() {
  const { t } = useTranslation()

  return (
    <section id="services" className="border-t border-deep/10 bg-paper/60 py-16 md:py-32 dark:border-cream/10 dark:bg-coal/40">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <motion.ul
          className="grid gap-4 md:grid-cols-2 md:gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {SERVICES.map(({ key, Icon }, i) => {
            const points = t(`services.items.${key}.points`, { returnObjects: true })
            const stack = t(`services.items.${key}.stack`, { returnObjects: true })
            return (
              <motion.li
                key={key}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                }}
                className="surface group flex h-full flex-col p-6 transition-[border-color,box-shadow] duration-300 hover:border-deep/25 hover:shadow-[0_30px_60px_-30px_rgba(18,52,88,0.35)] md:p-8 dark:hover:border-cream/25"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-deep text-cream transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-cream dark:text-night">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-xs text-deep/35 dark:text-cream/30">0{i + 1}</span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-deep md:text-2xl dark:text-cream">
                  {t(`services.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/70 dark:text-cream/65">
                  {t(`services.items.${key}.text`)}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {Array.isArray(points) &&
                    points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-deep/80 dark:text-cream/75">
                        <FiCheck className="mt-1 shrink-0 text-deep dark:text-taupe" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                </ul>

                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {Array.isArray(stack) &&
                    stack.map((tech) => (
                      <li key={tech} className="chip !px-2.5 !py-0.5 !text-[11px]">
                        {tech}
                      </li>
                    ))}
                </ul>
              </motion.li>
            )
          })}
        </motion.ul>

        <Reveal className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-deep/10 bg-cream p-6 sm:flex-row sm:items-center sm:justify-between md:mt-10 md:p-8 dark:border-cream/10 dark:bg-night">
          <div>
            <p className="text-lg font-bold tracking-tight text-deep dark:text-cream">{t('services.cta.title')}</p>
            <p className="mt-1 text-sm leading-relaxed text-deep/65 dark:text-cream/60">{t('services.cta.text')}</p>
          </div>
          <a href="#contact" className="btn-primary group shrink-0">
            {t('services.cta.button')}
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
