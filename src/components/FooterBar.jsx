import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiMail } from 'react-icons/fi'
import { EMAIL, SOCIALS } from '../data/socials'
import Monogram from './ui/Monogram'
import Reveal from './ui/Reveal'

function ContactSection() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-deep py-16 text-cream md:py-32 dark:bg-[#0A1D33]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(241,239,236,0.25)_1px,transparent_1px)] [background-size:22px_22px] mask-fade-b" />
        <div className="absolute -right-32 top-0 h-[480px] w-[480px] animate-drift rounded-full bg-taupe/25 blur-[120px]" />
      </div>

      <div className="container-x">
        <Reveal>
          <span className="eyebrow !text-cream/60">
            <span className="text-taupe">05</span>
            <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
            {t('contact.eyebrow')}
          </span>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tightest sm:text-5xl md:text-7xl">
            {t('contact.title')}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70 md:text-lg">{t('contact.subtitle')}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-col gap-4 md:flex-row md:items-center">
          <a
            href={`mailto:${EMAIL}`}
            className="btn group w-full bg-cream text-deep hover:-translate-y-0.5 hover:bg-white md:w-auto md:!min-h-[56px] md:px-7 md:text-base"
          >
            <FiMail />
            {t('contact.email')}
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={copy}
            className="btn w-full border border-cream/20 font-mono !font-medium text-cream/85 hover:border-cream/50 hover:text-cream md:w-auto md:!min-h-[56px]"
            aria-live="polite"
          >
            <motion.span key={copied ? 'ok' : 'copy'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              {copied ? <FiCheck /> : <FiCopy />}
            </motion.span>
            {copied ? t('contact.copied') : EMAIL}
          </button>

          <div className="flex justify-center gap-2 md:ml-2">
            {SOCIALS.map(({ key, href, Icon, label }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="grid h-12 w-12 place-items-center rounded-full border border-cream/20 text-cream/80 transition hover:-translate-y-0.5 hover:border-cream/50 hover:text-cream active:scale-95"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function FooterBar() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <>
      <ContactSection />
      <footer className="border-t border-cream/10 bg-deep text-cream/60 dark:bg-[#0A1D33]">
        <div className="container-x flex flex-col items-center gap-4 py-8 text-sm sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram size={28} className="!bg-cream !text-deep" />
            <span>
              © {year} {t('footer.rights')}
            </span>
          </div>
          <span className="hidden text-cream/40 lg:inline">{t('footer.built')}</span>
          <a href="#home" className="flex min-h-[44px] items-center gap-2 font-medium text-cream/70 transition-colors hover:text-cream">
            {t('footer.top')}
            <FiArrowUp />
          </a>
        </div>
      </footer>
    </>
  )
}
