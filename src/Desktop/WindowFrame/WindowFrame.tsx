import { ReactNode, useEffect, useRef } from 'react'
import { DesktopWindow, useDesktopContext } from '../../DesktopContext'
import './WindowFrame.scss'

type WindowFrameProps = { item: DesktopWindow, active: boolean, children: ReactNode }

export function WindowFrame({ item, active, children }: WindowFrameProps) {
  const { id, title, type, width, height, maximized } = item
  const { changeWindowValue, handleCloseWindow, toggleMaximize } = useDesktopContext()
  const main = useRef<HTMLDivElement>(null)

  useEffect(() => {
    main.current?.toggleAttribute('inert', !active)
  }, [active])

  return <section aria-label={title} className={'window-frame' + (active ? '' : ' window-frame--inactive')}
    style={maximized ? { width: '100%', height: '100%' } : { width }}>
    <header className="window-frame__header" onDoubleClick={e => {
      if (e.target === e.currentTarget) toggleMaximize(id)
    }}>
      <button className="button window-frame__btn" aria-label="Close window" disabled={!active}
        onClick={() => handleCloseWindow(id)} />
      {type === 'note' ?
        <input aria-label="Note title" className="headline window-frame__title" maxLength={14}
          value={title} disabled={!active} onChange={e => changeWindowValue(id, 'title', e.target.value)} />
        : <h2 className="headline window-frame__title">{title}</h2>}
      <button className="button window-frame__btn window-frame__btn--size" disabled={!active}
        aria-label={maximized ? 'Restore window' : 'Maximize window'} onClick={() => toggleMaximize(id)} />
    </header>
    <div className="window-frame__main" ref={main} style={{ height: maximized ? 'calc(100% - 18px)' : height }}>
      {children}
    </div>
  </section>
}
