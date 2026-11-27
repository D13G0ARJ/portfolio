import {
  SiAngular,
  SiDocker,
  SiGit,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPlesk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'

const TECH = [
  { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
  { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
  { name: 'Angular', Icon: SiAngular, color: '#DD0031' },
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Python', Icon: SiPython, color: '#3776AB' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'Linux', Icon: SiLinux, color: '#FCC624' },
  { name: 'Plesk', Icon: SiPlesk, color: '#52BBE6' },
]

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14" aria-hidden={hidden || undefined}>
      {TECH.map(({ name, Icon, color }) => (
        <li key={name} className="group/icon flex items-center gap-3" title={name}>
          <Icon
            className="h-8 w-8 text-deep/35 transition-colors duration-300 group-hover/icon:text-[var(--c)] md:h-9 md:w-9 dark:text-cream/30"
            style={{ '--c': color }}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-sm font-semibold text-deep/40 transition-colors group-hover/icon:text-deep dark:text-cream/35 dark:group-hover/icon:text-cream">
            {name}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function TechMarquee() {
  return (
    <div className="mask-fade-x group overflow-hidden py-2">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
