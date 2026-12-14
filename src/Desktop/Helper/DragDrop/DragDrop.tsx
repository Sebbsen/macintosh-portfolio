import { PointerEvent, ReactNode, useRef, useState } from 'react'
import './DragDrop.scss'

type Point = { x: number, y: number }
type DragDropProps = {
  children: ReactNode
  defaultPosition: Point
  maximized?: boolean
  activate: () => void
}

export function DragDrop({ children, defaultPosition, maximized, activate }: DragDropProps) {
  const [position, setPosition] = useState(defaultPosition)
  const [outline, setOutline] = useState<Point>()
  const offset = useRef<Point>()

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    activate()
    const target = event.target as Element
    if (maximized || !target.closest('.window-frame__header') || target.closest('button, input')) return
    const frame = event.currentTarget
    const rect = frame.getBoundingClientRect()
    offset.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    frame.setPointerCapture(event.pointerId)
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const frame = event.currentTarget
    const desktop = frame.parentElement
    if (!desktop || !offset.current || !frame.hasPointerCapture(event.pointerId)) return
    const bounds = desktop.getBoundingClientRect()
    const scale = bounds.width / desktop.clientWidth
    // Keep most of the title bar reachable on either side of the screen.
    const overhang = Math.floor(frame.offsetWidth / 4)
    function clamp(value: number, min: number, max: number) {
      return Math.max(min, Math.min(Math.round(value / scale), max))
    }
    setOutline({
      x: clamp(event.clientX - bounds.left - offset.current.x, -overhang, desktop.clientWidth - frame.offsetWidth + overhang),
      y: clamp(event.clientY - bounds.top - offset.current.y, 0, desktop.clientHeight - frame.offsetHeight - 1),
    })
  }

  function finish() {
    if (outline) setPosition(outline)
    offset.current = undefined
    setOutline(undefined)
  }

  return <div className="drag-drop"
    style={maximized ? { inset: 0 } : { left: position.x, top: position.y }}
    onPointerDown={begin} onPointerMove={move} onPointerUp={finish} onLostPointerCapture={() => setOutline(undefined)}>
    {children}
    {outline && <div className="drag-outline" style={{ left: outline.x - position.x, top: outline.y - position.y }} />}
  </div>
}
