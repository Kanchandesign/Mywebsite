import { connect, detours, highlights, photos, Rich, today } from './aboutData'
import { contactEmail } from './homeData'
import { Button, CircleText } from './ui'

function AboutPage() {
  return (
    <main className="h-aboutpage">
      <section className="h-aboutpage__hero">
        <div className="h-container">
          <h1 className="h-aboutpage__title">About Me</h1>
          <p className="h-aboutpage__lead">
            Hi, I’m Kanchan! I’m a Product Designer specializing in{' '}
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
            {today.map((p) => (
              <p key={p.slice(0, 32)}>
                <Rich text={p} />
              </p>
            ))}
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
            <a className="h-badge h-badge--blue" href={`mailto:${contactEmail}`} aria-label="I’m looking for my next full-time product design role. Email me">
              <CircleText text="- LOOKING FOR MY NEXT - PRODUCT DESIGN ROLE " size={106} fontSize={9.6} />
              <img className="h-badge__icon" src="/home/envelope.svg" alt="" width="28" height="19" />
            </a>
            <p className="h-aboutpage__note">If you read this far — yay let’s be friends!</p>
            <Button href="/resume.pdf?v=20261224" target="_blank" rel="noopener noreferrer">
              View Resume
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
