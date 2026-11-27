import { useEffect, useMemo, useState } from 'react'

const TTL_MS = 60 * 60 * 1000 // 1h

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function readCache(key) {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(key) || 'null')
    if (parsed && Date.now() - parsed.ts < TTL_MS && Array.isArray(parsed.data)) return parsed.data
  } catch {
    // ignore
  }
  return null
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }))
  } catch {
    // ignore
  }
}

/**
 * Repos públicos recientes, sin los ya destacados, sin forks poco relevantes
 * y sin repos sin descripción (salvo los forzados).
 */
export function useGitHubProjects({ username = 'D13G0ARJ', excludeUrls = [], forceIncludeNames = [] } = {}) {
  const cacheKey = `gh_repos:${username}`
  const [state, setState] = useState(() => {
    const cached = readCache(cacheKey)
    return { list: cached ?? [], loading: !cached, error: null }
  })

  useEffect(() => {
    if (readCache(cacheKey)) return
    let cancelled = false

    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated&direction=desc`, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        const list = Array.isArray(data) ? data : []
        writeCache(cacheKey, list)
        setState({ list, loading: false, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ list: [], loading: false, error })
      })

    return () => {
      cancelled = true
    }
  }, [cacheKey, username])

  // Claves primitivas para no recalcular por arrays nuevos en cada render
  const excludeKey = excludeUrls.filter(Boolean).join('|')
  const forceKey = forceIncludeNames.map((n) => String(n).toLowerCase()).join('|')

  const repos = useMemo(() => {
    const exclude = new Set(excludeKey.split('|').filter(Boolean))
    const forced = new Set(forceKey.split('|').filter(Boolean))
    return state.list
      .filter((r) => {
        if (!r || exclude.has(r.html_url)) return false
        if (forced.has(String(r.name || '').toLowerCase())) return true
        if (!hasText(r.description)) return false
        if (r.fork && (r.stargazers_count || 0) <= 2) return false
        return true
      })
      .sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0))
  }, [state.list, excludeKey, forceKey])

  return { repos, loading: state.loading, error: state.error }
}
