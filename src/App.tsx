import { useEffect, useState } from 'react'
import './App.scss'
import bgMac from './images/bg-mac.webp';
import bgMacShadow from './images/shadow.webp';
import bgMacRefl from './images/refl.webp';
import { DesktopProvider } from './DesktopContext'
import { Desktop } from './Desktop/Desktop'
import { MobileDesktop } from './Mobile/MobileDesktop'

const compactScreen = window.matchMedia('(max-width: 900px), (max-height: 510px), (pointer: coarse), (max-height: 714px) and (max-width: 1024px)')

function App() {
  const [compact, setCompact] = useState(compactScreen.matches)
  // Keep the Mac mounted after first use to retain dragged positions and edits on resize.
  const [desktopLoaded, setDesktopLoaded] = useState(!compact)
  useEffect(() => {
    const updateLayout = () => {
      setCompact(compactScreen.matches)
      if (!compactScreen.matches) setDesktopLoaded(true)
    }
    compactScreen.addEventListener('change', updateLayout)
    return () => compactScreen.removeEventListener('change', updateLayout)
  }, [])
  const style = {
    backgroundImage: `url(${bgMac})`,
  }

  return (
    <>
      {compact && <MobileDesktop />}
      {desktopLoaded && (
        <div hidden={compact}>
          <div className="app" style={style}>
            <img className="screen-overlay screen-overlay--refl" src={bgMacRefl} alt="" />
            <img className="screen-overlay screen-overlay--shadow" src={bgMacShadow} alt="" />
            <DesktopProvider visible={!compact}><Desktop /></DesktopProvider>
          </div>
        </div>
      )}
    </>
  )
}

export default App
