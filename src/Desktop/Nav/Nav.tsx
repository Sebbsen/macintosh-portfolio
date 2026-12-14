import { useEffect, useRef, useState } from 'react'
import { projects, basche } from '../../portfolio'
import { useDesktopContext } from '../../DesktopContext'
import helpIcon from '../../icons/help-icon.svg'
import logo from '../../icons/apple-logo.svg'
import { NavDropdownItem, MenuItem } from './NavDropdownItem/NavDropdownItem'
import './Nav.scss'

type NavProps = { focus: boolean, toggleFocus: () => void }

export function Nav({ focus, toggleFocus }: NavProps) {
  const { activeWindow, windowsState, addWindow, openWindow, handleActiveWindow,
    handleCloseWindow, resetDesktop, toggleMaximize } = useDesktopContext()
  const [menu, setMenu] = useState('')
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!bar.current?.contains(event.target as Node)) setMenu('')
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  const menus: Record<string, MenuItem[]> = {
    Apple: [
      { text: 'Home', action: () => openWindow('home') },
      { text: 'About Me', action: () => openWindow('about') },
      { text: 'Using this Mac', action: () => openWindow('help') },
    ],
    File: [
      { text: 'New Note', action: () => addWindow('note') },
      { text: 'Close Window', disabled: !activeWindow, action: () => handleCloseWindow(activeWindow.id) },
    ],
    Window: [
      { text: activeWindow?.maximized ? 'Restore' : 'Maximize', disabled: !activeWindow,
        action: () => toggleMaximize(activeWindow.id) },
      { text: 'Reset Desktop', action: () => {
        if (!windowsState.some(w => w.type === 'note') || window.confirm('Reset desktop and discard notes?')) resetDesktop()
      } },
      ...windowsState.map(w => ({
        text: (w === activeWindow ? '✓ ' : '') + (w.title || 'Untitled'),
        action: () => handleActiveWindow(w.id),
      })),
    ],
    Portfolio: [
      { text: 'All work', action: () => openWindow('work') },
      ...projects.map(project => ({ text: project.name, action: () => openWindow('work', project) })),
      { text: basche.name + ' ↗', action: () => window.open(basche.url, '_blank', 'noopener,noreferrer') },
    ],
  }

  return <nav className="nav headline" ref={bar} aria-label="Mac menu"
    onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu('') }}>
    <div className="nav__section">
      {Object.entries(menus).map(([name, list]) =>
        <NavDropdownItem key={name} title={name} list={list} menu={menu} setMenu={setMenu}>
          {name === 'Apple' ? <img src={logo} alt="Apple" /> : name}
        </NavDropdownItem>
      )}
    </div>
    <div className="nav__section">
      <button className="button nav__item focus-toggle" aria-pressed={focus}
        onFocus={() => setMenu('')} onClick={toggleFocus}>
        {focus ? 'Exit focus' : 'Focus'}
      </button>
      <button className="button nav__item" aria-label="Help" onFocus={() => setMenu('')}
        onClick={() => openWindow('help')}>
        <img src={helpIcon} alt="" />
      </button>
    </div>
  </nav>
}
