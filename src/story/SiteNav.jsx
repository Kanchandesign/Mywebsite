import './SiteNav.css'

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume.pdf?v=20261224', newTab: true },
  { label: 'Contact', href: '/#contact' },
]

/** The site's header, the same on every page. `current` marks the page or chapter being read. */
export default function SiteNav({ current, className = '' }) {
  return (
    <header className={`site-nav ${className}`}>
      <a className="site-nav__logo" href="/">
        Kanchan<span> Singh</span>
      </a>
      <nav aria-label="Main">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            aria-current={l.label === current ? 'true' : undefined}
            {...(l.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
