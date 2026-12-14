import { ReactNode, useRef } from 'react'
import './NavDropdownItem.scss'

export type MenuItem = { text: string, action: () => void, disabled?: boolean, footer?: boolean }
type Props = {
  title: string
  heading?: string
  list: MenuItem[]
  menu: string
  setMenu: (name: string) => void
  children: ReactNode
}

export function NavDropdownItem({ title, heading, list, menu, setMenu, children }: Props) {
  const trigger = useRef<HTMLButtonElement>(null)
  const dropdown = useRef<HTMLDivElement>(null)
  const open = menu === title

  function close() {
    setMenu('')
    trigger.current?.focus({ preventScroll: true })
  }

  function move(direction: number) {
    const items = Array.from(dropdown.current?.querySelectorAll<HTMLButtonElement>('button:enabled') || [])
    const index = items.findIndex(item => item === document.activeElement)
    const start = index < 0 && direction < 0 ? 0 : index
    items[(start + direction + items.length) % items.length]?.focus()
  }

  return <div className="nav-dropdown-item"
    onPointerEnter={() => { if (menu && menu !== title) setMenu(title) }}
    onBlur={event => {
      if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu('')
    }}
    onKeyDown={event => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        setMenu(title)
        const direction = event.key === 'ArrowDown' ? 1 : -1
        requestAnimationFrame(() => move(direction))
      }
    }}>
    <button className="button nav__item" ref={trigger} aria-expanded={open}
      onClick={() => setMenu(open ? '' : title)}>{children}</button>
    {open && <div className="nav-dropdown-item__dropdown" ref={dropdown}>
      {heading && <h2>{heading}</h2>}
      {list.map((item, index) =>
        <button key={index} className="button" data-footer={item.footer} disabled={item.disabled}
          onClick={() => { close(); item.action() }}>
          {item.text}
        </button>
      )}
    </div>}
  </div>
}
