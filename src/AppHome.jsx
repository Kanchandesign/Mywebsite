import { useEffect, useState } from 'react'
import './AppHome.css'
import './CaseStudyHome.css'
import Nav from './components-home/Nav'
import Hero from './components-home/Hero'
import Work from './components-home/Work'
import Quote from './components-home/Quote'
import Process from './components-home/Process'
import About from './components-home/About'
import Blog from './components-home/Blog'
import Footer from './components-home/Footer'
import { Button } from './components-home/ui'
import ProjectDetail from './components/ProjectDetail'
import { projects } from './data/projects'

// Case studies live at #case-<projectId> so they can be linked to and the browser
// Back button works. Any other hash (#work, #about…) is a homepage section.
function projectIdFromHash() {
  const match = window.location.hash.match(/^#case-(\d+)$/)
  return match ? Number(match[1]) : null
}

function scrollToHashTarget() {
  const id = window.location.hash.slice(1)
  const el = id ? document.getElementById(id) : null
  if (el) el.scrollIntoView()
  else window.scrollTo({ top: 0 })
}

function AppHome() {
  const [selectedProjectId, setSelectedProjectId] = useState(projectIdFromHash)
  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null

  useEffect(() => {
    const onHashChange = () => {
      const id = projectIdFromHash()
      setSelectedProjectId((prev) => {
        // Leaving a case study: the homepage section isn't in the DOM until it re-renders.
        if (prev !== null && id === null) window.setTimeout(scrollToHashTarget, 0)
        return id
      })
      if (id !== null) window.scrollTo({ top: 0, behavior: 'instant' })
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
      {selectedProject ? (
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
