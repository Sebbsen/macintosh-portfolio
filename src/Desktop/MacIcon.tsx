// Finder-style 32-pixel icons. All edges fall on the pixel grid.
const icons = {
  home: <>
    <path d="M5 1h21v1h1v23h-1v3h-1v1H6v-1H5v-3H4V2h1z"/>
    <path fill="#ccc" d="M5 2h21v22H5zM6 25h19v3H6z"/>
    <path fill="white" d="M5 2h21v1H6v20H5zM6 25h18v1H6z"/>
    <path fill="#888" d="M25 3h1v21H5v-1h20zM24 25h1v3H6v-1h18z"/>
    <path d="M8 4h15v1h1v11h-1v1H8v-1H7V5h1zM15 20h9v1h-9zM8 20h2v1H8z"/>
    <path fill="white" d="M8 5h15v11H8z"/>
    <path d="M11 7h1v3h-1zM19 7h1v3h-1zM15 7h1v4h-2v-1h1zM11 12h1v1h-1zM12 13h7v1h-7zM19 12h1v1h-1z"/>
    <path d="M27 21h2v1h1v4h-1v-4h-2zM27 26h4v1h1v4h-6v-4h1z"/>
    <path fill="white" d="M27 27h4v3h-4z"/>
    <path fill="#888" d="M28 28h2v1h-2z"/>
  </>,
  about: <>
    <path d="M1 5h30v1h1v21H1v-1H0V6h1z"/>
    <path fill="white" d="M1 6h29v19H1z"/>
    <path fill="#ccc" d="M2 7h27v3H2zM3 13h11v10H3z"/>
    <path fill="#669" d="M3 7h25v2H3z"/>
    <path d="M7 13h3v1h1v4h-1v1H7v-1H6v-4h1zM6 19h5v1h2v3H4v-3h2zM16 13h11v1H16zM16 16h9v1h-9zM16 19h12v1H16zM16 22h7v1h-7z"/>
  </>,
  notes: <>
    <path d="M4 3h24v26H4zM5 29h22v1H5z"/>
    <path fill="#ff9" d="M5 4h22v23H5z"/>
    <path fill="#ccc" d="M5 27h22v1H5z"/>
    <path fill="white" d="M5 4h22v3H5z"/>
    {[7, 11, 15, 19, 23].map(x => <path key={x} d={`M${x} 1h2v6h-2z`} />)}
    <path fill="#999" d="M7 11h18v1H7zM7 15h18v1H7zM7 19h18v1H7zM7 23h18v1H7z"/>
    <path d="M5 7h22v1H5zM9 8h1v18H9z"/>
  </>,
  github: <>
    <path d="M3 2h24v1h1v1h1v1h1v24h-1v1H3v-1H2V3h1z"/>
    <path fill="#999" d="M3 3h24v2h2v24H3z"/>
    <path fill="#ccc" d="M3 3h24v2h1v22H3z"/>
    <path d="M7 3h17v9H7zM6 14h20v15H6zM4 26h1v2H4zM27 26h1v2h-1z"/>
    <path fill="white" d="M9 3h14v8H9zM7 15h18v13H7z"/>
    <path d="M18 4h3v6h-3zM11 16h2v1h6v-1h2v4h1v3h-1v1h-2v1h-2v3h-3v-2h-3v-1h-1v-1h2v1h2v-1h-3v-1h-1v-3h1z"/>
    <path fill="white" d="M13 20h6v3h-6z"/>
    <path d="M14 20h1v2h-1zM17 20h1v2h-1z"/>
  </>,
}

export function MacIcon({ name }: { name: keyof typeof icons }) {
  return <svg width="32" height="32" viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
    {icons[name]}
  </svg>
}
