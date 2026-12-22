import { useRef, useState } from 'react'
import '../components/ProjectDetail.css'
import '../story/Story.css'
import './CasePage.css'
import { NarrativeBody } from '../components/ProjectDetail'
import { contactEmail, featuredProjects, socialLinks } from '../components-home/homeData'
import { projects } from '../data/projects'
import Designer from '../components-home/illustrations/Designer'
import { IllustrationDefs } from '../components-home/illustrations/parts'
import { Balloon, MissionIsland } from '../story/art'
import { gsap, useMotionPreference } from '../story/motion'
import { missionThemes } from '../story/storyData'
import SiteNav from '../story/SiteNav'
import { MotionSwitch, StoryLink } from '../story/ui'
import { casePaths } from '../routes'
import { caseData, caseOrder } from './caseData'
import { animateOpening, animateReading, animateTrail, BigTitle, LitText, scrub, Scribble, TrailRail, usePageMotion } from './kit'

const nameOf = (id) => featuredProjects.find((p) => p.projectId === id)
const external = { target: '_blank', rel: 'noopener noreferrer' }

/** An image that opens full size. */
function Zoomable({ image }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <div className="cp-shot">
      <button
        type="button"
        onClick={() => {
          setOpen(true)
          dialog.current.showModal()
        }}
      >
        <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" />
        <span className="st-visually-hidden">Enlarge</span>
      </button>
      <dialog ref={dialog} className="cp-zoom" onClick={() => dialog.current.close()} onClose={() => setOpen(false)} aria-label="Enlarged screen">
        {open ? <img src={image.src} alt={image.alt} width={image.w} height={image.h} /> : null}
        <button type="button">Close</button>
      </dialog>
    </div>
  )
}

function Gallery({ images }) {
  const track = useRef(null)
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)
  const [edge, setEdge] = useState({ start: true, end: images.length < 2 })

  const measure = () => {
    const el = track.current
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  const step = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: 'smooth' })
  const show = (img) => {
    setOpen(img)
    dialog.current.showModal()
  }

  return (
    <>
      <ul ref={track} className={`cp-gallery${images.length === 1 ? ' cp-gallery--one' : ''}`} onScroll={measure}>
        {images.map((img) => (
          <li key={img.src}>
            <button type="button" onClick={() => show(img)} aria-label={`Enlarge: ${img.label}`}>
              <img src={img.src} alt="" width={img.w} height={img.h} loading="lazy" />
            </button>
            <p>{img.label}</p>
          </li>
        ))}
      </ul>
      {images.length > 1 ? (
        <div className="cp-gallery__nav">
          <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous screens">
            ←
          </button>
          <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="More screens">
            →
          </button>
        </div>
      ) : null}
      <dialog ref={dialog} className="cp-zoom" onClick={() => dialog.current.close()} onClose={() => setOpen(null)} aria-label={open?.label}>
        {open ? <img src={open.src} alt={open.label} width={open.w} height={open.h} /> : null}
        <button type="button">Close</button>
      </dialog>
    </>
  )
}

function animate(q) {
  animateOpening(q)
  animateReading(q)
  animateTrail(q)

  gsap.fromTo(q('.cp-next__balloon'), { yPercent: 70 }, { yPercent: -30, ease: 'none', scrollTrigger: scrub(q('.cp-next'), 'top bottom', 'bottom top') })
}

const SUMMARY = [
  ['problem', 'Problem'],
  ['role', 'My role'],
  ['decision', 'Key decision'],
  ['result', 'Result'],
  ['change', 'What I’d change'],
]

/** The video's own player loads only when someone asks for it. */
function Video({ video }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="cp-video__frame">
      {playing ? (
        <iframe src={video.src} title={video.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <img src={video.poster} alt="" width="1024" height="896" loading="lazy" />
          <span>Play the walkthrough</span>
        </button>
      )}
    </div>
  )
}

/** A titled piece of the story: heading on one side, words on the other. */
function Words({ part, number }) {
  const id = `cp-${part.tag.toLowerCase().replaceAll(' ', '-')}`
  return (
    <section className={`cp-made cp-wrap cp-words${part.wide ? ' cp-words--wide' : ''}`} aria-labelledby={id}>
      <div>
        <p className="cp-tag">
          <b>{number}</b> {part.tag}
        </p>
        <h2 id={id} className="cp-h2">
          {part.title}
        </h2>
      </div>
      <div className="cp-chapter cs">
        <NarrativeBody section={part.body} />
      </div>
      {part.image ? <Zoomable image={part.image} /> : null}
    </section>
  )
}

/** A case study: a summary, the main decisions beside their screens, then the detail on request. */
function CasePage({ id }) {
  const project = projects.find((p) => p.id === id)
  const root = useRef(null)
  const [live, setLive] = useMotionPreference()
  const study = project.caseStudy
  const data = caseData[project.id]
  const card = nameOf(project.id)
  const at = caseOrder.indexOf(project.id)
  const next = nameOf(caseOrder[(at + 1) % caseOrder.length])
  const others = data.experiment ? [] : [nameOf(caseOrder.at(at - 1)), next]
  const nextData = caseData[next.projectId]
  let step = 0
  const num = () => String((step += 1)).padStart(2, '0')

  usePageMotion(root, live, animate)

  return (
    <div ref={root} className="cp" style={{ '--accent': data.accent, '--pop': data.pop, '--paper': data.paper }}>
      <IllustrationDefs />
      <SiteNav current="Work" />

      <main>
        <div className="cp-head cp-wrap">
          <div className="cp-crumbs">
            <p>
              <a href="/#work">← All work</a>
              <span>{data.experiment ? 'Experiment' : `Case study ${at + 1} of ${caseOrder.length}`}</span>
            </p>
            {others.length ? (
              <nav aria-label="Other case studies">
                <a href={casePaths[others[0].projectId]}>Previous: {others[0].title}</a>
                <a href={casePaths[others[1].projectId]}>Next: {others[1].title}</a>
              </nav>
            ) : null}
          </div>

          <div className="cp-top">
            <div className="cp-top__words">
              <BigTitle text={card.title} />
              {data.headline ? <p className="cp-headline-text">{data.headline}</p> : null}
              <p className={`cp-summary${data.headline ? ' cp-summary--small' : ''}`}>{data.tagline}</p>
              <dl className="cp-brief">
                {SUMMARY.map(([key, label]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{data.summary[key]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="cp-top__picture">
              <img className="cp-lead" src={data.lead.src} alt={data.lead.alt} width={data.lead.w} height={data.lead.h} fetchPriority="high" />
              <div className="cp-island">
                <MissionIsland prop={missionThemes[project.id].prop}>
                  <g transform="translate(-20 28) scale(0.65)">
                    <Designer />
                  </g>
                </MissionIsland>
              </div>
            </div>
          </div>
          <Scribble />

          <dl className="cp-facts">
            {study.meta
              .filter((m) => m.label !== 'Role')
              .map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            {study.link ? (
              <div>
                <dt>Elsewhere</dt>
                <dd>
                  <a href={study.link.url} {...external}>
                    {study.link.label}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <section className="cp-problem cp-wrap" aria-labelledby="cp-problem">
          <h2 id="cp-problem" className="cp-tag">
            <b>{num()}</b> The problem
          </h2>
          <div>
            <LitText text={data.problem} />
            {data.problemBody ? (
              <div className="cp-chapter cs cp-problem__body">
                <NarrativeBody section={data.problemBody} />
              </div>
            ) : null}
          </div>
        </section>

        {data.beforeDecisions?.map((part) => (
          <Words key={part.tag} part={part} number={num()} />
        ))}

        <section className={`cp-solve${data.beforeDecisions ? ' cp-solve--after' : ''}`} aria-labelledby="cp-solve">
          <div className="cp-wrap">
            <p className="cp-tag">
              <b>{num()}</b> The decisions
            </p>
            <h2 id="cp-solve" className="cp-h2">
              {data.decisionsTitle}
            </h2>
            {data.decisionsIntro ? <p className="cp-text">{data.decisionsIntro}</p> : null}
            <ol className="cp-trail cp-decisions">
              <TrailRail />
              {data.decisions.map((d, i) => (
                <li key={d.title} className="cp-move">
                  <span className="cp-move__stop" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.why}</p>
                    {d.steps ? (
                      <ol className="cp-chose cp-steps">
                        {d.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    ) : null}
                    <dl>
                      {d.chose ? (
                        <div className="cp-chose">
                          <dt>{project.id === 2 ? 'We chose' : 'I chose'}</dt>
                          <dd>{d.chose}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>{project.id === 2 ? 'We rejected' : 'I rejected'}</dt>
                        <dd>{d.rejected}</dd>
                      </div>
                      {d.cost ? (
                        <div>
                          <dt>What it cost</dt>
                          <dd>{d.cost}</dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>
                  {d.image ? <Zoomable image={d.image} /> : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {data.stages ? (
          <section className="cp-made cp-wrap" aria-labelledby="cp-stages">
            <p className="cp-tag">
              <b>{num()}</b> Reading the screens
            </p>
            <h2 id="cp-stages" className="cp-h2">
              {data.stages.title}
            </h2>
            <p className="cp-text">{data.stages.body}</p>
            <ol className="cp-stages">
              {data.stages.rows.map(([name, body]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {data.afterDecisions?.map((part) => (
          <Words key={part.tag} part={part} number={num()} />
        ))}

        {data.safety ? (
          <section className="cp-made cp-wrap" aria-labelledby="cp-safety">
            <p className="cp-tag">
              <b>{num()}</b> Care
            </p>
            <h2 id="cp-safety" className="cp-h2">
              {data.safety.title}
            </h2>
            <p className="cp-text">{data.safety.body}</p>
            <h3 className="cp-h3">{data.safety.listTitle}</h3>
            <ul className="cp-safety">
              {data.safety.items.map((s) => (
                <li key={s.title}>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {data.video ? (
          <section className="cp-video cp-wrap" aria-labelledby="cp-video">
            <p className="cp-tag">
              <b>{num()}</b> Walkthrough
            </p>
            <h2 id="cp-video" className="cp-h2">
              Watch it work
            </h2>
            <Video video={data.video} />
          </section>
        ) : null}

        {data.system ? (
          <section className="cp-made cp-wrap" aria-labelledby="cp-made">
            <p className="cp-tag">
              <b>{num()}</b> The system
            </p>
            <h2 id="cp-made" className="cp-h2">
              {data.system.title}
            </h2>
            <Zoomable image={data.system.image} />
          </section>
        ) : null}

        {data.gallery ? (
          <section className="cp-work" aria-labelledby="cp-work">
            <div className="cp-wrap">
              <p className="cp-tag">
                <b>{num()}</b> More screens
              </p>
              <h2 id="cp-work" className="cp-h2">
                {data.gallery.length > 1 ? 'A closer look at the work' : 'In use'}
              </h2>
            </div>
            <Gallery images={data.gallery} />
          </section>
        ) : null}

        {data.ending?.map((part) => (
          <Words key={part.tag} part={part} number={num()} />
        ))}

        {data.outcome ? (
        <section className="cp-made cp-wrap" aria-labelledby="cp-outcome">
          <p className="cp-tag">
            <b>{num()}</b> Where it landed
          </p>
          <h2 id="cp-outcome" className="cp-h2">
            {data.outcome.title}
          </h2>
          <div className="cp-outcome">
            <p className="cp-text">{data.outcome.body}</p>
            <div>
              <h3>{data.outcome.nextTitle}</h3>
              <ul>
                {data.outcome.next.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        ) : null}

        {study.sections.length ? (
        <section className="cp-full cp-wrap" aria-labelledby="cp-full">
          <div className="cp-full__intro">
            <p className="cp-tag">
              <b>{num()}</b> More detail
            </p>
            <h2 id="cp-full" className="cp-h2">
              How I got there
            </h2>
            <p className="cp-text">Context, assumptions, direction and what I learned. Open as many as you like.</p>
          </div>
          <div className="cp-chapters">
            {study.sections.map((s) => (
              <details key={s.id}>
                <summary>
                  <h3>{s.title}</h3>
                  <span aria-hidden="true" />
                </summary>
                <div className="cp-chapter cs">
                  <NarrativeBody section={s} />
                </div>
              </details>
            ))}
          </div>
        </section>
        ) : (
          <div className="cp-gap" />
        )}

        <a className="cp-next" href={casePaths[next.projectId]} style={{ '--accent': nextData.accent, '--pop': nextData.pop }}>
          <span className="cp-next__balloon">
            <Balloon />
          </span>
          <span className="cp-wrap cp-next__grid">
            <span>
              <span className="cp-next__label">Next case study</span>
              <span className="cp-next__title">{next.title}</span>
              <span className="cp-next__kind">{next.category}</span>
            </span>
            <span className="cp-next__screen" style={{ background: next.background }}>
              <img src={next.image} alt="" width="600" height="440" loading="lazy" />
            </span>
          </span>
        </a>
      </main>

      <footer className="cp-end">
        <div className="cp-wrap">
          <h2 className="cp-h2">I’m looking for my next product design role.</h2>
          <p className="st-actions">
            <StoryLink href={`mailto:${contactEmail}`}>Email me</StoryLink>
            <StoryLink href="/resume.pdf?v=20261222" newTab quiet>
              View resume
            </StoryLink>
          </p>
          <div className="cp-end__row">
            <p>© {new Date().getFullYear()} Kanchan Singh. All rights reserved.</p>
            <MotionSwitch live={live} setLive={setLive} />
            <ul>
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a href={s.href} {...external}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CasePage
