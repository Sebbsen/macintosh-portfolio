import { useEffect, useRef, useState } from 'react'
import { Project } from '@/portfolio'
import apple from '@/icons/apple-logo.svg'
import help from '@/icons/help-icon.svg'
import { MacIcon } from '../Desktop/MacIcon'
import { AboutMeContent } from '../Desktop/Windows/AboutMeContent/AboutMeContent'
import { Start } from '../Work/Start'
import { recordRoute, useWorkLinks } from '../Work/links'
import { Work } from '../Work/Work'
import { Notes, useNotes } from './Notes'
import './MobileDesktop.scss'

const apps = { Home: 'home', About: 'about', Notes: 'notes' } as const
const titles = { Home: 'Welcome', About: 'About Me', Notes: 'Notes', Portfolio: 'Portfolio', Help: 'Help' }
type Panel = keyof typeof titles
type Menu = 'Apple' | 'File' | 'Window'
const githubUrl = 'https://github.com/Sebbsen'

function Clock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const time = now.toTimeString().slice(0, 5)
  return <time dateTime={time}>{time}</time>
}

export function MobileDesktop() {
  const [panel, setPanel] = useState<Panel | null>('Home')
  const [project, select] = useState<Project>()
  const [menu, setMenu] = useState<Menu | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [lake, setLake] = useState(false)
  const notepad = useNotes()
  const bar = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLElement>(null)

  function display(next: Panel | null, item?: Project) {
    setPanel(next)
    select(item)
    setMenu(null)
    if (!next) setExpanded(false)
    window.scrollTo(0, 0)
  }

  useWorkLinks(true, route => display(route ? 'Portfolio' : 'Home', route?.project))

  function open(next: Panel | null, item?: Project) {
    recordRoute(next === 'Portfolio' ? { project: item } : null)
    display(next, item)
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!bar.current?.contains(event.target as Node)) setMenu(null)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (menu) {
        bar.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
        setMenu(null)
      } else if (expanded) setExpanded(false)
      else if (project) open('Portfolio')
      else if (panel === 'Portfolio') open('Home')
      else {
        launcher.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()
        open(null)
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, expanded, project, panel])

  function menuButton(label: Menu) {
    return (
      <button aria-expanded={menu === label} aria-label={label === 'Apple' ? 'Apple menu' : label}
        onClick={() => setMenu(menu === label ? null : label)}>
        {label === 'Apple' ? <img src={apple} width="18" height="22" alt="" /> : label}
      </button>
    )
  }

  function toggleSize() {
    setMenu(null)
    setExpanded(!expanded)
    window.scrollTo(0, 0)
  }

  return (
    <div className={`mobile-desktop${lake ? ' lake' : ''}${expanded ? ' expanded' : ''}`}>
      <header ref={bar} className="system-bar" onBlur={e => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null)
      }}>
        {menuButton('Apple')}
        {menuButton('File')}
        {menuButton('Window')}
        <button aria-pressed={panel === 'Portfolio'} onClick={() => open('Portfolio')}>Portfolio</button>
        <Clock />
        <button aria-label="Help" onClick={() => open('Help')}><img src={help} width="24" height="24" alt="" /></button>
        {menu && (
          <div className="system-menu" data-menu={menu}>
            {menu === 'Apple' && <>
              <button onClick={() => open('Home')}>Home</button>
              <button onClick={() => open('About')}>About Me</button>
              <button onClick={() => open('Help')}>Using this Mac</button>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(null)}>GitHub ↗</a>
            </>}
            {menu === 'File' && <>
              <button onClick={() => { notepad.add(); open('Notes') }}>New Note</button>
              <button disabled={!panel} onClick={() => open(null)}>Close Window</button>
            </>}
            {menu === 'Window' && <>
              <button disabled={!panel} onClick={toggleSize}>{expanded ? 'Restore' : 'Zoom'} Window</button>
              <button onClick={() => open('Home')}>Welcome</button>
              <button onClick={() => open('About')}>About Me</button>
              <button onClick={() => open('Notes')}>Notes</button>
              <button onClick={() => { setLake(!lake); setMenu(null) }}>
                {lake ? 'Classic' : 'Lake'} Wallpaper
              </button>
            </>}
          </div>
        )}
      </header>
      <main className="workspace">
        <nav ref={launcher} className="launcher" aria-label="Applications" hidden={expanded}>
          {(Object.keys(apps) as (keyof typeof apps)[]).map(name => (
            <button key={name} onClick={() => open(name)} aria-pressed={name === panel}>
              <MacIcon name={apps[name]} />
              <span>{name}</span>
            </button>
          ))}
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
            <MacIcon name="github" />
            <span>GitHub</span>
          </a>
        </nav>
        {panel && (
          <section className="mobile-window" aria-labelledby="window-name">
            <div className="title-bar">
              <button aria-label="Close window" onClick={() => open(null)}><span /></button>
              <h2 id="window-name" aria-live="polite">{titles[panel]}</h2>
              <button aria-label={expanded ? 'Restore window' : 'Zoom window'} onClick={toggleSize}><span /></button>
            </div>
            {panel === 'Home' && <Start select={item => open('Portfolio', item)} />}
            {panel === 'Portfolio' && <Work compact project={project} select={item => open('Portfolio', item)} />}
            {panel === 'About' && <AboutMeContent />}
            {panel === 'Notes' && <Notes {...notepad} />}
            {panel === 'Help' && (
              <div className="help-text">
                <h3>Using this Mac</h3>
                <p>Tap About for my background and skills. Tap Portfolio to browse more projects. Tap a picture, then Actual size to explore the details.</p>
                <p>The left square closes the window. The right one zooms in or out. Use Window to switch apps or change the wallpaper.</p>
                <p>Use File to create a note. Links marked ↗ open in a new tab.</p>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
