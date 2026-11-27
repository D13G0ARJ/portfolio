import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function ExperienceSection() {
  const { t } = useTranslation()
  const items = t('experience.items', { returnObjects: true })
  const list = Array.isArray(items) ? items : []

  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" className="border-y border-deep/10 bg-paper/60 py-16 md:py-32 dark:border-cream/10 dark:bg-coal/40">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow={t('experience.eyebrow')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <ol ref={trackRef} className="relative ml-2 md:ml-0">
          {/* Línea base + línea que se dibuja con el scroll */}
          <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-deep/10 md:left-[200px] dark:bg-cream/10" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-2 left-0 top-2 w-px origin-top bg-deep md:left-[200px] dark:bg-taupe"
            style={{ scaleY: draw }}
          />

          {list.map((item, idx) => (
            <li key={`${item.company}-${idx}`} className="relative pb-10 pl-7 md:pb-14 last:pb-0 md:grid md:grid-cols-[200px_1fr] md:pl-0">
              {/* Punto */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border-2 border-deep bg-cream md:left-[200px] dark:border-taupe dark:bg-night"
              >
                {item.current && <span className="h-1.5 w-1.5 animate-ping rounded-full bg-deep dark:bg-taupe" />}
              </span>

              <Reveal className="mb-3 md:mb-0 md:pr-10 md:text-right">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-deep/60 dark:text-cream/55">
                  {item.date}
                </p>
                {item.current && (
                  <span className="mt-2 inline-block rounded-full bg-deep px-2.5 py-0.5 text-[11px] font-semibold text-cream dark:bg-taupe dark:text-night">
                    {t('experience.now')}
                  </span>
                )}
              </Reveal>

              <Reveal delay={0.08} className="md:pl-10">
                <h3 className="text-xl font-bold tracking-tight text-deep md:text-2xl dark:text-cream">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-deep/70 dark:text-cream/65">
                  {item.company}
                  <span className="text-deep/40 dark:text-cream/35"> · {item.place}</span>
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-deep/75 dark:text-cream/70">{item.description}</p>

                {Array.isArray(item.bullets) && item.bullets.length > 0 && (
                  <ul className="mt-4 max-w-2xl space-y-3">
                    {item.bullets.map((b) => {
                      const [head, ...tail] = b.split(':')
                      return (
                        <li key={b} className="relative pl-5 text-sm leading-relaxed text-deep/70 dark:text-cream/65">
                          <span aria-hidden="true" className="absolute left-0 top-[0.6em] h-1 w-2.5 rounded-full bg-deep/30 dark:bg-taupe/50" />
                          {tail.length ? (
                            <>
                              <strong className="font-semibold text-deep dark:text-cream">{head}:</strong>
                              {tail.join(':')}
                            </>
                          ) : (
                            b
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}

                <ul className="mt-5 flex flex-wrap gap-2">
                  {(item.tags || []).map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
