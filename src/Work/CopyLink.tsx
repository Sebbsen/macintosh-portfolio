import { useEffect, useState } from 'react'
import type { Project } from '../portfolio'
import { workLink } from './links'

export function CopyLink({ project }: { project: Project }) {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready')
  const url = workLink(project)

  useEffect(() => {
    if (status !== 'copied') return
    const timer = window.setTimeout(() => setStatus('ready'), 2400)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return status === 'manual' ?
    <input className="manual-link" aria-label="Project link" readOnly autoFocus value={url}
      onFocus={e => e.currentTarget.select()} /> :
    <button className="copy-link" onClick={copy} aria-live="polite">
      {status === 'copied' ? 'Link copied' : 'Copy link'}
    </button>
}
