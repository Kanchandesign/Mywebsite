import Chapter from '../Chapter'
import { beat, createWalker, each, gsap } from '../motion'
import { CityPlace, MindPlace, SparkPlace, Stars, StormPlace, World } from '../art'
import Walker from '../Walker'
import { Cloud, g } from '../../components-home/illustrations/parts'
import { detours } from '../storyData'
import { StoryLink } from '../ui'

const CONTENT = 5.1
const SPEED = 1200 // world units per screen of scroll
const START = 0.3
const walked = (t) => 600 + SPEED * (t - START)
const at = (worldX) => START + (worldX - 600) / SPEED
// Where the walker is when each place is centre stage: a little short of it, so the landmark shows
const PLACES = [1920, 3180, 4440, 5700].map((x) => x - 270)

function build({ tl, el, u, vw, portrait, onCleanup }) {
  const walker = createWalker(el.querySelector('.st-walker'))
  onCleanup(walker.destroy)
  const screenX = () => vw() * (portrait() ? 0.42 : 0.52)
  const span = CONTENT - START

  gsap.set('.st-walkman', { x: screenX })
  const travel = (target, factor) =>
    tl.fromTo(
      target,
      { x: () => screenX() - 600 * factor * u() },
      { x: () => screenX() - walked(CONTENT) * factor * u(), duration: span },
      START,
    )
  travel('.st-walk-far', 0.22)
  travel('.st-walk-mid', 0.5)
  travel('.st-walk-near', 1)
  travel('.st-walk-front', 1.45)

  const proxy = { d: 0 }
  tl.to(proxy, { d: SPEED * span * 0.62, duration: span, onUpdate: () => walker.to(proxy.d) }, START)
  tl.fromTo('.st-thread', { attr: { x2: 600 } }, { attr: { x2: walked(CONTENT) }, duration: span }, START)

  // Weather and light
  const [, spark, city, mind] = PLACES.map(at)
  tl.to('.st-rain', { autoAlpha: 0, duration: 0.3 }, spark - 0.62)
  tl.fromTo('.st-sky-lamp', { opacity: 0 }, { opacity: 1, duration: 0.45 }, spark - 0.75)
  tl.fromTo('.st-sky-city', { opacity: 0 }, { opacity: 1, duration: 0.45 }, city - 0.75)
  tl.fromTo('.st-sky-mind', { opacity: 0 }, { opacity: 1, duration: 0.45 }, mind - 0.75)

  // The lamp switches on, the first logo draws itself, ideas pop out of it
  tl.fromTo('.st-lampcone', { opacity: 0 }, { opacity: 0.5, duration: 0.06 }, spark - 0.3)
  tl.fromTo('.st-lampbulb', { opacity: 0.2 }, { opacity: 1, duration: 0.06 }, spark - 0.3)
  tl.fromTo('.st-logo', { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4 }, spark - 0.28)
  each(tl, '.st-idea', { scale: 0, rotate: -40, y: 80, transformOrigin: '50% 50%' }, { scale: 1, rotate: 0, y: 0, duration: 0.22, ease: 'back.out(2)' }, spark - 0.18, 0.09)

  // The city builds itself
  each(tl, '.st-tower', { yPercent: 104 }, { yPercent: 0, duration: 0.4, ease: 'back.out(1.3)' }, city - 0.62, 0.08)
  each(tl, '.st-step', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.18, ease: 'back.out(1.6)' }, city - 0.3, 0.1)

  // The mind opens
  tl.fromTo('.st-mindlid', { rotate: 0, svgOrigin: '5900 458' }, { rotate: 62, svgOrigin: '5900 458', duration: 0.4, ease: 'power1.inOut' }, mind - 0.32)
  each(tl, '.st-mindflower', { scale: 0 }, { scale: 1, duration: 0.3, ease: 'back.out(1.8)' }, mind - 0.2, 0.05)

  el.querySelectorAll('.st-beat').forEach((b, i) => {
    beat(tl, b, i === 0 ? 0.85 : at(PLACES[i]) - 0.42, i === 3 ? undefined : at(PLACES[i]) + 0.4)
  })
}

const HILLS = Array.from({ length: 8 }, (_, i) => i * 620)

const art = (
  <>
    <div className="st-fill st-sky-storm" />
    <div className="st-fill st-sky-lamp">
      <World className="st-starfield">
        <Stars n={46} />
      </World>
    </div>
    <div className="st-fill st-sky-city" />
    <div className="st-fill st-sky-mind" />
    <World w={3400} className="st-walk-far">
      <g opacity="0.55">
        {HILLS.slice(0, 6).map((x, i) => (
          <path key={x} d={`M${x - 200} 900C${x - 40} ${560 + (i % 3) * 40} ${x + 260} ${540 + (i % 2) * 60} ${x + 720} 900Z`} fill={g(['stone', 'plum', 'lilac', 'sky', 'pink', 'aqua'][i])} />
        ))}
      </g>
      {[300, 760, 1180, 1620, 2050].map((x, i) => (
        <Cloud key={x} x={x} y={120 + (i % 3) * 70} s={0.8} tone={i < 2 ? 'violet' : i === 2 ? 'blue' : 'aqua'} d={-i * 3} t={22} />
      ))}
    </World>
    <World w={5200} className="st-walk-mid">
      {HILLS.map((x, i) => (
        <path key={x} d={`M${x - 160} 900C${x + 60} ${650 + (i % 2) * 34} ${x + 380} ${640 + (i % 3) * 26} ${x + 860} 900Z`} fill={g(i < 2 ? 'plum' : i < 4 ? 'stone' : i < 6 ? 'sky' : 'mint')} opacity="0.8" />
      ))}
    </World>
    <World w={7800} className="st-walk-near">
      <rect y="786" width="2660" height="120" fill="#6f679f" />
      <path d="M2560 786H3900V906H2480Z" fill="#a0628a" />
      <path d="M3840 786H5160V906H3760Z" fill="#f3d3a6" />
      <path d="M5080 786H7800V906H5000Z" fill="#a5dcc2" />
      <StormPlace />
      <SparkPlace />
      <CityPlace />
      <MindPlace />
      <path d="M600 800H7800" stroke="#fff" strokeOpacity="0.2" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 22" />
      <g stroke="#fff" strokeLinecap="round">
        <line className="st-thread" x1="600" x2="6400" y1="800" y2="800" strokeWidth="16" strokeOpacity="0.25" />
        <line className="st-thread" x1="600" x2="6400" y1="800" y2="800" strokeWidth="5" />
      </g>
    </World>
    <div className="st-walkman">
      <Walker />
    </div>
    <World w={10400} className="st-walk-front">
      {Array.from({ length: 15 }, (_, i) => {
        const x = 500 + i * 660
        return (
          <g key={x} opacity="0.92">
            <path d={`M${x - 90} 910C${x - 80} 850 ${x - 30} 836 ${x} 852C${x + 30} 826 ${x + 90} 850 ${x + 96} 910Z`} fill={g(i < 4 ? 'plum' : i < 7 ? 'orchid' : i < 10 ? 'butter' : 'leaf')} />
          </g>
        )
      })}
    </World>
    <div className="st-rain" aria-hidden="true" />
  </>
)

function Detours({ live }) {
  return (
    <Chapter id="about" title="The detours: how I got here" live={live} content={CONTENT} reveal="iris" revealAt="52% 82%" build={build} art={art}>
      {detours.map((d, i) => (
        <div key={d.when} className={`st-beat st-beat--side st-beat--${d.tone}`}>
          <p className="st-year">{d.when}</p>
          <h2 className="st-title">{d.title}</h2>
          <p className="st-text">{d.body}</p>
          {i === detours.length - 1 ? (
            <p className="st-actions">
              <StoryLink href="#about-me">Read the full story</StoryLink>
            </p>
          ) : null}
        </div>
      ))}
    </Chapter>
  )
}

export default Detours
