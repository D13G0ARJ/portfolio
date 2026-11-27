import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiGlobe, FiLayers, FiShield, FiTrendingUp } from 'react-icons/fi'
import { EASE } from '../lib/motion'
import SectionHeading from './ui/SectionHeading'

const CARDS = [
  { key: 'architecture', Icon: FiLayers },
  { key: 'ops', Icon: FiShield },
  { key: 'async', Icon: FiGlobe },
  { key: 'business', Icon: FiTrendingUp },
]

export default function ValueProposition() {
  const { t } = useTranslation()

  return (
    <section id="about" className="border-t border-deep/10 bg-paper/60 py-16 md:py-32 dark:border-cream/10 dark:bg-coal/40">
      <div className="container-x">
        <SectionHeading index="04" eyebrow={t('about.eyebrow')} title={t('about.title')} subtitle={t('about.subtitle')} />

        <motion.ul
          className="grid gap-px overflow-hidden rounded-2xl border border-deep/10 bg-deep/10 sm:grid-cols-2 lg:grid-cols-4 dark:border-cream/10 dark:bg-cream/10"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {CARDS.map(({ key, Icon }, i) => (
            <motion.li
              key={key}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
              }}
              className="group relative grid grid-cols-[auto_1fr] gap-x-4 bg-cream p-5 transition-colors sm:block sm:p-7 duration-300 hover:bg-paper dark:bg-night dark:hover:bg-coal"
            >
              <div className="row-span-2 flex items-start justify-between sm:items-center">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-deep text-cream transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-cream dark:text-night">
                  <Icon size={20} />
                </span>
                <span className="hidden font-mono text-xs text-deep/35 sm:inline dark:text-cream/30">0{i + 1}</span>
              </div>
              <h3 className="text-base sm:mt-8 sm:text-lg font-bold tracking-tight text-deep dark:text-cream">
                {t(`about.cards.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm sm:mt-3 leading-relaxed text-deep/65 dark:text-cream/60">{t(`about.cards.${key}.text`)}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
