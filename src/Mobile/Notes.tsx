import { useState } from 'react'

type Note = { title: string, text: string }
const storageKey = 'macintosh-portfolio.notes'
const blank = { title: '', text: '' }

function loadNotes(): Note[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (Array.isArray(data) && data.length && data.every(n =>
      typeof n?.title === 'string' && typeof n?.text === 'string')) return data
  } catch {
    // Private browsing may disable storage.
  }
  return [blank]
}

export function useNotes() {
  const [items, setItems] = useState(loadNotes)
  const [index, select] = useState(0)
  const [saved, setSaved] = useState<boolean | null>(null)

  function save(next: Note[]) {
    setItems(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  function add() {
    save([blank, ...items])
    select(0)
  }

  function remove() {
    if (!window.confirm('Delete this note?')) return
    save(items.length === 1 ? [blank] : items.filter((_, i) => i !== index))
    select(0)
  }

  function edit(note: Note) {
    save(items.map((item, i) => i === index ? note : item))
  }

  return { items, index, select, saved, add, remove, edit }
}

export function Notes({ items, index, select, saved, add, remove, edit }: ReturnType<typeof useNotes>) {
  const note = items[index]
  return (
    <div className="notepad">
      <div>
        <select aria-label="Choose note" value={index} onChange={e => select(Number(e.target.value))}>
          {items.map((item, i) => <option key={i} value={i}>{item.title || `Untitled ${items.length - i}`}</option>)}
        </select>
        <button onClick={add}>New</button>
        <button onClick={remove}>Delete</button>
      </div>
      <input aria-label="Note title" placeholder="Title" maxLength={60} value={note.title}
        onChange={e => edit({ ...note, title: e.target.value })} />
      <textarea aria-label="Note text" placeholder="Write a note…" value={note.text}
        onChange={e => edit({ ...note, text: e.target.value })} />
      <small role="status">{saved === false ? 'Storage unavailable. Changes last until reload.' :
        saved ? 'Saved in this browser.' : 'Notes are stored in this browser.'}</small>
    </div>
  )
}
