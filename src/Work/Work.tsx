import { useEffect, useRef } from 'react'
import { Project, projects } from '../portfolio'
import { CopyLink } from './CopyLink'
import { ProjectIcon } from './ProjectIcon'
import './Work.scss'
import { ProjectIndex } from './ProjectIndex'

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
    if (project) root.querySelector<HTMLElement>('.study h2')?.focus({ preventScroll: true })
    else if (last.current) root.querySelector<HTMLButtonElement>('[data-id="' + last.current.id + '"]')?.focus()
    last.current = project
  }, [project])

  const index = project ? projects.indexOf(project) : -1
  const next = projects[(index + 1) % projects.length]
  const previous = projects[(index + projects.length - 1) % projects.length]

  return <div className="work" ref={panel}>
    <ProjectIndex select={select} hidden={!!project} />
    {project && <>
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
          <CopyLink key={project.id} project={project} />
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
