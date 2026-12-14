import { featuredProjects, profile, Project, projects, specialized } from '../portfolio'
import portrait from '../images/sebastian-gremm-profil.png'
import { ProjectIcon } from './ProjectIcon'
import './Start.scss'

type StartProps = {
  select: (project?: Project) => void
  about?: () => void
}

export function Start({ select, about }: StartProps) {
  return <div className="start">
    <header>
      <img src={portrait} width="52" height="52" alt="" />
      <div>
        <h1>Sebastian Gremm</h1>
        <p>{profile.role}</p>
        <p>{profile.headline}</p>
      </div>
      {specialized && about && <button className="about-link" onClick={about}>About me</button>}
    </header>
    <div className="highlights">
      {featuredProjects.map(project => (
        <button key={project.id} onClick={() => select(project)}>
          {project.image ? <img alt="" src={project.image} /> :
            <span className="file-thumb"><ProjectIcon id={project.id} /></span>}
          <span>
            <strong>{project.name}</strong>
            <span>{profile.captions[project.id] || [project.category, project.stack[0]].join(' · ')}</span>
          </span>
          <span aria-hidden="true">›</span>
        </button>
      ))}
    </div>
    <button className="browse" onClick={() => select()}>
      All projects ({projects.length}) <span aria-hidden="true">→</span>
    </button>
  </div>
}
