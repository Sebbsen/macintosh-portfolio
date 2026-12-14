import { useEffect, useRef } from 'react'
import { Project, projects } from '../portfolio'

type Route = { project?: Project } | null

export function workLink(project?: Project) {
  const url = new URL(location.pathname, location.origin)
  url.hash = project ? 'work/' + project.id : 'work'
  return url.href
}

function currentRoute(): Route {
  if (location.hash === '#work') return {}
  const project = projects.find(item => location.hash === '#work/' + item.id)
  return project ? { project } : null
}

// Explicit selections already update the window. Only replay external navigation.
export function recordRoute(route: Route) {
  if (!route && !currentRoute()) return
  const hash = route ? new URL(workLink(route.project)).hash : ''
  if (location.hash !== hash) history.pushState(null, '', location.pathname + location.search + hash)
}

export function useWorkLinks(visible: boolean, visit: (route: Route) => void) {
  const latest = useRef(visit)
  latest.current = visit

  useEffect(() => {
    if (!visible) return
    const update = () => latest.current(currentRoute())
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [visible])
}
