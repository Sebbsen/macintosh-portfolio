import { createContext, ReactNode, useContext, useState } from 'react'
import type { Project } from './portfolio'

type WindowType = 'note' | 'about' | 'work'
type DesktopWindow = {
  id: number
  type: WindowType
  title: string
  content?: string
  defaultPosition: { x: number, y: number }
  width: string
  height?: string
  project?: Project
}

function initialWindows(): DesktopWindow[] {
  return [
    { type: 'note', id: 1, title: 'Note - Todos', content: '- <s>Add DragDrop</s> <br />- <s>Add Note</s> <br />- <s>Add About Me</s> <br />- Implement game <br />- Add 3D model <br />- Safe state local',
      defaultPosition: { x: 31, y: 24 }, width: '190px', height: '145px' },
    { type: 'about', id: 2, title: 'About Me', defaultPosition: { x: 95, y: 95 }, width: '375px' },
  ]
}

let nextId = 3

function useWindows() {
  // Paint order doubles as the activation stack.
  const [windowsState, setWindows] = useState(initialWindows)
  const activeWindow = windowsState[windowsState.length - 1]

  function handleActiveWindow(id: number) {
    setWindows(stack => {
      const current = stack.find(w => w.id === id)
      if (!current || current === stack[stack.length - 1]) return stack
      return [...stack.filter(w => w !== current), current]
    })
  }

  function handleCloseWindow(id: number) {
    setWindows(stack => stack.filter(w => w.id !== id))
  }

  function addWindow(type: WindowType, project?: Project) {
    const id = nextId++
    setWindows(stack => {
      const offset = (stack.length % 8) * 12
      const defaults = {
        work: { title: 'Portfolio', width: '460px', height: '294px', defaultPosition: { x: 17, y: 12 } },
        about: { title: 'About Me', width: '375px', defaultPosition: { x: 60, y: 50 } },
        note: { title: 'My Note', width: '190px', height: '145px', content: '', defaultPosition: { x: 30 + offset, y: 18 + offset } },
      }
      return [...stack, { id, type, project, ...defaults[type] }]
    })
  }

  function openWindow(type: WindowType, project?: Project) {
    const current = [...windowsState].reverse().find(w => w.type === type)
    if (!current) return addWindow(type, project)
    if (type === 'work') {
      setWindows(stack => [...stack.filter(w => w.id !== current.id), { ...current, project }])
    } else {
      handleActiveWindow(current.id)
    }
  }

  function changeWindowValue(id: number, key: 'title' | 'content', value: string) {
    setWindows(stack => stack.map(w => w.id === id ? { ...w, [key]: value } : w))
  }

  return { windowsState, activeWindow, handleActiveWindow, handleCloseWindow, addWindow, openWindow,
    changeWindowValue, resetDesktop: () => setWindows(initialWindows()) }
}

const DesktopContext = createContext<ReturnType<typeof useWindows> | null>(null)

export function useDesktopContext() {
  const desktop = useContext(DesktopContext)
  if (!desktop) throw new Error('Missing DesktopProvider')
  return desktop
}

export function DesktopProvider({ children }: { children: ReactNode }) {
  return <DesktopContext.Provider value={useWindows()}>{children}</DesktopContext.Provider>
}
