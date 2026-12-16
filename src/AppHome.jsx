import { useEffect, useState } from 'react'
import './AppHome.css'
import './CaseStudyHome.css'
import './AboutPageHome.css'
import Nav from './components-home/Nav'
import Hero from './components-home/Hero'
import Work from './components-home/Work'
import Quote from './components-home/Quote'
import Process from './components-home/Process'
import About from './components-home/About'
import Blog from './components-home/Blog'
import Footer from './components-home/Footer'
import AboutPage from './components-home/AboutPage'
import { Button } from './components-home/ui'
import ProjectDetail from './components/ProjectDetail'
import { projects } from './data/projects'

// Pages live in the hash so they can be linked to and the browser Back button works:
// #case-<projectId> is a case study, #about-me the About page. Any other hash
// (#work, #about…) is a section of the homepage.
function pageFromHash() {
  const hash = window.location.hash
  if (hash === '#about-me') return 'about'
  const match = hash.match(/^#case-(\d+)$/)
  return match ? `case-${match[1]}` : null
}

function scrollToHashTarget() {
  const id = window.location.hash.slice(1)
  const el = id ? document.getElementById(id) : null
  if (el) el.scrollIntoView()
  else window.scrollTo({ top: 0 })
}

function AppHome() {
  const [page, setPage] = useState(pageFromHash)
  const selectedProject = page?.startsWith('case-')
    ? projects.find((p) => `case-${p.id}` === page) ?? null
    : null

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash()
      setPage((prev) => {
        // Back on the homepage: its sections aren't in the DOM until it re-renders.
        if (prev !== null && next === null) window.setTimeout(scrollToHashTarget, 0)
        return next
      })
      if (next !== null) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openProject = (id) => {
    window.location.hash = `case-${id}`
  }
  const backToWork = () => {
    window.location.hash = 'work'
  }

  return (
    <div className="home">
      <Nav />
      {page === 'about' ? (
        <AboutPage />
      ) : selectedProject ? (
        <main className="h-case">
          <div className="h-container h-case__top">
            <Button onClick={backToWork}>← Back to work</Button>
            <p className="h-case__eyebrow">{selectedProject.title}</p>
          </div>
          <ProjectDetail project={selectedProject} onBack={backToWork} variant="home" />
        </main>
      ) : (
        <main>
          <Hero />
          <Work onOpenProject={openProject} />
          <Quote />
          <Process />
          <About />
          <Blog />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default AppHome
