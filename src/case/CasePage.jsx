import { useRef, useState } from 'react'
import '../components/ProjectDetail.css'
import '../story/Story.css'
import './CasePage.css'
import { NarrativeBody } from '../components/ProjectDetail'
import { contactEmail, featuredProjects, socialLinks } from '../components-home/homeData'
import Designer from '../components-home/illustrations/Designer'
import { IllustrationDefs } from '../components-home/illustrations/parts'
import { Balloon, MissionIsland } from '../story/art'
import { each, gsap, useMotionPreference } from '../story/motion'
import { missionThemes } from '../story/storyData'
import { StoryLink } from '../story/ui'
import { caseData, caseOrder } from './caseData'
import { animateOpening, animateReading, animateTrail, BigTitle, LitText, scrub, Scribble, TrailRail, usePageMotion, usePageTitle } from './kit'

const nameOf = (id) => featuredProjects.find((p) => p.projectId === id)
const external = { target: '_blank', rel: 'noopener noreferrer' }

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
  gsap.fromTo(q('.cp-hero__frame'), { clipPath: 'inset(8% 9% 0% 9% round 46px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: scrub(q('.cp-hero'), 'top 92%', 'top 18%') })
  gsap.fromTo(q('.cp-hero img'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: scrub(q('.cp-hero'), 'top bottom', 'bottom top') })

  animateReading(q)
  animateTrail(q)

  const pills = q('.cp-pills li')
  if (pills.length) {
    const drop = gsap.timeline({ scrollTrigger: { trigger: q('.cp-pills')[0], start: 'top 85%' } })
    each(drop, pills, { y: -40, autoAlpha: 0, rotate: -8 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.8)' }, 0, 0.05)
  }
  gsap.fromTo(q('.cp-next__balloon'), { yPercent: 70 }, { yPercent: -30, ease: 'none', scrollTrigger: scrub(q('.cp-next'), 'top bottom', 'bottom top') })
}

/** A case study: the short version first, the full reasoning on request. */
function CasePage({ project, onBack }) {
  const root = useRef(null)
  const [live] = useMotionPreference()
  const study = project.caseStudy
  const data = caseData[project.id]
  const card = nameOf(project.id)
  const at = caseOrder.indexOf(project.id)
  const prev = nameOf(caseOrder.at(at - 1))
  const next = nameOf(caseOrder[(at + 1) % caseOrder.length])
  const nextData = caseData[next.projectId]
  const madeOf = data.madeOf && study.sections.find((s) => s.id === data.madeOf.sectionId)
  const video = data.video && study.sections.find((s) => s.id === data.video.sectionId)
  let step = 0
  const num = () => String((step += 1)).padStart(2, '0')

  usePageMotion(root, live, animate)
  usePageTitle(`${card.title} case study`)

  return (
    <div ref={root} className="cp" style={{ '--accent': data.accent, '--pop': data.pop, '--paper': data.paper }}>
      <IllustrationDefs />

      <header className="cp-bar">
        <a className="cp-logo" href="#top">
          Kanchan
        </a>
        <button type="button" className="cp-back" onClick={onBack}>
          ← <span>Back to the </span>map
        </button>
      </header>

      <main>
        <div className="cp-head cp-wrap">
          <div className="cp-crumbs">
            <p>
              Mission {at + 1} of {caseOrder.length}
            </p>
            <nav aria-label="Other missions">
              <a href={`#case-${prev.projectId}`}>← {prev.title}</a>
              <a href={`#case-${next.projectId}`}>{next.title} →</a>
            </nav>
          </div>

          <div className="cp-headline">
            <BigTitle text={card.title} />
            <div className="cp-island">
              <MissionIsland prop={missionThemes[project.id].prop}>
                <g transform="translate(-20 28) scale(0.65)">
                  <Designer />
                </g>
              </MissionIsland>
            </div>
            <Scribble />
          </div>

          <div className="cp-intro">
            <p className="cp-summary">{data.summary}</p>
            {study.link ? (
              <StoryLink href={study.link.url}>{study.link.label}</StoryLink>
            ) : null}
          </div>

          <dl className="cp-facts">
            <div>
              <dt>Product</dt>
              <dd>{card.category}</dd>
            </div>
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cp-hero">
          <div className="cp-hero__frame">
            <img src={data.hero.src} alt={data.hero.alt} width={data.hero.w} height={data.hero.h} style={{ objectPosition: data.hero.focus }} />
          </div>
        </div>

        <section className="cp-problem cp-wrap" aria-labelledby="cp-problem">
          <h2 id="cp-problem" className="cp-tag">
            <b>{num()}</b> The problem
          </h2>
          <LitText text={data.problem} />
        </section>

        <section className="cp-solve" aria-labelledby="cp-solve">
          <div className="cp-wrap cp-solve__grid">
            <div className="cp-solve__intro">
              <p className="cp-tag">
                <b>{num()}</b> What I did
              </p>
              <h2 id="cp-solve" className="cp-h2">
                {data.solutionTitle}
              </h2>
              <p className="cp-text">{data.solution}</p>
            </div>
            <ol className="cp-trail">
              <TrailRail />
              {data.moves.map((m, i) => (
                <li key={m.title} className="cp-move">
                  <span className="cp-move__stop">{i + 1}</span>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {video ? (
          <section className="cp-video cp-wrap" aria-labelledby="cp-video">
            <p className="cp-tag">
              <b>{num()}</b> Walkthrough
            </p>
            <h2 id="cp-video" className="cp-h2">
              Watch it work
            </h2>
            <div className="cp-video__frame">
              <iframe src={video.video} title={video.videoTitle} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
            </div>
          </section>
        ) : null}

        <section className="cp-work" aria-labelledby="cp-work">
          <div className="cp-wrap">
            <p className="cp-tag">
              <b>{num()}</b> The screens
            </p>
            <h2 id="cp-work" className="cp-h2">
              {data.gallery.length > 1 ? 'A walk through the work' : 'A look at the work'}
            </h2>
          </div>
          <Gallery images={data.gallery} />
        </section>

        {madeOf ? (
          <section className="cp-made cp-wrap" aria-labelledby="cp-made">
            <p className="cp-tag">
              <b>{num()}</b> The system
            </p>
            <h2 id="cp-made" className="cp-h2">
              {data.madeOf.title}
            </h2>
            <ul className="cp-pills">
              {madeOf.pills.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="cp-full cp-wrap" aria-labelledby="cp-full">
          <div className="cp-full__intro">
            <p className="cp-tag">
              <b>{num()}</b> The long version
            </p>
            <h2 id="cp-full" className="cp-h2">
              How I got there
            </h2>
            <p className="cp-text">Every decision, trade-off and thing I would tell you in an interview. Open what interests you.</p>
          </div>
          <div className="cp-chapters">
            {study.sections.map((s) => (
              <details key={s.id} name="case-chapters">
                <summary>
                  <h3>{s.title}</h3>
                  <span aria-hidden="true" />
                </summary>
                <div className="cp-chapter cs">
                  <NarrativeBody section={video && s.id === video.id ? { ...s, video: undefined } : s} />
                  {s.image ? <img className="cp-chapter__image" src={s.image} alt={s.imageAlt || ''} loading="lazy" /> : null}
                </div>
              </details>
            ))}
          </div>
        </section>

        <a className="cp-next" href={`#case-${next.projectId}`} style={{ '--accent': nextData.accent, '--pop': nextData.pop }}>
          <span className="cp-next__balloon">
            <Balloon />
          </span>
          <span className="cp-wrap cp-next__grid">
            <span>
              <span className="cp-next__label">Next mission</span>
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
          <h2 className="cp-h2">Let’s talk about your project.</h2>
          <p className="st-actions">
            <StoryLink href={`mailto:${contactEmail}`}>Get in touch</StoryLink>
            <StoryLink href="/resume.pdf?v=20260907" newTab quiet>
              View resume
            </StoryLink>
          </p>
          <div className="cp-end__row">
            <p>© {new Date().getFullYear()} Kanchan Singh. All rights reserved.</p>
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
