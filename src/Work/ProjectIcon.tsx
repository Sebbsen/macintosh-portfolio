import alcina from '../Mobile/icons/alcina.png'
import bette from '../Mobile/icons/bette.png'
import audi from '../Mobile/icons/audi.png'
import basche from '../Mobile/icons/basche.png'

const icons: Record<string, string> = { alcina, bette, audi, basche }
const ink = '#16142c'

const drawings: Record<string, JSX.Element> = {
  ruins: <>
    <path fill={ink} d="M7 0h2v1h2v1h2v1h2v1h1v3h-2v6h2v3H0v-3h2V7H0V4h1V3h2V2h2V1h2z"/>
    <path fill="#ed9846" d="M7 1h2v1h2v1h2v1H3V3h2V2h2zM1 5h14v1H1zM1 14h14v1H1z"/>
    <path fill="#ffe5ae" d="M3 7h2v6H3zM7 7h2v6H7zM11 7h2v6h-2z"/>
    <path fill="#fff" d="M3 7h1v6H3zM7 7h1v6H7zM11 7h1v6h-1zM1 5h12v1H1z"/>
  </>,
  godot: <>
    <path fill={ink} d="M4 1h8v2h2v2h1v7h-2v2h-2v1H4v-1H2v-2H1V5h1V3h2z"/>
    <path fill="#fb5359" d="M5 2h6v2h2v1h1v6h-2v2h-2v1H5v-1H3v-2H2V5h1V4h2z"/>
    <path fill="#ffcf4c" d="M7 2h2v12H7zM2 7h12v2H2z"/>
    <path fill={ink} d="M5 5h6v6H5z"/><path fill="#fff" d="M6 6h4v4H6zM3 4h2v2H3z"/>
  </>,
  joss: <>
    <path fill={ink} d="M1 5h1V3h3v3h6V3h3v2h1v1h1v4h-1v1h-1v2h-3v-3H5v3H2v-2H1v-1H0V6h1z"/>
    <path fill="#8876e8" d="M3 4h1v8H3zM12 4h1v8h-1zM1 7h1v2H1zM14 7h1v2h-1z"/>
    <path fill="#fff" d="M5 7h6v1H5zM3 4h1v3H3zM12 4h1v3h-1z"/>
  </>,
  words: <>
    <path fill={ink} d="M0 2h7v1h2V2h7v12H9v1H7v-1H0z"/>
    <path fill="#5ed5ad" d="M1 3h5v1h1v9H1zM9 4h1V3h5v10H9z"/>
    <path fill="white" d="M1 3h5v1h1v8H1zM9 4h1V3h5v9H9z"/>
    <path fill="#376aca" d="M2 5h4v1H2zM2 7h3v1H2zM10 5h4v1h-4zM10 7h3v1h-3z"/>
  </>,
  kolkhorst: <>
    <path fill={ink} d="M7 0h2v2h1v2h2v2h1v2h1v5h-2v2h-2v1H6v-1H4v-2H2V8h1V6h1V4h2V2h1z"/>
    <path fill="#3792ed" d="M7 3h2v2h2v2h1v2h1v3h-2v2H5v-2H3V9h1V7h1V5h2z"/>
    <path fill="white" d="M5 8h1v3H5zM6 11h2v1H6z"/>
  </>,
  transport: <>
    <path fill={ink} d="M0 3h10v3h4v2h2v5h-2v2h-3v-2H5v2H2v-2H0z"/>
    <path fill="#ff8d33" d="M1 4h8v6H1zM11 7h2v2h2v3h-1v-1h-3z"/>
    <path fill="white" d="M1 4h8v1H1zM11 7h2v2h-2zM3 12h1v2H3zM12 12h1v2h-1z"/>
  </>,
  varrel: <>
    <path fill={ink} d="M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2z"/>
    <path fill="white" d="M5 2h6v2h2v1h1v6h-2v2h-1v1H5v-1H4v-2H2V5h1V4h2z"/>
    <path fill={ink} d="M7 5h2v1h2v3h-1v2H6V9H5V6h2zM7 2h2v2H7zM2 5h2v2H2zM12 5h2v2h-2zM4 11h2v2H4zM10 11h2v2h-2z"/>
  </>,
}

export function ProjectIcon({ id }: { id: string }) {
  return icons[id] ? <img className="project-icon" src={icons[id]} alt="" /> :
    <svg className="project-icon" aria-hidden="true" viewBox="0 0 16 16" shapeRendering="crispEdges">{drawings[id]}</svg>
}
