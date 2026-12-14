import { createContext, ReactNode, useContext, useState } from 'react'
import { recordRoute, useWorkLinks } from './Work/links'
import type { Project } from './portfolio'

type WindowType = 'help' | 'home' | 'note' | 'about' | 'work'
export type DesktopWindow = {
  id: number
  type: WindowType
  title: string
  content?: string
  defaultPosition: { x: number, y: number }
  width: string
  height?: string
  maximized?: boolean
  project?: Project
}

const home = { title: 'Welcome', defaultPosition: { x: 19, y: 21 }, width: '382px' }

function initialWindows(): DesktopWindow[] {
  return [{ type: 'home', id: 1, ...home }]
}

let nextId = 3

function useWindows(visible: boolean) {
  // Paint order doubles as the activation stack.
  const [windowsState, setWindows] = useState(initialWindows)
  const [portfolioKey, setPortfolioKey] = useState(0)
  const activeWindow = windowsState[windowsState.length - 1]

  useWorkLinks(visible, route => {
    const work = windowsState.find(w => w.type === 'work')
    if (route) openWindow('work', route.project)
    else if (work) handleCloseWindow(work.id)
  })

  function handleActiveWindow(id: number) {
    setWindows(stack => {
      const current = stack.find(w => w.id === id)
      if (!current || current === stack[stack.length - 1]) return stack
      return [...stack.filter(w => w !== current), current]
    })
  }

  function handleCloseWindow(id: number) {
    if (windowsState.some(w => w.id === id && w.type === 'work')) recordRoute(null)
    setWindows(stack => stack.filter(w => w.id !== id))
  }

  function addWindow(type: WindowType, project?: Project) {
    const id = nextId++
    setWindows(stack => {
      const offset = (stack.length % 8) * 12
      const defaults = {
        home,
        help: { title: 'Help', width: '325px', defaultPosition: { x: 82, y: 45 } },
        work: { title: 'Portfolio', width: '460px', height: '294px', defaultPosition: { x: 17, y: 12 } },
        about: { title: 'About Me', width: '375px', defaultPosition: { x: 38, y: 26 } },
        note: { title: 'My Note', width: '190px', height: '145px', content: '', defaultPosition: { x: 30 + offset, y: 18 + offset } },
      }
      return [...stack, { id, type, project, ...defaults[type] }]
    })
  }

  function openWindow(type: WindowType, project?: Project) {
    if (type === 'work') recordRoute({ project })
    const current = [...windowsState].reverse().find(w => w.type === type)
    if (!current) return addWindow(type, project)
    if (type === 'work') {
      setWindows(stack => [...stack.filter(w => w.id !== current.id), { ...current, project }])
    } else {
      handleActiveWindow(current.id)
    }
  }

  // The menu and welcome screen start a fresh view. Back keeps the current filters.
  function openPortfolio(project?: Project) {
    setPortfolioKey(key => key + 1)
    openWindow('work', project)
  }

  function toggleMaximize(id: number) {
    setWindows(stack => stack.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w))
  }

  function changeWindowValue(id: number, key: 'title' | 'content', value: string) {
    setWindows(stack => stack.map(w => w.id === id ? { ...w, [key]: value } : w))
  }

  function resetDesktop() {
    recordRoute(null)
    setWindows([{ ...initialWindows()[0], id: nextId++ }])
  }

  return { windowsState, activeWindow, portfolioKey, openPortfolio, handleActiveWindow, handleCloseWindow, addWindow, openWindow,
    changeWindowValue, toggleMaximize, resetDesktop }
}

const DesktopContext = createContext<ReturnType<typeof useWindows> | null>(null)

export function useDesktopContext() {
  const desktop = useContext(DesktopContext)
  if (!desktop) throw new Error('Missing DesktopProvider')
  return desktop
}

export function DesktopProvider({ children, visible }: { children: ReactNode, visible: boolean }) {
  return <DesktopContext.Provider value={useWindows(visible)}>{children}</DesktopContext.Provider>
}
