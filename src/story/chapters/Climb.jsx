import Chapter from '../Chapter'
import { beat, createWalker, gsap } from '../motion'
import { Stars, World } from '../art'
import Walker from '../Walker'
import { Cloud, g, Leaf } from '../../components-home/illustrations/parts'
import { facts } from '../../components-home/homeData'
import { climb } from '../storyData'

const H = 2600
const TRAIL = 'M800 2500C980 2490 1220 2440 1300 2310C1220 2180 980 2130 890 1970C980 1840 1230 1790 1290 1640C1200 1510 1010 1470 960 1310C1010 1190 1170 1130 1200 990C1190 880 1165 780 1160 646'
const CAMPS = [[1300, 2310], [890, 1970], [1290, 1640], [960, 1310], [1200, 990]]
const FROM = 0.7
const TO = 6
const CONTENT = 7.2

function build({ tl, el, u, vw, vh, portrait, onCleanup }) {
  const walker = createWalker(el.querySelector('.st-walker'))
  onCleanup(walker.destroy)
  const trail = el.querySelector('.st-trailpath')
  const length = trail.getTotalLength()
  const pts = Array.from({ length: 401 }, (_, i) => {
    const p = trail.getPointAtLength((length * i) / 400)
    return [p.x, p.y]
  })
  const fractions = CAMPS.map(([cx, cy]) => {
    let best = 0
    pts.forEach(([x, y], i) => {
      if (Math.hypot(x - cx, y - cy) < Math.hypot(pts[best][0] - cx, pts[best][1] - cy)) best = i
    })
    return best / 400
  })

  const man = el.querySelector('.st-climber')
  const cam = el.querySelector('.st-climb-cam')
  const back = el.querySelector('.st-climb-back')
  const lit = el.querySelectorAll('.st-trail-lit')
  const state = { f: 0 }
  const place = () => {
    const i = Math.min(399, Math.floor(state.f * 400))
    const k = state.f * 400 - i
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k
    const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k
    const s = u()
    gsap.set(man, { x: x * s, y: (y - H) * s })
    walker.face(pts[i + 1][0] >= pts[i][0] ? 1 : -1)
    walker.to(state.f * length * 2.1)
    // Follow the climber, but never show past the edges of the world
    const worldW = 1600 * s
    const camX = portrait() ? vw() * 0.5 - x * s : gsap.utils.clamp(Math.min(0, vw() - worldW), Math.max(0, vw() - worldW), vw() - worldW)
    const camY = gsap.utils.clamp(0, H * s - vh(), (H - y) * s - vh() * (portrait() ? 0.2 : 0.36))
    gsap.set(cam, { x: camX, y: camY })
    gsap.set(back, { y: camY * 0.3 })
    lit.forEach((p) => p.setAttribute('stroke-dashoffset', String(1 - state.f)))
  }
  lit.forEach((p) => p.setAttribute('stroke-dasharray', '1 1'))
  place()
  tl.to(state, { f: 1, duration: TO - FROM, onUpdate: place }, FROM)
  tl.fromTo('.st-sky-night', { opacity: 0 }, { opacity: 1, duration: 3 }, 2.2)

  climb.forEach((_, i) => {
    const t = FROM + (TO - FROM) * fractions[i]
    const next = i < CAMPS.length - 1 ? FROM + (TO - FROM) * fractions[i + 1] : TO + 0.42 // the last stop has the most to read
    beat(tl, `.st-climbbeat--${i}`, Math.max(0.85, t - 0.32), Math.min(t + (i < CAMPS.length - 1 ? 0.42 : 0.7), next - 0.47))
    tl.fromTo(`.st-camp--${i} .st-campglow`, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.12 }, t - 0.02)
    tl.fromTo(`.st-camp--${i} .st-campflag`, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.14, ease: 'back.out(2)' }, t)
  })
  beat(tl, '.st-view', TO + 0.12)
}

const art = (
  <>
    <div className="st-fill st-sky-dusk" />
    <div className="st-fill st-sky-night">
      <World className="st-starfield">
        <Stars n={80} h={760} />
      </World>
    </div>
    <World h={1500} className="st-climb-back">
      <path d="M-100 1500V900L180 560L360 760L620 380L860 720L1080 500L1360 820L1700 600V1500Z" fill="#574a94" opacity="0.55" />
      <path d="M620 380L560 468L620 500L676 460ZM180 560L128 624L184 650L232 616Z" fill="#fff" opacity="0.3" />
    </World>
    <div className="st-climb-cam">
      <World h={H}>
        <path d="M420 2600C560 2440 640 2300 700 2080C760 1860 760 1640 830 1420C890 1220 930 1000 1010 820C1060 710 1100 640 1160 640C1220 640 1270 720 1330 860C1420 1060 1480 1300 1560 1560C1640 1820 1800 2100 1900 2600Z" fill="#7466b4" />
        <path d="M1160 640C1220 640 1270 720 1330 860C1420 1060 1480 1300 1560 1560C1640 1820 1800 2100 1900 2600H1500C1560 2100 1380 1900 1420 1500C1440 1200 1260 1000 1160 640Z" fill="#54478f" />
        <path d="M1160 640C1120 640 1086 696 1052 760L1096 800L1130 760L1172 816L1216 770L1262 800L1300 790C1260 700 1210 640 1160 640Z" fill="#fff4fb" />
        {[[980, 2200], [1420, 2050], [840, 1620], [1180, 1330], [1380, 1240]].map(([x, y], i) => (
          <path key={x} d={`M${x} ${y}L${x + 60} ${y - 34}L${x + 128} ${y - 8}L${x + 150} ${y + 26}H${x - 14}Z`} fill={g(i % 2 ? 'stone' : 'lilac')} opacity="0.75" />
        ))}
        {[[700, 2470], [1120, 2330], [1400, 2360], [780, 2040], [1100, 1740], [1420, 1660], [900, 1380]].map(([x, y], i) => (
          <g key={x + y}>
            <rect x={x - 7} y={y - 20} width="14" height="34" fill="#a87470" />
            <path d={`M${x} ${y - 150}L${x + 46} ${y - 70}H${x + 24}L${x + 58} ${y - 14}H${x - 58}L${x - 24} ${y - 70}H${x - 46}Z`} fill={g(i % 2 ? 'leaf' : 'aqua')} />
          </g>
        ))}
        <path className="st-trailpath" d={TRAIL} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 22" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path className="st-trail-lit" pathLength="1" d={TRAIL} strokeWidth="22" strokeOpacity="0.2" />
          <path className="st-trail-lit" pathLength="1" d={TRAIL} strokeWidth="6" />
        </g>
        {CAMPS.map(([x, y], i) => (
          <g key={x + y} className={`st-camp st-camp--${i}`}>
            <circle className="st-campglow" cx={x + 70} cy={y - 40} r="130" fill="url(#il-ember)" />
            <path d={`M${x + 30} ${y + 8}L${x + 92} ${y - 88}L${x + 154} ${y + 8}Z`} fill={g(['peach', 'butter', 'aqua', 'orchid', 'leaf'][i])} />
            <path d={`M${x + 92} ${y - 88}L${x + 74} ${y + 8}H${x + 112}Z`} fill="#3b3170" opacity="0.55" />
            <path d={`M${x - 46} ${y + 6}V${y - 128}`} stroke="#ffeab0" strokeWidth="8" strokeLinecap="round" />
            <g className="st-campflag">
              <path d={`M${x - 42} ${y - 126}L${x + 34} ${y - 100}L${x - 42} ${y - 74}Z`} fill={g(['pink', 'mint', 'butter', 'aqua', 'pink'][i])} />
            </g>
          </g>
        ))}
        <Cloud x={1360} y={1760} s={1.1} tone="violet" t={24} />
        <Cloud x={1300} y={980} s={0.9} tone="blue" d={-6} t={28} />
        <Cloud x={1330} y={600} s={0.8} tone="violet" d={-3} t={26} />
        {[[480, 2590], [560, 2590], [1500, 2590]].map(([x, y], i) => (
          <Leaf key={x} x={x} y={y} len={90} w={24} r={i * 20 - 20} />
        ))}
      </World>
      <div className="st-climber">
        <Walker />
      </div>
    </div>
  </>
)

function Climb({ live }) {
  return (
    <Chapter id="journey" title="Experience" live={live} content={CONTENT} reveal="hill" build={build} art={art}>
      {climb.map((c, i) => (
        <div key={c.when} className={`st-beat st-beat--side st-beat--light st-climbbeat--${i}`}>
          <p className="st-year">{c.when}</p>
          <h2 className="st-title st-title--md">{c.title}</h2>
          <p className="st-mission__kind">{c.place}</p>
          <p className="st-text">{c.body}</p>
        </div>
      ))}
      <div className="st-beat st-beat--side st-beat--light st-view">
        <h2 className="st-title st-title--md">The view from up here</h2>
        <ul className="st-facts">
          {facts.map((f) => (
            <li key={f.label}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  )
}

export default Climb
