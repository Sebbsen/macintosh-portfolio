import { useEffect, useRef, useState } from 'react'
import { profile, Project, skills, specialized } from '@/portfolio'
import apple from '@/icons/apple-logo.svg'
import system from '@/icons/system-icon.svg'
import { Start } from '../Work/Start'
import mac from './icons/mac.png'
import tools from './icons/skills.png'
import notes from './icons/notes.png'
import github from './icons/github.png'
import { recordRoute, useWorkLinks } from '../Work/links'
import { Work } from '../Work/Work'
import { Notes, useNotes } from './Notes'
import './MobileDesktop.scss'

const apps = { Portfolio: mac, Skills: tools, Notes: notes }
type Panel = keyof typeof apps | 'Help'
type Menu = 'Apple' | 'File' | 'View'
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
  const [home, setHome] = useState(true)
  const [project, select] = useState<Project>()
  const [panel, setPanel] = useState<Panel | null>('Portfolio')
  const [menu, setMenu] = useState<Menu | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [classic, setClassic] = useState(false)
  const notepad = useNotes()
  const bar = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLElement>(null)

  useWorkLinks(true, route => {
    setPanel('Portfolio')
    setHome(!route)
    select(route?.project)
    setMenu(null)
    window.scrollTo(0, 0)
  })

  function showWork(next?: Project) {
    recordRoute({ project: next })
    setHome(false)
    select(next)
    window.scrollTo(0, 0)
  }

  function open(next: Panel | null) {
    recordRoute(null)
    setHome(true)
    select(undefined)
    setPanel(next)
    setMenu(null)
    setExpanded(false)
    window.scrollTo(0, 0)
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
      else if (project) showWork()
      else if (panel === 'Portfolio' && !home) open('Portfolio')
      else {
        launcher.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()
        setPanel(null)
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, expanded, project, panel, home])

  function menuButton(label: Menu) {
    return (
      <button aria-expanded={menu === label} aria-label={label === 'Apple' ? 'Apple menu' : label}
        onClick={() => setMenu(menu === label ? null : label)}>
        {label === 'Apple' ? <span className="rainbow" style={{ WebkitMaskImage: `url(${apple})`, maskImage: `url(${apple})` }} /> : label}
      </button>
    )
  }

  function toggleSize() {
    setMenu(null)
    setExpanded(!expanded)
    window.scrollTo(0, 0)
  }

  return (
    <div className={`mobile-desktop${classic ? ' classic' : ''}${expanded ? ' expanded' : ''}`}>
      <header ref={bar} className="system-bar" onBlur={e => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null)
      }}>
        {menuButton('Apple')}
        {menuButton('File')}
        {menuButton('View')}
        <button onClick={() => open('Help')}>Help</button>
        <Clock />
        <button aria-label={panel ? 'Show desktop' : 'Open portfolio'} onClick={() => open(panel ? null : 'Portfolio')}>
          <img src={system} width="24" height="24" alt="" />
        </button>
        {menu && (
          <div className="system-menu" data-menu={menu}>
            {menu === 'Apple' && <>
              <button onClick={() => open('Portfolio')}>Portfolio</button>
              <button onClick={() => open('Skills')}>Skills</button>
              <button onClick={() => open('Notes')}>Notes</button>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(null)}>GitHub ↗</a>
            </>}
            {menu === 'File' && <>
              <button onClick={() => { notepad.add(); open('Notes') }}>New Note</button>
              <button disabled={!panel} onClick={() => open(null)}>Close Window</button>
            </>}
            {menu === 'View' && <>
              <button disabled={!panel} onClick={toggleSize}>{expanded ? 'Restore' : 'Zoom'} Window</button>
              <button onClick={() => { setClassic(!classic); setMenu(null) }}>
                {classic ? 'Lake' : 'Classic'} Wallpaper
              </button>
            </>}
          </div>
        )}
      </header>
      <main className="workspace">
        <nav ref={launcher} className="launcher" aria-label="Applications" hidden={expanded}>
          {(Object.keys(apps) as (keyof typeof apps)[]).map(name => (
            <button key={name} onClick={() => open(name)} aria-pressed={name === panel}>
              <img src={apps[name]} alt="" />
              <span>{name}</span>
            </button>
          ))}
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
            <img src={github} alt="" />
            <span>GitHub</span>
          </a>
        </nav>
        {panel && (
          <section className="mobile-window" aria-labelledby="window-name">
            <div className="title-bar">
              <button aria-label="Close window" onClick={() => open(null)}><span /></button>
              <h2 id="window-name" aria-live="polite">{panel}</h2>
              <button aria-label={expanded ? 'Restore window' : 'Zoom window'} onClick={toggleSize}><span /></button>
            </div>
            {panel === 'Portfolio' && (home
              ? <Start select={showWork} />
              : <Work project={project} select={showWork} />
            )}
            {panel === 'Skills' && <>
              {specialized && <div className="help-text"><h3>{profile.role}</h3><p>{profile.about}</p></div>}
              <ul className="skill-list">
                {skills.map(skill => <li key={skill}><img src={system} alt="" />{skill}</li>)}
              </ul>
            </>}
            {panel === 'Notes' && <Notes {...notepad} />}
            {panel === 'Help' && (
              <div className="help-text">
                <h3>Using this Mac</h3>
                <p>Tap an icon to open it. Tap a project to read its story. Links marked ↗ open in a new tab.</p>
                <p>The left square closes the window. The right one zooms in or out.</p>
                <p>Use File to create a note or View to change the wallpaper.</p>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  )
}
