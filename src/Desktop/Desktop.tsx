import { useEffect, useRef, useState } from "react";
import './Desktop.scss'
import { Start } from '../Work/Start'
import { Shortcuts } from './Shortcuts'
import { Work } from '../Work/Work'

import { useDesktopContext } from "../DesktopContext";
import { Nav } from "./Nav/Nav"
import { WindowFrame } from "@/Desktop/WindowFrame/WindowFrame"
import { DragDrop } from "./Helper/DragDrop/DragDrop"
import { AboutMeContent } from "./Windows/AboutMeContent/AboutMeContent";
import { NoteContent } from "./Windows/NoteContet/NoteContet";

function screenScale() {
    return Math.min(2.5, (window.innerWidth - 64) / 498, (window.innerHeight - 64) / 364)
}

export const Desktop = () => {
    const [focus, setFocus] = useState(false)
    const [scale, setScale] = useState(screenScale)

    useEffect(() => {
        const resize = () => setScale(screenScale())
        window.addEventListener('resize', resize)
        return () => window.removeEventListener('resize', resize)
    }, [])
    const desktopMainRef = useRef(null);
    const {windowsState, openWindow, handleActiveWindow, handleCloseWindow} = useDesktopContext();

    return (
        <div className={focus ? 'desktop desktop--focus' : 'desktop'}
            style={focus ? { transform: 'scale(' + scale + ')' } : undefined}>
            <header className="desktop__header">
                <Nav focus={focus} toggleFocus={() => setFocus(!focus)} />
            </header>
            <main ref={desktopMainRef} className="desktop__main">

                <Shortcuts />
                {windowsState.map((singleWindow, index) => {
                    const zIndex = index + 1;
                    const {type, id, title, content, defaultPosition, width, height, project} = singleWindow;
                    let windowElement;
                    let editable = false;
                    if (type === 'home') {
                        windowElement = <Start select={next => openWindow('work', next)} />
                    } else if (type === 'work') {
                        windowElement = <Work project={project} select={next => openWindow('work', next)} />
                    } else if (type === 'note') {
                        windowElement = <NoteContent defaultText={content || ''} id={id} />
                        editable = true;
                    } else if (type === 'about') {
                        windowElement = <AboutMeContent />
                    } else {
                        return
                    }

                    return (
                        <DragDrop 
                            key={id}
                            defaultPosition={{x:defaultPosition.x, y: defaultPosition.y}} 
                            desktopRef={desktopMainRef} 
                            innerComponent={<WindowFrame title={title} content={windowElement} active={zIndex === windowsState.length} width={width} height={height} editable={editable} id={id} onHandleCloseWindow={() => handleCloseWindow(id)} />}
                            zIndex={zIndex}
                            onMouseDownHandleActiveWindow={() => handleActiveWindow(id)}
                            dragAreaFromTop={20}
                            isHidden={false}
                        />
                    )
                }
                )}
            </main>
        </div>
    )
}