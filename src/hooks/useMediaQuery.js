import { useSyncExternalStore } from 'react'

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', cb)
      return () => mql.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Dispositivo con puntero fino y hover real (escritorio). */
export function useCanHover() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
