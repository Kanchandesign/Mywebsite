import Chapter from '../Chapter'
import { beat, draw, gsap } from '../motion'
import { MeadowBack, MeadowFront, MeadowGround, MeadowMid, World } from '../art'
import Designer from '../../components-home/illustrations/Designer'
import { Glow, Sparkle } from '../../components-home/illustrations/parts'
import { StoryLink } from '../ui'

const Words = ({ text }) =>
  text.split(' ').map((word) => (
    <span key={word}>
      <span className="st-word">
        <span className="st-letter">{word}</span>
      </span>{' '}
    </span>
  ))

function build({ tl, stage, onCleanup }) {
  // Played once on load, on inner elements, so it never fights the scroll timeline.
  const intro = gsap.timeline({ delay: 0.15 })
  intro
    .fromTo('.st-opening-iris', { clipPath: 'circle(0% at 50% 62%)' }, { clipPath: 'circle(120% at 50% 62%)', duration: 1.5, ease: 'power3.inOut' })
    .from('.st-letter', { yPercent: 120, rotate: () => gsap.utils.random(-7, 7), duration: 0.8, stagger: 0.06, ease: 'back.out(1.5)' }, 0.6)
    .from('.st-hello__fade', { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.1 }, 1)
  onCleanup(() => intro.kill())

  // The pen line leaves the page, touches the ground and becomes the road.
  draw(tl, '.st-roadline path', 0.05, 0.75)
  tl.to('.st-hello__line--1', { xPercent: -40, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0.25)
    .to('.st-hello__line--2', { xPercent: -55, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0.32)
    .to('.st-hello__line--3', { xPercent: -70, autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 0.39)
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
    <Chapter id="top" title="Introduction" first live={live} content={1.5} build={build} art={art}>
      <div className="st-hello">
        <p className="st-hand st-hello__fade st-hello__rest">Hello! I’m Kanchan Singh.</p>
        <h1 className="st-title st-title--xl">
          <span className="st-hello__line--1">
            <Words text="I design AI products" />
          </span>
          <span className="st-hello__line--2">
            <Words text="people can understand" />
          </span>
          <span className="st-hello__line--3">
            <Words text="and trust." />
          </span>
        </h1>
        <div className="st-hello__rest">
          <p className="st-text st-hello__fade">
            <strong>Product designer with a psychology degree.</strong> I’ve designed a hiring platform, a sales coaching tool and a voice companion app.
          </p>
          <div className="st-actions st-hello__fade">
            <StoryLink href="#work">View my work</StoryLink>
            <StoryLink href="#about" quiet>
              My story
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
