import { useState } from 'react'
import { useDesktopContext } from '../DesktopContext'
import { MacIcon } from './MacIcon'

export function Shortcuts() {
  const { openWindow } = useDesktopContext()
  const [selected, select] = useState('')
  const apps = [
    { id: 'home', title: 'Home', open: () => openWindow('home') },
    { id: 'about', title: 'About', open: () => openWindow('about') },
    { id: 'note', title: 'Notes', open: () => openWindow('note') },
    { id: 'github', title: 'GitHub', open: () => window.open('https://github.com/Sebbsen', '_blank', 'noopener,noreferrer') },
  ] as const

  return <nav className="shortcuts" aria-label="Applications" onBlur={() => select('')}>
    {apps.map(app =>
      <button key={app.id} aria-pressed={selected === app.id} title={'Double-click to open ' + app.title}
        onClick={event => {
          if (event.detail === 1) select(app.id)
          else if (event.detail <= 2) { select(''); app.open() }
        }}>
        <MacIcon name={app.id === 'note' ? 'notes' : app.id} />
        <span>{app.title}</span>
      </button>
    )}
  </nav>
}
