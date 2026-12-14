import { Project, projects } from '../portfolio'
import portrait from '../images/sebastian-gremm-profil.png'
import './Start.scss'

export function Start({ select }: { select: (project?: Project) => void }) {
  return <div className="start">
    <header>
      <img src={portrait} width="52" height="52" alt="" />
      <div>
        <h1>Sebastian Gremm</h1>
        <p>Frontend developer</p>
        <p>Web, apps & immersive experiences</p>
      </div>
    </header>
    <div className="highlights">
      {projects.slice(0, 3).map(project => (
        <button key={project.id} onClick={() => select(project)}>
          <img alt="" src={project.image} />
          <span>
            <strong>{project.name}</strong>
            <span>{project.category} · {project.stack[0]}</span>
          </span>
          <span aria-hidden="true">›</span>
        </button>
      ))}
    </div>
    <button className="browse" onClick={() => select()}>
      All projects ({projects.length + 1}) <span aria-hidden="true">→</span>
    </button>
  </div>
}
