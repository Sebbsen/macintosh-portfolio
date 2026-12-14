import { useEffect, useRef, useState } from 'react'
import { projects, skills } from '@/portfolio'
import apple from '@/icons/apple-logo.svg'
import system from '@/icons/system-icon.svg'
import portrait from '@/images/sebastian-gremm-profil.png'
import mac from './icons/mac.png'
import tools from './icons/skills.png'
import notes from './icons/notes.png'
import github from './icons/github.png'
import alcina from './icons/alcina.png'
import bette from './icons/bette.png'
import audi from './icons/audi.png'
import basche from './icons/basche.png'
import { Notes, useNotes } from './Notes'
import './MobileDesktop.scss'

const apps = { Portfolio: mac, Skills: tools, Notes: notes }
type Panel = keyof typeof apps | 'Help'
type Menu = 'Apple' | 'File' | 'View'
const projectIcons = { alcina, bette, audi, basche }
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

function Portfolio() {
  return (
    <>
      <div className="profile">
        <img src={portrait} width="74" height="74" alt="" />
        <div>
          <h1>Sebastian Gremm</h1>
          <p>Frontend Developer<br />since 2019</p>
        </div>
      </div>
      <div className="work-heading">
        <h2>Selected Work</h2>
        <span>{projects.length} items</span>
      </div>
      <ul className="project-list">
        {projects.map(({ id, name, url, agency }) => (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name}${agency ? ' (' + agency + ')' : ''}, opens in a new tab`}>
              <img src={projectIcons[id]} alt="" />
              {name}
              {agency && <span>{agency}</span>}
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 14 14 2M4 2h10v10" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export function MobileDesktop() {
  const [panel, setPanel] = useState<Panel | null>('Portfolio')
  const [menu, setMenu] = useState<Menu | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [classic, setClassic] = useState(false)
  const notepad = useNotes()
  const bar = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLElement>(null)

  function open(next: Panel | null) {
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
  }, [menu, expanded])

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
            {panel === 'Portfolio' && <Portfolio />}
            {panel === 'Skills' && (
              <ul className="skill-list">
                {skills.map(skill => <li key={skill}><img src={system} alt="" />{skill}</li>)}
              </ul>
            )}
            {panel === 'Notes' && <Notes {...notepad} />}
            {panel === 'Help' && (
              <div className="help-text">
                <h3>Using this Mac</h3>
                <p>Tap an icon to open it. Projects and GitHub open in a new tab.</p>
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
