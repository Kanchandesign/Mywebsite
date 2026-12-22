// What surrounds every case study: the links at the top, the picture, the next project and the site's footer.
import Designer from '../components-home/illustrations/Designer'
import { connect } from '../components-home/aboutData'
import { featuredProjects } from '../components-home/homeData'
import { casePaths } from '../routes'
import { Balloon, MissionIsland } from '../story/art'
import { missionThemes } from '../story/storyData'
import { MotionSwitch, StoryLink } from '../story/ui'
import { caseData, caseOrder } from './caseData'

export const nameOf = (id) => featuredProjects.find((p) => p.projectId === id)

const after = (id) => nameOf(caseOrder[(caseOrder.indexOf(id) + 1) % caseOrder.length])

export function Crumbs({ id }) {
  const at = caseOrder.indexOf(id)
  const previous = nameOf(caseOrder.at(at - 1))
  const next = after(id)
  return (
    <div className="cp-crumbs">
      <p>
        <a href="/#work">← All work</a>
        <span>{at < 0 ? 'Experiment' : `Case study ${at + 1} of ${caseOrder.length}`}</span>
      </p>
      {at < 0 ? null : (
        <nav aria-label="Other case studies">
          <a href={casePaths[previous.projectId]}>Previous: {previous.title}</a>
          <a href={casePaths[next.projectId]}>Next: {next.title}</a>
        </nav>
      )}
    </div>
  )
}

/** The main screen, or a row of phone screens, with the project's island in front of it. */
export function TopPicture({ id, image, clear }) {
  return (
    <div className={`cp-top__picture${clear ? ' is-clear' : ''}`}>
      {Array.isArray(image) ? (
        <div className="cp-phones">
          {image.map((i) => (
            <img key={i.src} src={i.src} alt={i.alt} width={i.w} height={i.h} fetchPriority="high" />
          ))}
        </div>
      ) : (
        <img className="cp-lead" src={image.src} alt={image.alt} width={image.w} height={image.h} fetchPriority="high" />
      )}
      <div className="cp-island">
        <MissionIsland prop={missionThemes[id].prop}>
          <g transform="translate(-20 28) scale(0.65)">
            <Designer />
          </g>
        </MissionIsland>
      </div>
    </div>
  )
}

export function NextCase({ id, line }) {
  const next = after(id)
  const { accent, pop } = caseData[next.projectId]
  return (
    <a className="cp-next" href={casePaths[next.projectId]} style={{ '--accent': accent, '--pop': pop }}>
      <span className="cp-next__balloon">
        <Balloon />
      </span>
      <span className="cp-wrap cp-next__grid">
        <span>
          <span className="cp-next__label">Next case study</span>
          <span className="cp-next__title">{next.title}</span>
          <span className="cp-next__kind">{line ?? next.category}</span>
        </span>
        <span className="cp-next__screen" style={{ background: next.background }}>
          <img src={next.image} alt="" width="600" height="440" loading="lazy" />
        </span>
      </span>
    </a>
  )
}

/** The footer of every page but the homepage, whose last scene says the same thing. */
export function SiteFooter({ live, setLive }) {
  return (
    <footer className="cp-end">
      <div className="cp-wrap cp-connect">
        <div>
          <h2 className="cp-h2">I’m looking for my next product design role.</h2>
          <p className="cp-text">If you’re hiring for AI, SaaS or complex products, I’d love to talk.</p>
          <p className="st-actions">
            <StoryLink href={connect[0].href}>Email me</StoryLink>
            <StoryLink href="/resume.pdf?v=20261223" newTab quiet>
              View resume
            </StoryLink>
          </p>
        </div>
        <ul className="cp-links">
          {connect.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span>{c.label}</span>
                <strong>{c.value}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="cp-wrap cp-end__row">
        <p>© {new Date().getFullYear()} Kanchan Singh. All rights reserved.</p>
        <MotionSwitch live={live} setLive={setLive} />
      </div>
    </footer>
  )
}
