import { capabilities, contactEmail, skills } from './homeData'
import { Button, CircleText } from './ui'

function About() {
  return (
    <section className="h-about" id="about">
      <div className="h-container h-about__inner">
        <div className="h-about__grid">
          <div className="h-about__media">
            <div className="h-about__photo">
              <div className="h-about__photo-mask">
                <img className="h-about__photo-base" src="/home/about-photo-base.png" alt="" aria-hidden="true" />
                <img className="h-about__photo-img" src="/home/about-photo.jpg" alt="Kanchan Singh" loading="lazy" />
              </div>
              <img className="h-about__photo-border" src="/home/about-border.svg" alt="" aria-hidden="true" />
              <img className="h-about__tape" src="/home/about-tape.svg" alt="" aria-hidden="true" width="247" height="62" />
              <a className="h-badge h-badge--blue h-about__badge" href={`mailto:${contactEmail}`} aria-label="Available for freelance — email me">
                <CircleText text="- I AM AVAILABLE - FOR FREELANCE " size={106} fontSize={12.9} />
                <img className="h-badge__icon" src="/home/envelope.svg" alt="" width="28" height="19" />
              </a>
            </div>
          </div>

          <div className="h-about__text">
            <h2 className="h-h2">Hey! That’s me.</h2>
            <div className="h-body h-about__copy">
              <p>
                I&apos;m Kanchan, I enjoy working at the intersection of product strategy, systems thinking, and
                interaction design—transforming ambiguity into products that people genuinely enjoy using.
                <br />
                Over the last three years I&apos;ve worked across AI, SaaS, enterprise software, and mobile
                experiences—designing products from discovery to launch.
              </p>
              <p>
                I enjoy collaborating with founders, engineers, and product teams to transform ambiguous ideas into
                experiences users genuinely enjoy.
                <br />
                When I&apos;m not designing, you&apos;ll usually find me exploring new AI tools, participating in design
                hackathons, writing about product design, or experimenting with new interaction patterns.
              </p>
            </div>

            <ul className="h-skills">
              {skills.map((s) => (
                <li key={s.label} className="h-skills__item">
                  <div className="h-skills__row">
                    <span>{s.label}</span>
                    <span>{s.value}%</span>
                  </div>
                  <div
                    className="h-skills__bar"
                    role="meter"
                    aria-label={s.label}
                    aria-valuenow={s.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span style={{ width: `${s.value}%`, background: s.color }} />
                  </div>
                </li>
              ))}
            </ul>

            <div className="h-about__more">
              <Button href="#about-me">More about me</Button>
            </div>
          </div>
        </div>

        <div className="h-capabilities">
          <div className="h-section-head h-section-head--wide">
            <h2 className="h-h2">My capabilities</h2>
            <p className="h-lead">
              The services I offer are meticulously crafted and tailored to cater specifically to your{' '}
              <strong>unique needs</strong> and <strong>requirements</strong>.
            </p>
          </div>
          <ul className="h-capabilities__list">
            {capabilities.map((c) => (
              <li key={c.label} className="h-capabilities__pill">
                <img src={c.icon} alt="" width="24" height="24" />
                {c.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
