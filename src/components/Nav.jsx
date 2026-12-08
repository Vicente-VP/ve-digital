import { useState } from 'react'

const LINKS = [
  ['#services', 'Services'],
  ['#work', 'Work'],
  ['#about', 'About'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <nav id="mainNav">
        <a href="#top" className="n-logo">VE.Digital</a>
        <div className="n-links">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} className="n-link">{text}</a>
          ))}
          <a href="#contact" className="n-cta">Start a project</a>
        </div>
        <button
          className={'n-btn' + (open ? ' open' : '')}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mob"
        >
          <span></span><span></span>
        </button>
      </nav>
      <div id="mob" style={{ display: open ? 'flex' : 'none' }}>
        {LINKS.map(([href, text]) => (
          <a key={href} href={href} onClick={close}>{text}</a>
        ))}
        <a href="#contact" onClick={close} style={{ color: 'var(--accent)' }}>Start a project</a>
      </div>
    </>
  )
}
