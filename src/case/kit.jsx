// Pieces shared by the case study pages and the About page. Styles are in CasePage.css.
import { useEffect, useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../story/motion'

/** A hand-drawn rule that draws itself in. */
export const Scribble = () => (
  <svg className="cp-scribble" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
    <path d="M6 24C180 6 360 34 560 18C760 4 940 32 1194 14" />
  </svg>
)

/** The giant page title, split into letters that pop up one by one. */
export function BigTitle({ text }) {
  return (
    <h1 className="cp-title" aria-label={text}>
      {text.split(' ').map((word) => (
        <span key={word} className="cp-word" aria-hidden="true">
          {Array.from(word).map((c, i) => (
            <span key={i} className="cp-letter">
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

/** A big statement whose words light up as you scroll. */
export function LitText({ text }) {
  return (
    <p className="cp-problem__text" aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true">
          {w}{' '}
        </span>
      ))}
    </p>
  )
}

/** The line and pencil behind a `.cp-trail` list. */
export function TrailRail() {
  return (
    <li className="cp-trail__rail" aria-hidden="true">
      <span className="cp-trail__line" />
      <svg className="cp-trail__pencil" viewBox="0 0 40 120">
        <path d="M8 0H32V84H8Z" fill="#f9cf78" />
        <path d="M8 84H32L20 118Z" fill="#fff3df" />
        <path d="M15.5 105H24.5L20 118Z" fill="#2d2148" />
        <path d="M8 0H32V14H8Z" fill="#f2b4d2" />
      </svg>
    </li>
  )
}

export const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: true })

export function animateOpening(q) {
  const tl = gsap.timeline()
  tl.from(q('.cp-title .cp-letter'), { yPercent: 115, rotate: () => gsap.utils.random(-12, 12), duration: 0.75, stagger: 0.035, ease: 'back.out(1.6)' }, 0.1)
    .fromTo(q('.cp-scribble'), { clipPath: 'inset(-50% 100% -50% -2%)' }, { clipPath: 'inset(-50% -2% -50% -2%)', duration: 0.9, ease: 'power2.inOut' }, 0.45)
    .from(q('.cp-island'), { y: 90, autoAlpha: 0, duration: 0.9, ease: 'power3.out' }, 0.35)

  gsap.to(q('.cp-island > *'), { yPercent: -16, ease: 'none', scrollTrigger: scrub(q('.cp-head'), 'top top', 'bottom top') })
}

export function animateReading(q) {
  const problem = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scrub(q('.cp-problem__text'), 'top 82%', 'bottom 52%') })
  problem.fromTo(q('.cp-problem__text span'), { opacity: 0.18 }, { opacity: 1, duration: 0.3, stagger: 0.06 })
}

/** The pencil draws the trail and each stop wakes up as it passes. */
export function animateTrail(q) {
  gsap.fromTo(q('.cp-trail__line'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: scrub(q('.cp-trail'), 'top 62%', 'bottom 62%') })
  gsap.fromTo(q('.cp-trail__pencil'), { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: scrub(q('.cp-trail'), 'top 62%', 'bottom 62%') })
  q('.cp-move').forEach((move) => ScrollTrigger.create({ trigger: move, start: 'top 62%', toggleClass: { targets: move, className: 'is-reached' }, end: 'max' }))
}

/** Runs a page's scroll animation, unless the visitor prefers a still page. */
export function usePageMotion(root, live, animate) {
  useLayoutEffect(() => {
    if (!live) return undefined
    const ctx = gsap.context(() => animate(gsap.utils.selector(root.current)), root)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [root, live, animate])
}

export function usePageTitle(title) {
  useEffect(() => {
    const before = document.title
    document.title = `${title} | Kanchan Singh`
    return () => {
      document.title = before
    }
  }, [title])
}
