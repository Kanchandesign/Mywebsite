import { useId } from 'react'

/** Text that rolls up to a duplicate copy on hover (the design's link/button motion). */
export function RollText({ children }) {
  return (
    <span className="h-roll">
      <span className="h-roll__track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}

/** Outlined button with the inset bottom shadow used throughout the design. */
export function Button({ href, onClick, children, ...rest }) {
  const content = <RollText>{children}</RollText>
  if (href) {
    return (
      <a className="h-btn" href={href} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className="h-btn" onClick={onClick} {...rest}>
      {content}
    </button>
  )
}

/** Text set around a circle, used by the "available for freelance" badges. */
export function CircleText({ text, size, fontSize, fontWeight = 500 }) {
  const id = useId().replace(/:/g, '')
  const r = size / 2 - fontSize * 0.8
  const c = size / 2
  return (
    <svg className="h-circle-text" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <defs>
        <path id={id} d={`M ${c},${c} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
      </defs>
      <text fontSize={fontSize} fontWeight={fontWeight} letterSpacing="0.5">
        <textPath href={`#${id}`} textLength={Math.floor(2 * Math.PI * r) - 2} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  )
}
