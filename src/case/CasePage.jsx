import { useRef, useState } from 'react'
import '../components/ProjectDetail.css'
import '../story/Story.css'
import './CasePage.css'
import { NarrativeBody } from '../components/ProjectDetail'
import { projects } from '../data/projects'
import { IllustrationDefs } from '../components-home/illustrations/parts'
import { gsap, useMotionPreference } from '../story/motion'
import SiteNav from '../story/SiteNav'
import { caseData } from './caseData'
import { Crumbs, nameOf, NextCase, SiteFooter, TopPicture } from './frame'
import { animateOpening, animateReading, animateTrail, BigTitle, LitText, scrub, Scribble, TrailRail, usePageMotion } from './kit'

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

/** A case study: a summary, the main decisions beside their screens, then the detail on request. */
function CasePage({ id }) {
  const project = projects.find((p) => p.id === id)
  const root = useRef(null)
  const [live, setLive] = useMotionPreference()
  const study = project.caseStudy
  const data = caseData[project.id]
  const card = nameOf(project.id)
  let step = 0
  const num = () => String((step += 1)).padStart(2, '0')

  usePageMotion(root, live, animate)

  return (
    <div ref={root} className="cp" style={{ '--accent': data.accent, '--pop': data.pop, '--paper': data.paper }}>
      <IllustrationDefs />
      <SiteNav current="Work" />

      <main>
        <div className="cp-head cp-wrap">
          <Crumbs id={project.id} />

          <div className="cp-top">
            <div className="cp-top__words">
              <BigTitle text={card.title} />
              <p className="cp-summary">{data.tagline}</p>
              <dl className="cp-brief">
                {SUMMARY.map(([key, label]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{data.summary[key]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <TopPicture id={project.id} image={data.lead} clear={!data.experiment} />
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
          </div>
        </section>

        <section className="cp-solve" aria-labelledby="cp-solve">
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
                    <dl>
                      {d.chose ? (
                        <div className="cp-chose">
                          <dt>I chose</dt>
                          <dd>{d.chose}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>I rejected</dt>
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

        <NextCase id={project.id} />
      </main>

      <SiteFooter live={live} setLive={setLive} />
    </div>
  )
}

export default CasePage
