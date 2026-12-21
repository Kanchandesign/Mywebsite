/** The story's button: a hand-cut label. `quiet` is the secondary version. */
export function StoryLink({ href, quiet, newTab, onClick, children }) {
  const external = newTab || href.startsWith('http')
  return (
    <a className={`st-btn${quiet ? ' st-btn--quiet' : ''}`} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span>{children}</span>
    </a>
  )
}
