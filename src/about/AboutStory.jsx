import { useRef } from 'react'
import '../story/Story.css'
import '../case/CasePage.css'
import './AboutStory.css'
import { animateOpening, animateReading, animateTrail, BigTitle, LitText, scrub, Scribble, TrailRail, usePageMotion } from '../case/kit'
import { connect, detours, highlights, photos, Rich, today } from '../components-home/aboutData'
import { BlockTree, Cloud, IllustrationDefs } from '../components-home/illustrations/parts'
import { CityPlace, MindPlace, MissionIsland, SparkPlace, StallPlace, StormPlace } from '../story/art'
import { createWalker, each, gsap, useMotionPreference } from '../story/motion'
import SiteNav from '../story/SiteNav'
import { MotionSwitch, StoryLink } from '../story/ui'
import Walker from '../story/Walker'

// The four places of the homepage's detours road and the stall that follows them, each seen through its own window
// (x = left edge in the road's units)
const scenes = [
  { name: 'storm', x: 1510, ground: '#6f679f', Place: StormPlace },
  { name: 'lamp', x: 2760, ground: '#a0628a', Place: SparkPlace },
  { name: 'city', x: 4015, ground: '#f3d3a6', Place: CityPlace },
  { name: 'mind', x: 5270, ground: '#a5dcc2', Place: MindPlace },
  { name: 'stall', x: 6500, ground: '#f0c9a0', Place: StallPlace },
]

function Scene({ name, x, ground, Place }) {
  return (
    <div className={`ab-scene ab-scene--${name} st-sky-${name}`} aria-hidden="true">
      <svg viewBox={`${x} 170 920 690`}>
        <Cloud x={x + 130} y={250} s={0.8} tone={name === 'storm' || name === 'lamp' ? 'lilac' : 'cream'} d={-2} t={9} />
        <Place />
        <rect x={x - 20} y="786" width="960" height="100" fill={ground} />
      </svg>
      {name === 'storm' ? <div className="st-rain" /> : null}
    </div>
  )
}

function animate(q) {
  animateOpening(q)
  animateReading(q)
  animateTrail(q)

  // She walks as you scroll
  const walker = createWalker(q('.ab-walker svg')[0])
  gsap.fromTo(q('.ab-walker'), { xPercent: -70 }, { xPercent: 90, ease: 'none', scrollTrigger: { ...scrub(q('.cp-head'), 'top top', 'bottom top'), onUpdate: (st) => walker.to(st.progress * 900) } })

  // The photos are dealt out from one pile
  const pile = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scrub(q('.ab-photos'), 'top 96%', 'top 38%') })
  q('.ab-photo').forEach((photo, i) => {
    const box = photo.parentElement
    pile.from(photo, { x: () => box.clientWidth / 2 - photo.offsetLeft - photo.offsetWidth / 2, y: 70, rotate: (i - 2) * 9, duration: 1 }, 0)
  })

  // Each place comes to life when it arrives
  const arrive = (name, build) => {
    const scene = q(`.ab-scene--${name}`)[0]
    build(gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top 72%' } }), gsap.utils.selector(scene))
  }
  arrive('lamp', (tl, s) => {
    tl.fromTo(s('.st-lampcone'), { opacity: 0 }, { opacity: 0.5, duration: 0.25 }, 0.2)
    each(tl, s('.st-idea'), { scale: 0, rotate: -40, y: 80, transformOrigin: '50% 50%' }, { scale: 1, rotate: 0, y: 0, duration: 0.6, ease: 'back.out(2)' }, 0.4, 0.14)
  })
  arrive('city', (tl, s) => {
    each(tl, s('.st-tower'), { yPercent: 104 }, { yPercent: 0, duration: 0.8, ease: 'back.out(1.3)' }, 0, 0.1)
    each(tl, s('.st-step'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.5, 0.14)
  })
  arrive('mind', (tl, s) => {
    tl.fromTo(s('.st-mindlid'), { rotate: 0, svgOrigin: '5900 458' }, { rotate: 62, svgOrigin: '5900 458', duration: 0.9, ease: 'power2.inOut' }, 0.2)
    each(tl, s('.st-mindflower'), { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, 0.6, 0.1)
  })
  arrive('stall', (tl, s) => {
    tl.fromTo(s('.st-awning'), { scaleY: 0, svgOrigin: '6960 366' }, { scaleY: 1, svgOrigin: '6960 366', duration: 0.6, ease: 'back.out(1.6)' }, 0.1)
    each(tl, s('.st-stallflower'), { scale: 0, transformOrigin: '50% 100%' }, { scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, 0.4, 0.08)
  })

  const facts = gsap.timeline({ scrollTrigger: { trigger: q('.ab-facts')[0], start: 'top 82%' } })
  each(facts, q('.ab-facts li'), { y: 60, autoAlpha: 0, rotate: -6 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.7)' }, 0, 0.12)

  return () => walker.destroy()
}

function AboutStory() {
  const root = useRef(null)
  const [live, setLive] = useMotionPreference()
  usePageMotion(root, live, animate)

  return (
    <div ref={root} className={`cp ab${live ? '' : ' ab--still'}`}>
      <IllustrationDefs />

      <SiteNav current="About" />

      <main>
        <div className="cp-head cp-wrap">
          <div className="cp-crumbs">
            <p>The person behind the pencil</p>
            <nav aria-label="Elsewhere on this site">
              <a href="/#work">See my work</a>
              <a href="/#process">How I work</a>
            </nav>
          </div>

          <div className="cp-headline">
            <BigTitle text="About me" />
            <div className="cp-island">
              <div>
                <MissionIsland>
                  <BlockTree x={745} y={462} s={0.82} d={-2} />
                  <path d="M150 452V292" stroke="#a87470" strokeWidth="14" strokeLinecap="round" />
                  <path d="M96 288H200L224 312L200 336H96Z" fill="#fff" />
                  <text x="154" y="321" textAnchor="middle" fontSize="28" fill="#a02c69" className="st-svgtype">
                    HI!
                  </text>
                </MissionIsland>
                <div className="ab-walker">
                  <Walker />
                </div>
              </div>
            </div>
            <Scribble />
          </div>

          <p className="cp-summary ab-hello">
            Hi, I’m Kanchan. I design <strong>AI tools, SaaS and enterprise products</strong>: software with a lot going on underneath. My job is to make sure the people using it
            don’t have to carry that weight.
          </p>
        </div>

        <ul className="ab-photos" tabIndex="0" aria-label="Photos">
          {photos.map((photo) => (
            <li key={photo.src} className="ab-photo">
              <figure>
                <img src={photo.src} alt="" width="576" height="768" style={photo.position ? { objectPosition: photo.position } : undefined} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <section className="cp-problem cp-wrap" aria-labelledby="ab-journey">
          <h2 id="ab-journey" className="cp-tag">
            <b>01</b> How I got here
          </h2>
          <LitText text="I didn’t take the straight road into product design. Each detour changed the questions I ask." />
        </section>

        <section className="cp-solve" aria-label="The detours">
          <ol className="cp-trail cp-wrap ab-road">
            <TrailRail />
            {detours.map((step, i) => (
              <li key={step.title} className="cp-move">
                <Scene {...scenes[i]} />
                <span className="cp-move__stop">{i + 1}</span>
                <div className="ab-road__copy">
                  <h3>{step.title}</h3>
                  {step.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>
                      <Rich text={p} />
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="cp-wrap ab-today" aria-labelledby="ab-today">
          <p className="cp-tag">
            <b>02</b> Right now
          </p>
          <h2 id="ab-today" className="cp-h2">
            What I’ve worked on, and what’s next
          </h2>
          <ul className="ab-facts">
            {highlights.map((h) => (
              <li key={h.label}>
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </li>
            ))}
          </ul>
          <div className="ab-today__copy">
            {today.map((p) => (
              <p key={p.slice(0, 32)} className="cp-text">
                <Rich text={p} />
              </p>
            ))}
          </div>
        </section>

        <section className="cp-end ab-connect" aria-labelledby="ab-connect">
          <div className="cp-wrap ab-connect__grid">
            <div>
              <h2 id="ab-connect" className="cp-h2">
                Let’s connect!
              </h2>
              <p className="cp-text">I’m looking for my next full-time product design role. If your product is complicated, even better.</p>
              <p className="st-actions">
                <StoryLink href={connect[0].href}>Email me</StoryLink>
                <StoryLink href="/resume.pdf?v=20261222" newTab quiet>
                  View resume
                </StoryLink>
              </p>
            </div>
            <ul className="ab-links">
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
        </section>
      </main>
    </div>
  )
}

export default AboutStory
