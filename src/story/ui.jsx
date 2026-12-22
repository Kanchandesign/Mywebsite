/** The story's button: a hand-cut label. `quiet` is the secondary version. */
export function StoryLink({ href, quiet, newTab, onClick, children }) {
  const external = newTab || href.startsWith('http')
  return (
    <a className={`st-btn${quiet ? ' st-btn--quiet' : ''}`} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span>{children}</span>
    </a>
  )
}

/** Turns the scroll animation off and on. The choice is remembered (see useMotionPreference). */
export function MotionSwitch({ live, setLive, className = '' }) {
  return (
    <button type="button" className={`motion-switch ${className}`} onClick={() => setLive(!live)}>
      {live ? 'Read without animation' : 'Turn animation on'}
    </button>
  )
}
