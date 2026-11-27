/** Monograma "DR" usado como logo y como retrato en el hero. */
export default function Monogram({ size = 36, className = '' }) {
  return (
    <span
      className={
        'relative inline-grid shrink-0 place-items-center rounded-[28%] bg-deep font-extrabold text-cream dark:bg-cream dark:text-night ' +
        className
      }
      style={{ width: size, height: size, fontSize: size * 0.4, letterSpacing: '-0.06em' }}
      aria-hidden="true"
    >
      DR
      <span
        className="absolute rounded-sm bg-taupe dark:bg-deep"
        style={{ width: size * 0.13, height: size * 0.05, right: size * 0.17, bottom: size * 0.24 }}
      />
    </span>
  )
}
