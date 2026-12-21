import Chapter from '../Chapter'
import { beat, draw, each } from '../motion'
import { MeadowFront, MeadowGround, MeadowMid, Stars, World } from '../art'
import Designer from '../../components-home/illustrations/Designer'
import { Glow, Sparkle } from '../../components-home/illustrations/parts'
import { contactEmail, socialLinks } from '../../components-home/homeData'
import { StoryLink } from '../ui'

const CONTENT = 2.1
/* The line from the first scene ends here, joining stars into a heart. */
const HEART = [[939, 411], [860, 330], [800, 240], [820, 150], [890, 130], [940, 186], [990, 130], [1062, 150], [1080, 240], [1020, 330], [939, 411]]

function build({ tl }) {
  tl.fromTo('.st-n0', { yPercent: 12 }, { yPercent: 0, duration: CONTENT }, 0)
  tl.fromTo('.st-n1', { scale: 1.2 }, { scale: 1, duration: CONTENT }, 0)
  tl.fromTo('.st-n2', { scale: 1.7, yPercent: 16 }, { scale: 1, yPercent: 0, duration: CONTENT, ease: 'power1.out' }, 0)
  draw(tl, '.st-heartline path', 0.95, 0.85)
  each(tl, '.st-heartstar', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.1, ease: 'back.out(3)' }, 0.95, 0.078)
  beat(tl, '.st-goodbye', 1.05)
}

const art = (
  <div className="st-fill st-sky-camp">
    <div className="st-moon" />
    <div className="st-set" style={{ '--fm': 1040 }}>
      <World className="st-n0">
        <Stars n={90} h={600} />
        <g className="st-heartline">
          <Glow a="" d={`M${HEART.map((p) => p.join(' ')).join('L')}`} w={2.6} />
        </g>
        {HEART.slice(0, -1).map(([x, y]) => (
          <circle key={`${x}-${y}`} className="st-heartstar" cx={x} cy={y} r="8" fill="#fff4c4" />
        ))}
      </World>
      <World className="st-n1 st-nightlit">
        <MeadowMid />
        <MeadowGround />
      </World>
      <World className="st-n1">
        {/* Tent */}
        <path d="M1290 800L1400 610L1520 800Z" fill="#e08d74" />
        <path d="M1400 610L1372 800H1436Z" fill="#6b3a55" />
        <path d="M1400 610L1520 800H1436Z" fill="#b96a63" />
        <circle className="st-fireglow" cx="820" cy="770" r="330" fill="url(#il-ember)" />
        <g transform="translate(422 118) scale(0.98)">
          <Designer />
        </g>
        {/* Fire */}
        <g transform="translate(820 800)">
          <path d="M-70 8L62-22M-62-22L70 8" stroke="#875a59" strokeWidth="22" strokeLinecap="round" />
          <path className="st-flame" d="M0-150C44-96 62-70 50-28C44-4 20 4 0 4C-24 4-46-6-50-32C-54-66-22-78-28-112C-12-104-4-90 0-76C10-98 8-124 0-150Z" fill="#f59a63" />
          <path className="st-flame st-flame--in" d="M2-92C24-62 32-46 26-20C22-4 10 0 0 0C-14 0-26-8-26-24C-26-46-8-50-10-70C0-66 4-60 6-52C10-64 8-80 2-92Z" fill="#ffe08a" />
        </g>
        <Sparkle x={760} y={620} s={0.4} />
        <Sparkle x={850} y={580} s={0.5} d={-1} />
        <Sparkle x={800} y={530} s={0.35} d={-2} />
      </World>
      <World className="st-n2 st-nightlit st-nightlit--deep">
        <MeadowFront />
      </World>
    </div>
  </div>
)

function Campfire({ live }) {
  return (
    <Chapter id="contact" title="The campfire: contact" last live={live} content={CONTENT} reveal="iris" revealAt="78% 20%" build={build} art={art}>
      <div className="st-beat st-beat--side st-beat--light st-goodbye">
        <h2 className="st-title">Let’s talk about your project.</h2>
        <p className="st-text">
          Got a project in mind? Let’s create something great. We can transform that idea into a real product.
        </p>
        <p className="st-actions">
          <StoryLink href={`mailto:${contactEmail}`}>Get in touch</StoryLink>
          <StoryLink href="/resume.pdf?v=20260907" newTab quiet>
            View resume
          </StoryLink>
        </p>
        <ul className="st-social">
          {socialLinks.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="st-hand">If you read this far, yay, let’s be friends!</p>
        <p className="st-legal">© {new Date().getFullYear()} Kanchan Singh. All rights reserved.</p>
      </div>
    </Chapter>
  )
}

export default Campfire
