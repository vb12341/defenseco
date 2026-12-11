import { useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { Film } from './Film'
import './style.css'

// Figma 6:418 exports one vector per letter. Retain its original optical spacing.
const glyphs = import.meta.glob('./assets/wordmark/*.svg', {
  eager: true, import: 'default',
}) as Record<string, string>

const letters = [
  ['9ae7bc62a9e7de36', 2.5],
  ['9d10b45102a14b48', 21.8],
  ['9f881b63c9721c9f', 39.0],
  ['8ffcba290f3e8067', 55.7],
  ['5addc182eb9e7fd8', 72.4],
  ['94da80480aa8e9e4', 92.1],
  ['cb0e323b21cda55a', 111.5],
  ['0e9bfdaf8847105c', 128.2],
  ['3c0e52f4a8857684', 146.0],
] as const

function Wordmark() {
  return (
    <span className="wordmark" role="img" aria-label="DefenseCo">
      {letters.map(([id, x]) => (
        <img key={id} alt="" src={glyphs[`./assets/wordmark/${id}.svg`]}
          style={{ left: `${100 * x / 164}%` }} />
      ))}
    </span>
  )
}

function Homepage() {
  const about = useRef<HTMLDialogElement>(null)
  return (
    <div className="sheet">
      <header>
        <button className="company" aria-haspopup="dialog" onClick={() => about.current?.showModal()}>
          Company <span aria-hidden="true">+</span>
        </button>
        <Wordmark />
        <a className="contact" href="mailto:val@defenseco.com">Contact
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
            <path d="M1 11 11 1M2 1h9v9" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </a>
      </header>
      <main>
        <h1>The new architecture of flight</h1>
        <Film />
      </main>
      <dialog ref={about} aria-labelledby="company-name">
        <form method="dialog">
          <Wordmark />
          <button>Close <span aria-hidden="true">×</span></button>
        </form>
        <h2 id="company-name">DefenseCo Aerospace &amp; Autonomous Systems</h2>
        <address>
          El Segundo, California 90245<br />
          Washington, D.C. 20006
        </address>
        <a href="mailto:val@defenseco.com">val@defenseco.com</a>
      </dialog>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Homepage />)
