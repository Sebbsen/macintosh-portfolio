import { useState } from 'react'
import { basche, Project, projects } from '../portfolio'
import { ProjectIcon } from './ProjectIcon'
import './ProjectIndex.scss'

const categories = ['All', 'Web', 'App', 'Game', 'XR'] as const
const items = [...projects, { ...basche, category: 'Web', stack: [], context: '' }]

export function ProjectIndex({ select, hidden }: { select: (project: Project) => void, hidden: boolean }) {
  const [category, setCategory] = useState<typeof categories[number]>('All')
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().trim().split(/\s+/)
  const results = items.filter(item => {
    const text = [item.name, item.context, item.category, ...item.stack].join(' ').toLowerCase()
    return (category === 'All' || category === item.category) && words.every(word => text.includes(word))
  })

  function clear() {
    setQuery('')
    setCategory('All')
  }

  return <section hidden={hidden} aria-label="All projects">
    <div className="work-heading">
      <h2>Selected Work</h2>
      <span role="status">{results.length} of {items.length}</span>
    </div>
    <div className="filters">
      <div role="group" aria-label="Project type">
        {categories.map(type =>
          <button key={type} onClick={() => setCategory(type)} aria-pressed={category === type}>{type}</button>
        )}
      </div>
      <label>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="6" cy="6" r="4" /><path d="M9 9l6 6" />
        </svg>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}
          aria-label="Search projects" placeholder="Name or technology" />
      </label>
    </div>
    <ul className="project-list">
      {results.map(item => (
        <li key={item.id}>
          {'story' in item ? <button data-id={item.id} onClick={() => select(item)}>
            <ProjectIcon id={item.id} />
            <div>
              {item.name}
              {results.length <= 8 && <small aria-hidden="true">{item.stack.join(' · ')}</small>}
            </div>
            <span aria-hidden="true">›</span>
          </button> : <a href={item.url} target="_blank" rel="noopener noreferrer">
            <ProjectIcon id={item.id} />{item.name}<span aria-label="opens in a new tab">↗</span>
          </a>}
        </li>
      ))}
    </ul>
    {!results.length && <div className="no-results">
      <p>No matching projects.</p>
      <button onClick={clear}>Clear filters</button>
    </div>}
  </section>
}
