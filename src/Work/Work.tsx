import { useLayoutEffect, useRef } from 'react'
import { ProjectPreview } from './ProjectPreview'
import { Project, projects } from '../portfolio'
import { CopyLink } from './CopyLink'
import { ProjectIcon } from './ProjectIcon'
import './Work.scss'
import { ProjectIndex } from './ProjectIndex'

type WorkProps = {
  compact?: boolean
  project?: Project
  select: (project?: Project) => void
}

export function Work({ compact, project, select }: WorkProps) {
  const panel = useRef<HTMLDivElement>(null)
  const last = useRef<Project>()
  const listOffset = useRef(0)
  const selectedRow = useRef<Project>()

  useLayoutEffect(() => {
    const root = panel.current
    if (!root) return
    root.scrollTop = 0
    if (project) root.querySelector<HTMLElement>('.study h2')?.focus({ preventScroll: true })
    else if (last.current) {
      const item = compact ? selectedRow.current : last.current
      const row = item && root.querySelector<HTMLButtonElement>('[data-id="' + item.id + '"]')
      if (compact) window.scrollTo(0, listOffset.current)
      row?.focus({ preventScroll: !!compact })
    }
    last.current = project
  }, [project, compact])

  function openFromList(item: Project) {
    if (compact) {
      selectedRow.current = item
      listOffset.current = window.scrollY
    }
    select(item)
  }

  const index = project ? projects.indexOf(project) : -1
  const next = projects[(index + 1) % projects.length]
  const previous = projects[(index + projects.length - 1) % projects.length]

  return <div className="work" ref={panel}>
    <ProjectIndex select={openFromList} hidden={!!project} />
    {project && <>
      <nav className="work-toolbar" aria-label="Browse projects">
        <button onClick={() => select()}>‹ More Work</button>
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
        {project.image && <ProjectPreview key={project.id} name={project.name} src={project.image}
          alt={project.alt} compact={compact} />}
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
      </article>
    </>}
  </div>
}
