import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, subtitle, aside }) {
  return (
    <div className="mb-8 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">
          <span className="text-deep dark:text-taupe">{index}</span>
          <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-deep sm:text-4xl md:text-5xl dark:text-cream">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-deep/70 md:text-lg dark:text-cream/65">{subtitle}</p>
        )}
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  )
}
