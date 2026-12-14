import { useDesktopContext } from '../DesktopContext'
import mac from '../Mobile/icons/mac.png'
import skills from '../Mobile/icons/skills.png'
import notes from '../Mobile/icons/notes.png'
import github from '../Mobile/icons/github.png'

export function Shortcuts() {
  const { openWindow } = useDesktopContext()
  return <nav className="shortcuts" aria-label="Applications">
    <button onClick={() => openWindow('home')}><img src={mac} alt="" /><span>Home</span></button>
    <button onClick={() => openWindow('about')}><img src={skills} alt="" /><span>About</span></button>
    <button onClick={() => openWindow('note')}><img src={notes} alt="" /><span>Notes</span></button>
    <a target="_blank" rel="noopener noreferrer" href="https://github.com/Sebbsen">
      <img src={github} alt="" /><span>GitHub</span>
    </a>
  </nav>
}
