import { useEffect, useRef } from 'react'
import { basche, Project, projects } from '../portfolio'
import { ProjectIcon } from './ProjectIcon'
import './Work.scss'

type WorkProps = {
  project?: Project
  select: (project?: Project) => void
}

export function Work({ project, select }: WorkProps) {
  const panel = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDialogElement & { showModal(): void, close(): void }>(null)
  const last = useRef<Project>()

  useEffect(() => {
    const root = panel.current
    if (!root) return
    root.scrollTop = 0
    if (project) root.querySelector('h2')?.focus({ preventScroll: true })
    else if (last.current) root.querySelector<HTMLButtonElement>('[data-id="' + last.current.id + '"]')?.focus()
    last.current = project
  }, [project])

  const index = project ? projects.indexOf(project) : -1
  const next = projects[(index + 1) % projects.length]
  const previous = projects[(index + projects.length - 1) % projects.length]

  return <div className="work" ref={panel}>
    {!project ? <>
      <div className="work-heading">
        <h2>Selected Work</h2>
        <span>{projects.length + 1} items</span>
      </div>
      <ul className="project-list">
        {projects.map(item => (
          <li key={item.id}>
            <button data-id={item.id} onClick={() => select(item)}>
              <ProjectIcon id={item.id} />
              {item.name}
              <span aria-hidden="true">›</span>
            </button>
          </li>
        ))}
        <li>
          <a href={basche.url} target="_blank" rel="noopener noreferrer">
            <ProjectIcon id={basche.id} />{basche.name}<span aria-label="opens in a new tab">↗</span>
          </a>
        </li>
      </ul>
    </> : <>
      <nav className="work-toolbar" aria-label="Browse projects">
        <button onClick={() => select()}>‹ All work</button>
        <span>{index + 1} / {projects.length}</span>
        <button onClick={() => select(previous)} aria-label="Previous project">‹</button>
        <button onClick={() => select(next)} aria-label="Next project">›</button>
      </nav>
      <article className="study">
        <header>
          <ProjectIcon id={project.id} />
          <div>
            <h2 tabIndex={-1}>{project.name}</h2>
            <p>{project.context}</p>
          </div>
        </header>
        {project.image && <button className="shot" onClick={() => preview.current?.showModal()} aria-label="Enlarge preview">
          <img src={project.image} alt={project.alt} />
          <span aria-hidden="true">+</span>
        </button>}
        <div className="story">
          <p>{project.story}</p>
          <p className="stack">{project.stack.join(' · ')}</p>
        </div>
        <footer>
          {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.action || 'Visit site'} ↗
          </a>}
        </footer>
        {project.image && <dialog ref={preview} aria-label={project.name} className="preview"
          onKeyDown={event => event.stopPropagation()} onClick={() => preview.current?.close()}>
          <button>Close preview ×</button>
          <img src={project.image} alt={project.alt} />
        </dialog>}
      </article>
    </>}
  </div>
}
