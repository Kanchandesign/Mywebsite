import Chapter from '../Chapter'
import { beat, draw, gsap } from '../motion'
import { MeadowBack, MeadowFront, MeadowGround, MeadowMid, World } from '../art'
import Designer from '../../components-home/illustrations/Designer'
import { Glow, Sparkle } from '../../components-home/illustrations/parts'
import { StoryLink } from '../ui'

const Letters = ({ text }) => (
  <span className="st-word" aria-hidden="true">
    {Array.from(text).map((c, i) => (
      <span key={i} className="st-letter">
        {c === ' ' ? '\u00a0' : c}
      </span>
    ))}
  </span>
)

function build({ tl, stage, onCleanup }) {
  // Played once on load, on inner elements, so it never fights the scroll timeline.
  const intro = gsap.timeline({ delay: 0.15 })
  intro
    .fromTo('.st-opening-iris', { clipPath: 'circle(0% at 50% 62%)' }, { clipPath: 'circle(120% at 50% 62%)', duration: 1.5, ease: 'power3.inOut' })
    .from('.st-letter', { yPercent: 120, rotate: () => gsap.utils.random(-14, 14), duration: 0.8, stagger: 0.022, ease: 'back.out(1.7)' }, 0.7)
    .from('.st-hello__fade', { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.12 }, 1.35)
  onCleanup(() => intro.kill())

  // The pen line leaves the page, touches the ground and becomes the road.
  draw(tl, '.st-roadline path', 0.05, 0.75)
  tl.to('.st-hello__line--1', { xPercent: -40, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0.25)
    .to('.st-hello__line--2', { xPercent: -55, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0.32)
    .to('.st-hello__rest', { y: 60, autoAlpha: 0, duration: 0.3 }, 0.12)
    .to('.st-sun', { yPercent: -60, duration: 1.5 }, 0)
    .to('.st-d0', { scale: 1.06, duration: 1.5 }, 0)
    .to('.st-d1', { scale: 1.16, duration: 1.5 }, 0)
    .to('.st-d2', { scale: 1.34, duration: 1.5 }, 0)
    .to('.st-d3', { scale: 2.3, yPercent: 24, duration: 1.3, ease: 'power1.in' }, 0)
  beat(tl, '.st-opening-out', 0.7)
  return stage
}

const art = (
  <div className="st-opening-iris st-fill st-sky-dawn">
    <div className="st-sun" />
    <div className="st-set" style={{ '--fm': 1080 }}>
      <World className="st-d0">
        <MeadowBack />
      </World>
      <World className="st-d1">
        <MeadowMid />
      </World>
      <World className="st-d2">
        <MeadowGround />
        <g className="st-roadline">
          <Glow a="" d="M939 411C880 520 830 640 900 726C980 812 1300 792 2000 790" w={5} />
        </g>
        <g transform="translate(422 118) scale(0.98)">
          <Designer />
        </g>
        <Sparkle x={912} y={372} s={1} />
        <Sparkle x={968} y={350} s={0.6} d={-1.4} />
      </World>
      <World className="st-d3">
        <MeadowFront />
      </World>
    </div>
  </div>
)

function Opening({ live }) {
  return (
    <Chapter id="top" title="Opening" first live={live} content={1.5} build={build} art={art}>
      <div className="st-hello">
        <p className="st-hand st-hello__fade st-hello__rest">Once upon a pixel…</p>
        <h1 className="st-title st-title--xl" aria-label="Hello! I'm Kanchan, a Product designer.">
          <span className="st-hello__line--1">
            <Letters text="Hello! I'm" /> <Letters text="Kanchan," />
          </span>
          <span className="st-hello__line--2">
            <Letters text="a Product" /> <Letters text="designer." />
          </span>
        </h1>
        <div className="st-hello__rest">
          <p className="st-text st-hello__fade">
            I specialize in designing <strong>AI-powered products</strong>, <strong>SaaS platforms</strong>, and{' '}
            <strong>enterprise experiences</strong> that transform complex workflows into intuitive, scalable solutions.
          </p>
          <div className="st-actions st-hello__fade">
            <StoryLink href="#about">Walk with me</StoryLink>
            <StoryLink href="#work" quiet>
              Skip to my work
            </StoryLink>
          </div>
        </div>
      </div>
      <p className="st-opening-out st-title st-only-live">
        <span>Follow the line.</span>
      </p>
    </Chapter>
  )
}

export default Opening
