import { useLayoutEffect, useRef, useState } from 'react'

type ProjectPreviewProps = {
  compact?: boolean
  src: string
  name: string
  alt?: string
}

export function ProjectPreview({ compact, src, name, alt }: ProjectPreviewProps) {
  const [zoomed, setZoomed] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement & { showModal(): void, close(): void }>(null)

  useLayoutEffect(() => {
    const view = viewport.current
    if (!view) return
    view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
    view.scrollTop = (view.scrollHeight - view.clientHeight) / 2
  }, [zoomed])

  return <>
    <button className="shot" onClick={() => dialog.current?.showModal()} aria-label="Enlarge preview">
      <img src={src} alt={alt} />
      <span aria-hidden="true">+</span>
    </button>
    <dialog ref={dialog} aria-label={name} className="preview"
      onClose={() => setZoomed(false)}
      onKeyDown={event => event.stopPropagation()}
      onClick={event => {
        if (!compact || event.target === event.currentTarget) dialog.current?.close()
      }}>
      <div className="preview-controls">
        {compact && <button onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit image' : 'Actual size'}</button>}
        <button onClick={() => dialog.current?.close()}>Close preview ×</button>
      </div>
      <div ref={viewport} className={zoomed ? 'preview-image actual-size' : 'preview-image'}
        tabIndex={zoomed ? 0 : -1}>
        <img src={src} alt={alt} />
      </div>
    </dialog>
  </>
}
