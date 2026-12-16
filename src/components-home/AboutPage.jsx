import { contactEmail, socialLinks } from './homeData'
import { Button, CircleText } from './ui'

const photos = [
  { src: '/about/portrait.png', caption: 'This is me — usually with a smile', position: 'top' },
  { src: '/about/evening.png', caption: 'A quiet pause between projects' },
  { src: '/about/workspace.png', caption: 'Currently in Figma more than I care to admit' },
  { src: '/about/desk.png', caption: 'Where the work actually happens' },
  { src: '/IMG-20260405-WA0041%20(1).jpg', caption: 'A little life outside the screen' },
]

const detours = [
  {
    title: 'The Pandemic & The Reset',
    background: '#fbebea',
    paragraphs: [
      'Right after I finished my 12th grade, the pandemic hit. The world shut down, uncertainty was everywhere, and standard college admissions became impossible. To make things harder, I fell severely ill, losing an entire year (2020 to 2021) purely to recovery.',
      'During this phase, I self-studied for the JEE Mains Paper 2 (B.Arch). Even though I froze during the actual exam, I still managed an All India Rank around 3,000. But due to a lack of guidance, I missed the admission application windows. Navigating everything without proper information made things incredibly difficult, so I decided to take charge of my own destiny.',
    ],
  },
  {
    title: 'The Hustle & The Spark',
    background: '#dbf5f0',
    paragraphs: [
      'Isolated and trying to figure out a path forward, I turned to Google and YouTube. I discovered freelancing and thought, “Let’s try this to stand on my own feet.” I started pitching on Upwork, landing minor logo design projects. I quickly realized I loved the work, discovered it belonged to a broader field called **Graphic Design**, and immersed myself in learning everything about it.',
    ],
  },
  {
    title: 'The Corporate Proof',
    background: '#ffe3fb',
    paragraphs: [
      'In February 2022, after facing 2–3 initial rejections, I secured a graphic design internship. I put everything into my work. Within just two months, the team offered me a full-time role. Six months later, I was promoted. Another six months later, I earned my first salary hike.',
      'By this point, I had naturally transitioned into website design. I loved building interfaces, but I wanted to go deeper than just making things look visually good. I wanted to understand the backend, the functional UX, and the architecture of why things worked.',
    ],
  },
  {
    title: 'Stepping into Deep Product Design',
    background: '#e3f2ff',
    paragraphs: [
      'Knowing I wanted to focus strictly on core UI/UX, I started interviewing again. I faced rejections, and I turned down offers that didn’t match my focus, until I joined **HestaBit** as a UI/UX Designer in April 2023. At the time, I was also pursuing a regular B.Sc. degree, but balancing intense full-time design workloads with heavy science practicals became impossible.',
      'I paused, researched alternative paths, and made a strategic choice to switch to a distance-learning **BA in Psychology**. As a naturally curious person, I had always been fascinated by human behavior—why people take certain actions and what triggers their decisions.',
    ],
  },
]

const highlights = [
  { value: '90%', label: 'Salary hike in my first year and a half', color: '#fbebea' },
  { value: '70%', label: 'Salary hike in my second year', color: '#dbf5f0' },
  { value: '3+', label: 'Years designing digital products', color: '#e3e3ff' },
]

const connect = [
  { label: 'Email', value: contactEmail, href: `mailto:${contactEmail}` },
  { label: 'LinkedIn', value: '@kanchan-singh', href: socialLinks.find((s) => s.label === 'LinkedIn')?.href },
  { label: 'Dribbble', value: '@KanchanS19', href: socialLinks.find((s) => s.label === 'Dribbble')?.href },
  { label: 'Behance', value: '@kanchansingh11', href: socialLinks.find((s) => s.label === 'Behance')?.href },
]

/** Renders **bold** segments inside the journey copy. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  )
}

function AboutPage() {
  return (
    <main className="h-aboutpage">
      <section className="h-aboutpage__hero">
        <div className="h-container">
          <h1 className="h-aboutpage__title">About Me</h1>
          <p className="h-aboutpage__lead">
            Hi, I’m Kanchan! I’m a UX designer specializing in{' '}
            <strong>complex products, AI tools, and technical systems</strong>. I work in the gap between
            infrastructure and the people who have to use it. <strong>Impact, clarity, and problem-solving</strong>{' '}
            are why I became a designer in the first place.
          </p>
        </div>

        <ul className="h-aboutpage__photos">
          {photos.map((photo) => (
            <li key={photo.src} className="h-aboutpage__photo">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                style={photo.position === 'top' ? { objectPosition: 'top' } : undefined}
              />
              <span className="h-aboutpage__photo-caption">{photo.caption}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="h-aboutpage__journey">
        <div className="h-container">
          <div className="h-section-head">
            <h2 className="h-h2">My Journey</h2>
            <p className="h-lead">
              My journey into product design has been anything but linear. It started in the most unexpected way —
              with <strong>a few detours before design</strong>.
            </p>
          </div>

          <ol className="h-aboutpage__steps">
            {detours.map((step, i) => (
              <li key={step.title} className="h-aboutpage__step" style={{ background: step.background }}>
                <span className="h-process__num">({String(i + 1).padStart(2, '0')})</span>
                <h3 className="h-h3">{step.title}</h3>
                {step.paragraphs.map((p) => (
                  <p className="h-body" key={p.slice(0, 32)}>
                    <Rich text={p} />
                  </p>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="h-aboutpage__today">
        <div className="h-container h-aboutpage__today-grid">
          <div className="h-aboutpage__today-head">
            <h2 className="h-h2">Where I am today…</h2>
            <ul className="h-aboutpage__highlights">
              {highlights.map((h) => (
                <li key={h.label} className="h-facts__pill">
                  <span className="h-facts__value" style={{ color: h.color }}>
                    {h.value}
                  </span>
                  <span className="h-facts__label">{h.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="h-body h-aboutpage__today-copy">
            <p>
              Studying psychology while designing enterprise systems became my ultimate unfair advantage. As a UX
              designer, understanding human behavior allowed me to design with profound empathy. I began building
              interfaces that systematically eliminated cognitive load, ensuring users felt completely unburdened and
              at ease while navigating complex software.
            </p>
            <p>
              I put these exact behavioral principles into practice on <strong>Helpline Club</strong>, our Voice AI
              platform, delivering some of my finest architecture work. My contributions drove massive business value,
              translating into a <strong>90% salary hike</strong> in my first year and a half, followed by a{' '}
              <strong>70% hike</strong> in my second year.
            </p>
            <p>
              After driving massive growth at HestaBit, I am now looking for my next challenge—ready to bring my
              experience in complex systems and human psychology to a high-impact product team.
            </p>
            <p>
              With AI reshaping everything, I believe in this craft more than ever. The workflows have changed. I
              remember how boxed-in design used to feel, capped by what we could create on a canvas. Now, whatever we
              can imagine, we can actually build. That makes us the{' '}
              <strong>most powerful generation of designers to ever exist</strong>—and I am ready for the next complex
              challenge.
            </p>
          </div>
        </div>
      </section>

      <section className="h-aboutpage__connect">
        <div className="h-container">
          <div className="h-section-head">
            <h2 className="h-h2">Let’s connect!</h2>
          </div>
          <ul className="h-aboutpage__connect-list">
            {connect.map((c) => (
              <li key={c.label}>
                <a
                  className="h-aboutpage__connect-row"
                  href={c.href}
                  {...(c.href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="h-aboutpage__connect-label">{c.label}</span>
                  <span className="h-aboutpage__connect-value">{c.value}</span>
                  <span className="h-aboutpage__connect-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="h-aboutpage__sign-off">
            <a className="h-badge h-badge--blue" href={`mailto:${contactEmail}`} aria-label="Available for freelance — email me">
              <CircleText text="- I AM AVAILABLE - FOR FREELANCE " size={106} fontSize={12.9} />
              <img className="h-badge__icon" src="/home/envelope.svg" alt="" width="28" height="19" />
            </a>
            <p className="h-aboutpage__note">If you read this far — yay let’s be friends!</p>
            <Button href="/resume.pdf?v=20260907" target="_blank" rel="noopener noreferrer">
              View Resume
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
