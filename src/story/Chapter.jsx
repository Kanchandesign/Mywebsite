import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from './motion'

/* How each scene takes over from the one before it. The old scene stays pinned underneath. */
const REVEALS = {
  iris: (at) => [{ clipPath: `circle(0% at ${at})` }, { clipPath: `circle(145% at ${at})` }],
  hill: () => [{ clipPath: 'ellipse(70% 0% at 50% 104%)' }, { clipPath: 'ellipse(190% 210% at 50% 104%)' }],
  clouds: () => [{ clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
}

const PUFFS = [[60, 120, 110], [210, 80, 130], [390, 116, 120], [560, 70, 140], [760, 112, 130], [940, 74, 136], [1130, 118, 124], [1300, 80, 130], [1480, 116, 126], [1600, 90, 110]]

/** A bank of cloud that rides on the edge of the "clouds" reveal. */
function CloudBank() {
  return (
    <svg className="st-cloudbank" viewBox="0 0 1600 320" preserveAspectRatio="none" aria-hidden="true">
      <g fill="#fff">
        {PUFFS.map(([x, y, r]) => (
          <ellipse key={x} cx={x} cy={y + 60} rx={r} ry={r * 0.82} />
        ))}
        <rect y="150" width="1600" height="70" />
        {PUFFS.map(([x, y, r]) => (
          <ellipse key={`b${x}`} cx={1600 - x} cy={y + 110} rx={r} ry={r * 0.7} />
        ))}
      </g>
    </svg>
  )
}

/**
 * One scene. In story mode it is `content` screens of scroll long and its timeline runs in
 * the same units, so `1` on the timeline is one screen of scroll; for every chapter but the
 * first, 0–1 is the reveal. Without story mode it is an ordinary section: art, then text.
 */
function Chapter({ id, title, live, content, first, last, reveal = 'iris', revealAt = '50% 60%', build, art, className = '', children }) {
  const ref = useRef(null)
  const buildRef = useRef(build)

  useLayoutEffect(() => {
    if (!live) return undefined
    const el = ref.current
    const stage = el.firstElementChild
    const cleanups = []
    const ctx = gsap.context(() => {
      const vw = () => stage.offsetWidth
      const vh = () => stage.offsetHeight
      // One world unit in pixels, as the CSS resolved it for this screen
      const world = el.querySelector('.st-world')
      const u = () => parseFloat(getComputedStyle(world).height) / Number(world.style.getPropertyValue('--h'))
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${content * vh()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      tl.set({}, {}, content)
      if (!first) {
        const [from, to] = REVEALS[reveal](revealAt)
        tl.fromTo('.st-clip', from, { ...to, duration: 1, ease: reveal === 'clouds' ? 'none' : 'power2.in' }, 0)
        if (reveal === 'clouds') {
          tl.fromTo('.st-cloudbank', { y: () => vh() * 0.74 }, { y: () => -vh() * 0.26, duration: 1 }, 0)
          tl.to('.st-cloudbank', { y: () => -vh() * 0.6, duration: 0.34 }, 1)
        }
      }
      // Hidden scenes are not painted and their idle animations stop.
      ScrollTrigger.create({
        trigger: el,
        start: 'top 2px',
        end: last ? 'bottom top' : 'bottom bottom',
        toggleClass: { targets: stage, className: 'is-on' },
      })
      buildRef.current?.({ tl, el, stage, vw, vh, u, portrait: () => vw() < vh(), onCleanup: (fn) => cleanups.push(fn) })
    }, el)
    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
      stage.classList.remove('is-on')
    }
  }, [live, content, first, last, reveal, revealAt])

  return (
    <section
      ref={ref}
      id={id}
      aria-label={title}
      className={`st-chapter st-${id} ${className}`}
      style={{ '--len': first || last ? content + (last ? 1 : 2) : content + 2 }}
    >
      <div className="st-stage">
        <div className="st-clip">
          <div className="st-art">{art}</div>
          <div className="st-copy">{children}</div>
        </div>
        {reveal === 'clouds' ? <CloudBank /> : null}
      </div>
    </section>
  )
}

export default Chapter
