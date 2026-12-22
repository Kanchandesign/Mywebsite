import Chapter from '../Chapter'
import { beat, gsap } from '../motion'
import { Balloon, MissionIsland, World } from '../art'
import { Cloud } from '../../components-home/illustrations/parts'
import { featuredProjects } from '../../components-home/homeData'
import { casePaths } from '../../routes'
import { missionThemes } from '../storyData'
import { StoryLink } from '../ui'

const HOLD = 0.78
const TRAVEL = 0.46
export const arrival = (i) => 1 + i * (HOLD + TRAVEL)
const MAP = arrival(3) + HOLD
const CONTENT = MAP + 1.15
const SPOTS = [[0, 0], [1500, -440], [3000, 160], [4500, -320]]

function build({ tl, el, vw, vh, portrait }) {
  const isles = Array.from(el.querySelectorAll('.st-isle'))
  const center = (isle) => [isle.offsetLeft + isle.offsetWidth / 2, isle.offsetTop + isle.offsetHeight / 2]
  const camera = (i) => ({
    x: () => vw() * (portrait() ? 0.5 : 0.69) - center(isles[i])[0],
    y: () => vh() * (portrait() ? 0.68 : 0.56) - center(isles[i])[1],
  })

  gsap.set('.st-sea', { transformOrigin: '0 0', ...camera(0), scale: 1 })
  tl.fromTo(isles[0], { yPercent: 60 }, { yPercent: 0, duration: 0.7, ease: 'power2.out' }, 0.35)
  for (let i = 1; i < isles.length; i += 1) {
    const from = camera(i - 1)
    const to = camera(i)
    const t = arrival(i) - TRAVEL
    tl.fromTo('.st-sea', from, { ...to, duration: TRAVEL, ease: 'power2.inOut', immediateRender: false }, t)
    // The balloon swings across the frame while the world moves the other way
    tl.to('.st-balloon', { xPercent: portrait() ? -90 : -130, rotate: 9, scale: 1.35, duration: TRAVEL / 2, ease: 'sine.in' }, t)
    tl.to('.st-balloon', { xPercent: 0, rotate: 0, scale: 1, duration: TRAVEL / 2, ease: 'sine.out' }, t + TRAVEL / 2)
  }
  tl.fromTo('.st-sky-far', { x: 0 }, { x: () => -vw() * 0.35, duration: MAP - 1 }, 1)
  tl.fromTo('.st-sky-near', { x: () => vw() * 0.2 }, { x: () => -vw() * 3.2, duration: MAP - 1 }, 1)

  isles.forEach((isle, i) => {
    tl.fromTo(isle.querySelector('.st-flag'), { yPercent: 105 }, { yPercent: 0, duration: 0.2, ease: 'back.out(1.8)' }, arrival(i) - 0.02)
    tl.fromTo(isle.querySelector('.st-screen'), { rotateY: i % 2 ? 26 : -26, scale: 0.9 }, { rotateY: i % 2 ? -5 : 5, scale: 1, duration: 0.5, ease: 'power2.out' }, arrival(i) - 0.32)
  })
  el.querySelectorAll('.st-mission').forEach((m, i) => beat(tl, m, arrival(i) - 0.14, arrival(i) + HOLD - 0.1))

  // Pull back: all four islands on one map
  // (two by two on narrow screens, where a row of four would be tiny)
  const spot = (i) =>
    portrait()
      ? [isles[3].offsetLeft + (i % 2) * isles[0].offsetWidth * 1.08, isles[3].offsetTop + Math.floor(i / 2) * isles[0].offsetHeight * 1.12]
      : [isles[i].offsetLeft, isles[i].offsetTop]
  const fit = () => {
    const xs = isles.map((n, i) => [spot(i)[0], spot(i)[0] + n.offsetWidth])
    const ys = isles.map((n, i) => [spot(i)[1], spot(i)[1] + n.offsetHeight])
    const grow = portrait() ? 0 : 0.7
    const [l, r] = [Math.min(...xs.map((a) => a[0])), Math.max(...xs.map((a) => a[1]))]
    const [t, b] = [Math.min(...ys.map((a) => a[0])), Math.max(...ys.map((a) => a[1]))]
    const s = Math.min((vw() * 0.92) / (r - l + isles[0].offsetWidth * grow), (vh() * 0.6) / (b - t + isles[0].offsetHeight * grow))
    return { s, x: vw() / 2 - ((l + r) / 2) * s, y: vh() * (portrait() ? 0.66 : 0.64) - ((t + b) / 2) * s }
  }
  tl.fromTo('.st-sea', { ...camera(3), scale: 1 }, { x: () => fit().x, y: () => fit().y, scale: () => fit().s, duration: 0.6, ease: 'power2.inOut', immediateRender: false }, MAP)
  isles.forEach((isle, i) => {
    tl.to(isle, { x: () => spot(i)[0] - isle.offsetLeft, y: () => spot(i)[1] - isle.offsetTop, scale: () => (portrait() ? 1 : 1.7), duration: 0.6, ease: 'power2.inOut' }, MAP)
  })
  tl.to('.st-sky-near', { y: () => vh() * 0.6, duration: 0.5, ease: 'power1.in' }, MAP)
  tl.to('.st-balloon', { y: () => -vh() * 0.7, duration: 0.5, ease: 'power1.in' }, MAP)
  beat(tl, '.st-missions-end', MAP + 0.42)
}

function Missions({ live, onOpenProject }) {
  const art = (
    <div className="st-fill st-sky-air">
      <World w={2400} className="st-sky-far">
        {[[80, 120], [620, 260], [1050, 90], [1500, 300], [1980, 150]].map(([x, y], i) => (
          <Cloud key={x} x={x} y={y} s={0.9} tone={['blue', 'aqua', 'violet'][i % 3]} d={-i * 4} t={24} />
        ))}
      </World>
      <div className="st-sea">
        {featuredProjects.map((p, i) => (
          <div key={p.projectId} className={`st-isle${p.experiment ? ' st-isle--small' : ''}`} style={{ '--x': SPOTS[i][0], '--y': SPOTS[i][1] }}>
            <div className="st-isle__float" style={{ animationDelay: `${i * -2}s` }}>
              <div className="st-flagbox" aria-hidden="true">
                <svg className="st-flag" viewBox="0 0 120 200">
                  <path d="M20 200V10" stroke="#a87470" strokeWidth="9" strokeLinecap="round" />
                  <path d="M24 14C56-2 78 34 114 16V80C78 98 56 62 24 78Z" fill={missionThemes[p.projectId].iris} />
                  <text x="66" y="62" fontSize="42" textAnchor="middle" fill="#fff" className="st-svgtype">{p.experiment ? '★' : i + 1}</text>
                </svg>
              </div>
              <MissionIsland prop={missionThemes[p.projectId].prop} />
              <button
                type="button"
                className="st-screen"
                tabIndex={-1}
                aria-hidden="true"
                style={{ background: p.background }}
                onClick={(e) => onOpenProject(p.projectId, e, missionThemes[p.projectId].iris)}
              >
                <img src={p.image} alt="" width="600" height="440" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="st-balloon">
        <Balloon />
      </div>
      <svg className="st-world st-sky-near" viewBox="0 0 7000 900" style={{ '--w': 7000, '--h': 900 }} aria-hidden="true">
        {[1500, 3000, 4500, 6000].map((x, i) => (
          <g key={x} opacity="0.92">
            <Cloud x={x} y={620 + (i % 2) * 60} s={2.6} tone={i % 2 ? 'aqua' : 'blue'} t={26} />
          </g>
        ))}
      </svg>
    </div>
  )

  return (
    <Chapter id="work" title="Work" live={live} content={CONTENT} reveal="clouds" build={build} art={art}>
      {featuredProjects.map((p, i) => (
        <article key={p.projectId} className={`st-beat st-beat--side st-mission${p.experiment ? ' st-mission--small' : ''}`}>
          <p className="st-year">{p.experiment ? 'Experiments' : `Case study ${i + 1} of ${featuredProjects.filter((f) => !f.experiment).length}`}</p>
          <h2 className={`st-title${p.experiment ? ' st-title--sm' : ''}`}>{p.title}</h2>
          <p className="st-mission__kind">{p.category}</p>
          <p className="st-text">{p.description}</p>
          <img className="st-mission__still" src={p.image} alt={`${p.title} product screens`} width="600" height="440" loading="lazy" />
          <p className="st-mission__tags">{p.tags}</p>
          <p className="st-actions">
            <StoryLink href={casePaths[p.projectId]} onClick={(e) => onOpenProject(p.projectId, e, missionThemes[p.projectId].iris)}>
              {p.experiment ? 'View the concept' : 'View case study'}
            </StoryLink>
          </p>
        </article>
      ))}
      <div className="st-beat st-beat--top st-missions-end">
        <h2 className="st-title">One habit across all of them: make the next decision clear.</h2>
      </div>
    </Chapter>
  )
}

export default Missions
