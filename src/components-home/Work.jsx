import { featuredProjects } from './homeData'
import { Button } from './ui'

function Work({ onOpenProject }) {
  return (
    <section className="h-work" id="work">
      <div className="h-container">
        <div className="h-section-head">
          <h2 className="h-h2">Featured Case Studies</h2>
          <p className="h-lead">
            A selection of products where I led end-to-end design—from <strong>research</strong> and{' '}
            <strong>product strategy</strong> to <strong>high-fidelity interfaces</strong> and{' '}
            <strong>developer handoff</strong>.
          </p>
        </div>

        <div className="h-work__list">
          {featuredProjects.map((p) => (
            <article key={p.title} className="h-work__card" style={{ background: p.background }}>
              <div className="h-work__text">
                <h3 className="h-work__title">{p.title}</h3>
                <p className="h-work__category">{p.category}</p>
                <p className="h-body">{p.description}</p>
                <p className="h-body">{p.tags}</p>
                <Button onClick={() => onOpenProject(p.projectId)}>View Project</Button>
              </div>
              <button
                type="button"
                className="h-work__media"
                onClick={() => onOpenProject(p.projectId)}
                aria-label={`Open ${p.title} case study`}
              >
                <img src={p.image} alt={`${p.title} product screens`} width="600" height="440" loading="lazy" />
              </button>
            </article>
          ))}
        </div>

        <div className="h-work__more">
          <p>Are you ready to see more?</p>
          <Button href="https://www.behance.net/kanchansingh11" target="_blank" rel="noopener noreferrer">
            See All Works
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Work
