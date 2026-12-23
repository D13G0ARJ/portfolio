import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { FiArrowUpRight, FiDownload, FiExternalLink, FiGithub, FiStar } from 'react-icons/fi'
import { featuredProjects, forcedRepoNames, repoOverrides, repoPriority } from '../data/projects'
import { useGitHubProjects } from '../hooks/useGitHubProjects'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'
import ArchitectureDiagram from './ArchitectureDiagram'

const USERNAME = 'D13G0ARJ'

function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value[lang] ?? value.es ?? value.en ?? ''
  return value ?? ''
}

function formatRepoTitle(name) {
  return String(name || '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** Portada generada: código del proyecto sobre retícula, sin necesidad de capturas. */
function Cover({ code, index, highlights, large }) {
  return (
    <div
      className={
        'relative isolate flex flex-col justify-between overflow-hidden rounded-xl bg-deep p-5 text-cream dark:bg-[#0E2A47] ' +
        (large ? 'min-h-[190px] md:min-h-full md:p-7' : 'min-h-[160px]')
      }
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(241,239,236,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(241,239,236,0.08)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-taupe/30 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
        <span>/{String(index).padStart(2, '0')}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/50" />
        </span>
      </div>
      <div
        aria-hidden="true"
        className={
          'font-extrabold leading-none tracking-tightest text-cream/95 transition-transform duration-500 group-hover:-translate-y-1 ' +
          (large ? 'text-6xl md:text-8xl' : 'text-5xl md:text-6xl')
        }
      >
        {code}
      </div>
      <ul className="flex flex-wrap gap-2">
        {highlights.map((h) => (
          <li key={h} className="rounded-full border border-cream/20 bg-cream/[0.06] px-2.5 py-1 text-[11px] font-medium text-cream/85">
            {h}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Captura real del proyecto dentro de un marco tipo ventana. */
function Shot({ src, alt, index }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-deep/10 bg-deep dark:border-cream/10 dark:bg-[#0E2A47]">
      <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
        <span>/{String(index).padStart(2, '0')}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/50" />
        </span>
      </div>
      <div className="overflow-hidden">
        <img
          src={src}
          alt={alt}
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    </figure>
  )
}

function FeaturedCard({ project, index, lang, t, large }) {
  const highlights = pick(project.highlights, lang) || []
  const image = pick(project.image, lang)
  const title = pick(project.title, lang)
  const shotAlt = `${t('projects.screenshot')}: ${title}`
  return (
    <TiltCard max={large ? 3 : 5} className="rounded-2xl">
      <article
        className={
          'surface flex h-full flex-col gap-5 p-3 transition-[border-color,box-shadow] duration-300 hover:border-deep/25 hover:shadow-[0_30px_60px_-30px_rgba(18,52,88,0.35)] dark:hover:border-cream/25 ' +
          (large ? 'md:grid md:grid-cols-[1fr_1.15fr] md:gap-8' : '')
        }
      >
        {project.diagram ? (
          <ArchitectureDiagram index={index} />
        ) : image ? (
          <Shot src={image} alt={shotAlt} index={index} />
        ) : (
          <Cover code={project.code} index={index} highlights={highlights} large={large} />
        )}

        <div className={'flex flex-1 flex-col px-2 pb-3 ' + (large ? 'md:py-4 md:pr-4' : '')}>
          <span className="eyebrow">{pick(project.kicker, lang)}</span>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-deep md:text-3xl dark:text-cream">
            {title}
          </h3>
          {image && highlights.length > 0 && (
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-deep/55 dark:text-cream/50">
              {highlights.join(' · ')}
            </p>
          )}

          <div className="mt-4 rounded-xl border-l-2 border-deep/30 bg-deep/[0.03] px-4 py-3 dark:border-taupe/40 dark:bg-cream/[0.03]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-deep/50 dark:text-cream/45">
              {t('projects.problem')}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-deep/80 dark:text-cream/75">{pick(project.problem, lang)}</p>
          </div>

          <p className="mt-4 hidden text-sm leading-relaxed text-deep/70 sm:block dark:text-cream/65">{pick(project.description, lang)}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.topics.map((topic) => (
              <li key={topic} className="chip">
                {topic}
              </li>
            ))}
          </ul>

          {project.diagram && image && (
            <div className="mt-6">
              <Shot src={image} alt={shotAlt} index={index} />
            </div>
          )}

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.html_url ? (
              <a href={project.html_url} target="_blank" rel="noreferrer" className="btn-primary group/btn !min-h-[42px]">
                <FiGithub />
                {t('projects.viewCode')}
                <FiArrowUpRight className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            ) : (
              <span className="chip">{t('projects.privateRepo')}</span>
            )}
            {project.download && (
              <a href={project.download} target="_blank" rel="noreferrer" className="btn-ghost !min-h-[42px]">
                <FiDownload />
                {t('projects.download')}
              </a>
            )}
            {project.homepage && (
              <a href={project.homepage} target="_blank" rel="noreferrer" className="btn-ghost !min-h-[42px]">
                <FiExternalLink />
                {t('projects.demo')}
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  )
}

function RepoCard({ repo, lang, t }) {
  const override = repoOverrides[(repo.name || '').toLowerCase()]
  const description = pick(override?.description, lang) || repo.description || ''
  const topics = (override?.topics ?? (repo.topics?.length ? repo.topics : [repo.language])).filter(Boolean).slice(0, 4)

  let updated = ''
  try {
    updated = new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(new Date(repo.updated_at))
  } catch {
    // ignore
  }

  return (
    <a
      href={repo.homepage || repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="surface group flex h-full flex-col p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-deep/25 hover:shadow-[0_20px_40px_-24px_rgba(18,52,88,0.35)] active:scale-[0.99] dark:hover:border-cream/25"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-base font-semibold tracking-tight text-deep dark:text-cream">
          {pick(override?.title, lang) || formatRepoTitle(repo.name)}
        </h4>
        <FiArrowUpRight
          className="mt-1 shrink-0 text-deep/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-deep dark:text-cream/40 dark:group-hover:text-cream"
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-deep/65 dark:text-cream/60">{description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {topics.map((topic) => (
          <span key={topic} className="chip !px-2.5 !py-0.5 !text-[11px]">
            {topic}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4 border-t border-deep/10 pt-3 text-xs text-deep/50 dark:border-cream/10 dark:text-cream/45">
        {updated && (
          <span>
            {t('projects.updated')} {updated}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1">
            <FiStar /> {repo.stargazers_count}
          </span>
        )}
      </div>
    </a>
  )
}

export default function ProjectsSection() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language?.startsWith('en') ? 'en' : 'es'

  const excludeUrls = useMemo(() => featuredProjects.map((p) => p.html_url), [])
  const { repos, loading, error } = useGitHubProjects({
    username: USERNAME,
    excludeUrls,
    forceIncludeNames: forcedRepoNames,
  })

  // Repos priorizados primero; el resto conserva el orden por fecha
  const ordered = useMemo(() => {
    const priority = repoPriority.map((n) => n.toLowerCase())
    const rank = (r) => {
      const i = priority.indexOf(String(r.name || '').toLowerCase())
      return i === -1 ? priority.length : i
    }
    return [...repos].sort((a, b) => rank(a) - rank(b))
  }, [repos])

  const [first, ...rest] = featuredProjects

  return (
    <section id="projects" className="py-16 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="grid gap-6">
          <Reveal>
            <FeaturedCard project={first} index={1} lang={lang} t={t} large />
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1} className="h-full">
                <FeaturedCard project={p} index={i + 2} lang={lang} t={t} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mb-6 mt-14 flex md:mt-20 items-end justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tight text-deep md:text-2xl dark:text-cream">{t('projects.otherSection')}</h3>
          <a
            href={`https://github.com/${USERNAME}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="link-underline flex items-center gap-1 text-sm font-medium text-deep/70 hover:text-deep dark:text-cream/65 dark:hover:text-cream"
          >
            {t('projects.allRepos')} <FiArrowUpRight />
          </a>
        </Reveal>

        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label={t('projects.loading')}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="surface h-48 animate-pulse p-5">
                <div className="h-4 w-1/2 rounded bg-deep/10 dark:bg-cream/10" />
                <div className="mt-4 h-3 w-full rounded bg-deep/[0.07] dark:bg-cream/[0.07]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-deep/[0.07] dark:bg-cream/[0.07]" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <p role="alert" className="surface p-5 text-sm text-deep/70 dark:text-cream/65">
            {t('projects.error')}
          </p>
        )}

        {!loading && !error && repos.length === 0 && (
          <p className="text-sm text-deep/60 dark:text-cream/55">{t('projects.empty')}</p>
        )}

        {!loading && ordered.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ordered.slice(0, 6).map((repo, i) => (
              <Reveal key={repo.id} delay={(i % 3) * 0.08} className={'h-full' + (i >= 3 ? ' hidden sm:block' : '')}>
                <RepoCard repo={repo} lang={lang} t={t} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
