import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '../../i18n/i18n'

/** Selector ES/EN segmentado con indicador deslizante. */
export default function LangToggle({ idPrefix = 'lang' }) {
  const { i18n, t } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'es'

  return (
    <div
      role="group"
      aria-label={t('toggles.lang')}
      className="relative flex h-11 items-center rounded-full border border-deep/10 p-1 dark:border-cream/10"
    >
      {['es', 'en'].map((lng) => {
        const active = current === lng
        return (
          <button
            key={lng}
            type="button"
            aria-pressed={active}
            onClick={() => !active && setLanguage(lng)}
            className={
              'relative z-10 h-9 min-w-[40px] rounded-full px-2 font-mono text-xs font-medium uppercase transition-colors ' +
              (active ? 'text-cream dark:text-night' : 'text-deep/60 hover:text-deep dark:text-cream/60 dark:hover:text-cream')
            }
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-pill`}
                className="absolute inset-0 -z-10 rounded-full bg-deep dark:bg-cream"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
            {lng}
          </button>
        )
      })}
    </div>
  )
}
