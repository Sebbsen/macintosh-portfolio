import { useDesktopContext } from '../../../DesktopContext'
import './NoteContent.scss'

export function NoteContent({ defaultText, id }: { defaultText: string, id: number }) {
  const { changeWindowValue } = useDesktopContext()
  return <textarea className="note-content" value={defaultText} aria-label="Note text"
    maxLength={500} placeholder="Write a note…"
    onChange={e => changeWindowValue(id, 'content', e.target.value)} />
}
