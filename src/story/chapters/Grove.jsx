import Chapter from '../Chapter'
import { beat, createWalker, each, gsap } from '../motion'
import { BLOOMS, World } from '../art'
import Walker from '../Walker'
import { Cloud, g, Leaf, Sparkle } from '../../components-home/illustrations/parts'
import { capabilities, skills } from '../../components-home/homeData'

const CONTENT = 3.7
const GROUND = 772
const xOf = (i) => 200 + i * 240
const heightOf = (value) => 60 + value * 3.3
const FROM = 0.75
const TO = 2.75

function build({ tl, el, u, vw, onCleanup }) {
  const walker = createWalker(el.querySelector('.st-walker'))
  onCleanup(walker.destroy)

  // Wide screens see the whole grove; narrow ones follow the walk.
  const camera = (x) => {
    const w = 1600 * u()
    if (w <= vw() * 1.12) return (vw() - w) / 2
    return gsap.utils.clamp(vw() - w, 0, vw() * 0.5 - x * u())
  }
  const span = TO - FROM
  const steps = 16
  gsap.set('.st-grove-cam', { x: () => camera(0) })
  for (let i = 0; i < steps; i += 1) {
    const x0 = (1720 / steps) * i - 60
    const x1 = (1720 / steps) * (i + 1) - 60
    tl.fromTo('.st-grove-cam', { x: () => camera(x0) }, { x: () => camera(x1), duration: span / steps, immediateRender: false }, FROM + (span / steps) * i)
  }
  tl.fromTo('.st-grove-walker', { x: () => -60 * u() }, { x: () => 1660 * u(), duration: span }, FROM)
  const proxy = { d: 0 }
  tl.to(proxy, { d: 1500, duration: span, onUpdate: () => walker.to(proxy.d) }, FROM)

  skills.forEach((s, i) => {
    const t = FROM + ((xOf(i) + 20) / 1720) * span
    const plant = `.st-plant--${i}`
    tl.fromTo(`${plant} .st-stem`, { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.34, ease: 'power1.out' }, t)
    each(tl, `${plant} .st-plantleaf`, { scale: 0 }, { scale: 1, duration: 0.2, ease: 'back.out(2)' }, t + 0.12, 0.06)
    tl.fromTo(`${plant} .st-bloom`, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.3, ease: 'back.out(1.7)' }, t + 0.26)
    tl.fromTo(`${plant} .st-sign`, { y: 130 }, { y: 0, duration: 0.2, ease: 'back.out(1.5)' }, t + 0.05)
  })

  beat(tl, '.st-grove-head', 0.75, 2.75)
  tl.fromTo('.st-tagline', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 2.85)
  tl.fromTo('.st-tag', { yPercent: -260, rotate: (i) => (i % 2 ? 16 : -16) }, { yPercent: 0, rotate: (i) => (i % 2 ? 2.5 : -2), duration: 0.35, stagger: 0.05, ease: 'back.out(1.4)' }, 2.85)
}

const art = (
  <>
    <div className="st-fill st-sky-grove" />
    <div className="st-grove-cam st-pan">
      <World>
        {/* The glasshouse */}
        <g fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="9">
          <path d="M-60 780V420C-60 60 1660 60 1660 420V780" />
          <path d="M-60 430H1660M200 780V268M500 780V190M800 780V166M1100 780V190M1400 780V268" strokeWidth="5" />
          <path d="M800 166C500 200 200 260 -60 430M800 166C1100 200 1400 260 1660 430" strokeWidth="5" />
        </g>
        <Cloud x={260} y={90} s={0.6} tone="aqua" d={-3} />
        <Cloud x={1120} y={60} s={0.7} tone="blue" d={-8} t={24} />
        <path d="M-100 800C200 700 420 760 700 730C1000 700 1300 760 1720 710V900H-100Z" fill={g('leaf')} opacity="0.65" />
        <path d={`M-100 ${GROUND}H1720V900H-100Z`} fill="#8a6fa8" />
        <path d={`M-100 ${GROUND}H1720V${GROUND + 26}H-100Z`} fill="#a5dcc2" />
        {skills.map((s, i) => {
          const h = heightOf(s.value)
          const x = xOf(i)
          const bend = i % 2 ? 26 : -26
          return (
            <g key={s.label} className={`st-plant st-plant--${i}`}>
              <path className="st-stem" pathLength="1" d={`M${x} ${GROUND + 6}C${x + bend} ${GROUND - h * 0.35} ${x - bend} ${GROUND - h * 0.7} ${x} ${GROUND - h}`} fill="none" stroke="#6cae8d" strokeWidth="13" strokeLinecap="round" />
              {[0.28, 0.5, 0.72].map((f, k) => (
                <g key={f} transform={`translate(${x + (k % 2 ? 1 : -1) * 2} ${GROUND - h * f})`}>
                  <g className="st-plantleaf">
                    <Leaf x={0} y={0} len={62} w={20} r={k % 2 ? 62 : -62} d={-k} tone={i % 2 ? 'leaf' : 'mint'} />
                  </g>
                </g>
              ))}
              <g transform={`translate(${x} ${GROUND - h})`}>
                <g className="st-bloom">
                  <g className="st-bloom__hover">
                    <circle r="92" fill="transparent" />
                    {BLOOMS[s.label]}
                  </g>
                </g>
              </g>
              <g className="st-sign">
                <rect x={x - 8} y="826" width="16" height="80" fill="#a87470" />
                <rect x={x - 104} y="804" width="208" height="58" rx="14" fill={g('cream')} />
                <text x={x - 88} y="841" fontSize="25" fill="#2d2148" className="st-svgtype">{s.label}</text>
                <text x={x + 88} y="840" fontSize="20" textAnchor="end" fill="#8a5fb0" className="st-svgtype">{s.value}</text>
              </g>
            </g>
          )
        })}
        <Sparkle x={420} y={330} />
        <Sparkle x={1040} y={300} s={0.8} d={-1.6} />
      </World>
      <div className="st-grove-walker">
        <Walker />
      </div>
    </div>
  </>
)

function Grove({ live }) {
  return (
    <Chapter id="skills" title="The grove: skills" live={live} content={CONTENT} reveal="hill" build={build} art={art}>
      <div className="st-beat st-beat--top st-grove-head">
        <h2 className="st-title">Skills I planted, and keep watering</h2>
      </div>
      <ul className="st-visually-hidden">
        {skills.map((s) => (
          <li key={s.label}>
            {s.label}: {s.value} out of 100
          </li>
        ))}
      </ul>
      <div className="st-tagline">
        <ul className="st-tags" aria-label="My capabilities">
          {capabilities.map((c) => (
            <li key={c.label} className="st-tag">
              <img src={c.icon} alt="" width="24" height="24" />
              {c.label}
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  )
}

export default Grove
