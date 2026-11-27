import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiBarChart2, FiCode, FiDatabase, FiLayers, FiMonitor } from 'react-icons/fi'
import { skillsCategories } from '../data/skills'
import { EASE } from '../lib/motion'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import TechMarquee from './TechMarquee'

const ICONS = {
  languages: FiCode,
  frameworks: FiLayers,
  web: FiMonitor,
  dbDevops: FiDatabase,
  data: FiBarChart2,
}

export default function SkillsSection() {
  const { t } = useTranslation()

  return (
    <section id="stack" className="py-16 md:py-32">
      <div className="container-x">
        <SectionHeading index="03" eyebrow={t('stack.eyebrow')} title={t('stack.title')} subtitle={t('stack.subtitle')} />
      </div>

      <Reveal className="mb-14">
        <TechMarquee />
      </Reveal>

      <div className="container-x">
        <dl className="divide-y divide-deep/10 border-y border-deep/10 dark:divide-cream/10 dark:border-cream/10">
          {skillsCategories.map((cat, idx) => {
            const Icon = ICONS[cat.key]
            return (
              <Reveal
                key={cat.key}
                delay={idx * 0.05}
                className="grid gap-4 py-6 md:grid-cols-[260px_1fr] md:items-center md:gap-8"
              >
                <dt className="flex items-center gap-3 text-sm font-semibold text-deep dark:text-cream">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-deep/10 text-deep/70 dark:border-cream/10 dark:text-cream/70">
                    {Icon && <Icon size={16} />}
                  </span>
                  {t(`stack.${cat.key}`)}
                </dt>
                <dd>
                  <motion.ul
                    className="flex flex-wrap gap-2"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                  >
                    {cat.items.map((skill) => (
                      <motion.li
                        key={skill.name}
                        variants={{
                          hidden: { opacity: 0, y: 8 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
                        }}
                        className={
                          skill.core
                            ? 'inline-flex items-center rounded-full bg-deep px-3 py-1 text-xs font-semibold text-cream dark:bg-cream dark:text-night'
                            : 'chip'
                        }
                      >
                        {skill.name}
                      </motion.li>
                    ))}
                  </motion.ul>
                </dd>
              </Reveal>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
