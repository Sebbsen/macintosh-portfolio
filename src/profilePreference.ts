import { general, profiles } from './profiles'

const key = 'macintosh-portfolio.profile'
const cookieOptions = 'Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '')

function readPreference(read: () => string | null | undefined) {
  try {
    const match = /^([A-Z]{2})\.(\d{1,15})$/.exec(read() || '')
    if (match && profiles[match[1]]) return { code: match[1], time: Number(match[2]) }
  } catch {
    // Either storage API can be unavailable independently.
  }
}

function lastProfile() {
  const local = readPreference(() => localStorage.getItem(key))
  const cookie = readPreference(() => document.cookie.split('; ')
    .find(entry => entry.startsWith(key + '='))?.slice(key.length + 1))

  // A previous visit may have been able to update only one copy.
  if (cookie && (!local || cookie.time > local.time)) return cookie.code
  return local?.code ?? 'FE'
}

function saveProfile(code: string | null) {
  const value = code ? code + '.' + Date.now() : ''
  try {
    if (value) localStorage.setItem(key, value)
    else localStorage.removeItem(key)
  } catch {
    // The cookie can still work when local storage is full or disabled.
  }
  try {
    document.cookie = `${key}=${value}; ${cookieOptions}; Max-Age=${value ? 31536000 : 0}`
  } catch {
    // Browsing explicit profile URLs also works without persistent storage.
  }
}

export function resolveProfile() {
  const path = location.pathname.replace(/\/index\.html$/i, '').replace(/\/$/, '')
  if (path.toLowerCase() === '/clean') {
    saveProfile(null)
    history.replaceState(history.state, '', '/FE')
    return profiles.FE
  }

  const code = path ? path.slice(1).toUpperCase() : lastProfile()
  if (!Object.prototype.hasOwnProperty.call(profiles, code)) return general

  if (!path) {
    // Resolve before React mounts, without an extra page load or history entry.
    history.replaceState(history.state, '', '/' + code + location.search + location.hash)
  }
  saveProfile(code)
  window.addEventListener('pageshow', event => {
    // Restoring a page from the back/forward cache skips module initialization.
    if (event.persisted) saveProfile(code)
  })
  return profiles[code]
}
