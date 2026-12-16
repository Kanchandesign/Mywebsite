import { facts, processSteps } from './homeData'
import { Button } from './ui'

function Process() {
  return (
    <section className="h-process" id="process">
      <div className="h-container">
        <div className="h-process__grid">
          <div className="h-process__intro">
            <h2 className="h-h2">More Than Beautiful Interfaces.</h2>
            <p className="h-body">
              My working process revolves around an approach aimed at maximizing productivity and creativity with
              clarity and focus. It begins with thorough research and planning, where I gather relevant information
              and outline key objectives.
            </p>
            <Button href="#about">Learn More</Button>
          </div>

          <ol className="h-process__steps">
            {processSteps.map((step) => (
              <li key={step.number} className="h-process__step" style={{ background: step.background }}>
                <div className="h-process__step-top">
                  <span className="h-process__icon">
                    <img src={step.icon} alt="" />
                  </span>
                  <span className="h-process__num">({step.number})</span>
                </div>
                <h3 className="h-h3">{step.title}</h3>
                <p className="h-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="h-facts">
          <div className="h-section-head">
            <h2 className="h-h2">My numbers say it all</h2>
            <p className="h-lead">
              These numbers reflect the <strong>experience</strong> and <strong>consistency</strong>, and measurable
              impact behind the work I’ve delivered over the years.
            </p>
          </div>
          <ul className="h-facts__list">
            {facts.map((f) => (
              <li key={f.label} className="h-facts__pill">
                <span className="h-facts__value" style={{ color: f.color }}>
                  {f.value}
                </span>
                <span className="h-facts__label">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Process
