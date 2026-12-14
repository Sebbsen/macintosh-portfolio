import './Desktop.scss'
import { Start } from '../Work/Start'
import { Shortcuts } from './Shortcuts'
import { Work } from '../Work/Work'
import { DesktopWindow, useDesktopContext } from '../DesktopContext'
import { Nav } from './Nav/Nav'
import { WindowFrame } from './WindowFrame/WindowFrame'
import { DragDrop } from './Helper/DragDrop/DragDrop'
import { AboutMeContent } from './Windows/AboutMeContent/AboutMeContent'
import { NoteContent } from './Windows/NoteContet/NoteContet'

function Content({ item }: { item: DesktopWindow }) {
  const { openWindow, openPortfolio, portfolioKey } = useDesktopContext()
  switch (item.type) {
    case 'home': return <Start about={() => openWindow('about')} select={openPortfolio} />
    case 'work': return <Work key={portfolioKey} project={item.project} select={next => openWindow('work', next)} />
    case 'about': return <AboutMeContent />
    case 'note': return <NoteContent defaultText={item.content || ''} id={item.id} />
    case 'help': return <div className="mac-help">
      <h3 className="headline">Using this Mac</h3>
      <p>Double-click desktop icons to open them. Choose Portfolio → More Work to browse projects. Click pictures to enlarge them.</p>
      <p>Drag the striped title bar to move a window. Double-click it to zoom or restore.</p>
      <p>Use Window to switch apps. Navigate menus with arrow keys and press Esc to dismiss them.</p>
      <p>Focus enlarges the entire Mac. Desktop notes last until you close them or reload.</p>
    </div>
  }
}

type DesktopProps = { focus: boolean, toggleFocus: () => void }

export function Desktop({ focus, toggleFocus }: DesktopProps) {
  const { windowsState, activeWindow, handleActiveWindow } = useDesktopContext()

  return <div className="desktop">
    <header className="desktop__header">
      <Nav focus={focus} toggleFocus={toggleFocus} />
    </header>
    <main className="desktop__main">
      <Shortcuts />
      {windowsState.map(item =>
        <DragDrop key={item.id} defaultPosition={item.defaultPosition} maximized={item.maximized}
          activate={() => handleActiveWindow(item.id)}>
          <WindowFrame item={item} active={item === activeWindow}>
            <Content item={item} />
          </WindowFrame>
        </DragDrop>
      )}
    </main>
  </div>
}
