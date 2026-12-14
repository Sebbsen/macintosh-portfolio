// Each project has a small black-and-white stamp on a folded Finder document.
const stamps: Record<string, string> = {
  dotnet: 'M5 1h2L6 5h4l1-4h2l-1 4h3v2h-4l-1 3h4v2h-4l-1 4H7l1-4H4l-1 4H1l1-4H0v-2h3l1-3H1V5h3zM6 7l-1 3h3l1-3z',
  python: 'M0 1h16v14H0zM1 4v10h14V4zM3 5h1v1h1v1h1v1h1v1H6v1H5v1H4v1H3v-2h1V9h1V8H4V7H3zM8 11h5v1H8z',
  blockly: 'M0 2h3V0h3v2h4v3h2v3h-2v3H6V9H3v2H0zM1 3v5h8V3zM4 10h1v2h6V9h2V6h3v10H4v-3H2v-1h2z',
  ruins: 'M6 0h4v1h2v1h2v1h2v2H0V3h2V2h2V1h2zM1 6h2v7H1zM5 6h2v7H5zM9 6h2v7H9zM13 6h2v7h-2zM0 14h16v2H0z',
  godot: 'M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2zM5 2v1H3v2H2v6h1v2h2v1h6v-1h2v-2h1V5h-1V3h-2V2zM7 3h2v3H7zM7 10h2v3H7zM3 7h3v2H3zM10 7h3v2h-3zM6 6h4v4H6z',
  joss: 'M0 6h1V5h1V3h2v10H2v-2H1v-1H0zM5 7h6v2H5zM12 3h2v2h1v1h1v4h-1v1h-1v2h-2z',
  alcina: 'M6 1h4v3H6zM7 4h2v2h3v1h2v8H2V7h2V6h3zM3 8v6h10V8zM5 9h6v4H5z',
  bette: 'M1 7V2h1V1h3v1h1v2H4V2H3v5h13v2h-1v3h-2v1h1v2h-2v-2H4v2H2v-2h1v-1H1V9H0V7zM2 9v2h12V9z',
  audi: 'M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-2v2h-2v2h-2v2H6v-2H4v-2H2V9H0V4h1V3h1zM7 5v2H5v2h2v2h2V9h2V7H9V5z',
  words: 'M0 2h7v1h2V2h7v12H9v1H7v-1H0zM1 3v10h6V4H6V3zM10 3v1H9v9h6V3zM2 6h4v1H2zM2 9h3v1H2zM10 6h4v1h-4zM10 9h3v1h-3z',
  kolkhorst: 'M7 0h2v2h1v2h2v2h1v2h1v5h-2v2h-2v1H6v-1H4v-2H2V8h1V6h1V4h2V2h1zM4 8v4h1v1h2v-1H6v-1H5V8z',
  transport: 'M0 3h10v3h4v2h2v5h-2v2h-3v-2H5v2H2v-2H0zM1 4v5h8V4zM11 7v2h3V8h-1V7z',
  varrel: 'M4 1h8v1h2v2h1v8h-1v2h-2v1H4v-1H2v-2H1V4h1V2h2zM5 2v2H3v2H2v5h2v2h2v1h4v-1h2v-2h2V6h-1V4h-2V2H9v2H7V2zM7 5h2v1h2v3h-1v2H6V9H5V6h2z',
  basche: 'M0 4h2V3h3V2h6v1h3v1h2v9h-3v1h-3v1H6v-1H3v-1H0zM2 5l6 2 6-2-6-2zM9 8v6l6-2V6z',
}

export function ProjectIcon({ id }: { id: string }) {
  return <svg className="project-icon" aria-hidden="true" viewBox="0 0 24 24" shapeRendering="crispEdges">
    <path d="M2 0h15v1h1v1h1v1h1v1h1v1h1v18h-1v1H2z"/>
    <path fill="white" d="M3 1h13v5h5v16H3z"/>
    <path fill="#aaa" d="M17 2h1v1h1v1h1v1h-3zM3 22h18v1H3z"/>
    <path transform="translate(4 6)" fillRule="evenodd" d={stamps[id]} />
  </svg>
}
