import Chapter from '../Chapter'
import { beat } from '../motion'
import QuoteIllustration from '../../components-home/illustrations/QuoteIllustration'
import { processSteps } from '../../components-home/homeData'

const QUOTE =
  'I believe great products aren’t defined by beautiful interfaces. They’re defined by how effortlessly they help people accomplish meaningful goals.'

const FIRST = 2.05
const EACH = 0.78
const CONTENT = FIRST + EACH * 4 + 0.15

function build({ tl, el }) {
  // Words light up as you read
  tl.fromTo('.st-quote__word', { opacity: 0.16 }, { opacity: 1, duration: 0.1, stagger: 0.025 }, 0.8)
  tl.to('.st-quote', { y: '-24vh', autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, 1.62)
  // The camera drops to the water and travels upstream
  tl.fromTo('.st-river-art', { y: '30vh' }, { y: 0, duration: 0.55, ease: 'power1.inOut' }, 1.5)
  tl.fromTo('.st-river-art', { scale: 1 }, { scale: 1.75, duration: CONTENT - 1.9 }, 1.9)

  beat(tl, '.st-river-head', 1.85, CONTENT - 0.35)
  el.querySelectorAll('.st-raft').forEach((raft, i) => {
    const t = FIRST + EACH * i
    tl.fromTo(raft, { scale: 0.06, y: '-14vh', x: 0, autoAlpha: 0 }, { scale: 0.9, y: '7vh', duration: 0.4, ease: 'power2.in' }, t)
    tl.to(raft, { autoAlpha: 1, duration: 0.06 }, t)
    tl.to(raft, { scale: 1.04, y: '10vh', duration: 0.42 }, t + 0.4)
    if (i < processSteps.length - 1) {
      tl.to(raft, { scale: 2.6, y: '95vh', x: i % 2 ? '45vw' : '-45vw', duration: 0.3, ease: 'power2.in' }, t + 0.82)
      tl.to(raft, { autoAlpha: 0, duration: 0.08 }, t + 1.04)
    }
  })
}

const art = (
  <div className="st-fill st-sky-river">
    <div className="st-river-art">
      <QuoteIllustration />
    </div>
  </div>
)

function River({ live }) {
  return (
    <Chapter id="process" title="The river: how I work" live={live} content={CONTENT} reveal="iris" revealAt="50% 100%" build={build} art={art}>
      <blockquote className="st-quote st-title" aria-label={QUOTE}>
        {QUOTE.split(' ').map((w, i) => (
          <span key={i} aria-hidden="true">
            <span className="st-quote__word">{w}</span>{' '}
          </span>
        ))}
      </blockquote>
      <div className="st-beat st-beat--top st-river-head">
        <h2 className="st-title st-title--sm">Four crossings, every project</h2>
      </div>
      <ol className="st-rafts">
        {processSteps.map((s) => (
          <li key={s.number} className="st-raft">
            <span className="st-raft__icon">
              <img src={s.icon} alt="" />
            </span>
            <h3 className="st-title st-title--sm">{s.title}</h3>
            <p className="st-text">{s.body}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  )
}

export default River
