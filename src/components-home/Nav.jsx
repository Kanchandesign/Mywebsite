import { useState } from 'react'
import { navLinks, socialLinks } from './homeData'
import { RollText } from './ui'

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="h-nav">
      <div className="h-nav__bar">
        <a className="h-nav__logo" href="#top">
          Kanchan
        </a>

        <nav className={`h-nav__links${open ? ' is-open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              <RollText>{link.label}</RollText>
            </a>
          ))}
        </nav>

        <div className="h-nav__social">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              className="h-icon-btn"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              <span className="h-icon-btn__glyph" style={{ '--icon': `url("${s.icon}")` }} />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="h-nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Nav
