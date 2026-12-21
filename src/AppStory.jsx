import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './AppHome.css'
import './CaseStudyHome.css'
import './AboutPageHome.css'
import Nav from './components-home/Nav'
import Footer from './components-home/Footer'
import AboutPage from './components-home/AboutPage'
import { Button } from './components-home/ui'
import ProjectDetail from './components/ProjectDetail'
import { projects } from './data/projects'

const Story = lazy(() => import('./story/Story'))

// The homepage is the animated story; case studies and the About page are regular pages.
// #case-<projectId> is a case study, #about-me the About page, any other hash a story chapter.
function pageFromHash() {
  const hash = window.location.hash
  if (hash === '#about-me') return 'about'
  const match = hash.match(/^#case-(\d+)$/)
  return match && projects.some((p) => `${p.id}` === match[1]) ? `case-${match[1]}` : null
}

function AppStory() {
  const [page, setPage] = useState(pageFromHash)
  const savedScroll = useRef(null) // where the visitor left the story
  const project = page?.startsWith('case-') ? projects.find((p) => `case-${p.id}` === page) : null

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash()
      setPage(next)
      if (next !== null) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (page === null) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#eec4d5' }} />}>
        <Story
          savedScroll={savedScroll}
          onOpenProject={(id) => {
            window.location.hash = `case-${id}`
          }}
        />
      </Suspense>
    )
  }

  // A chapter picked from this page's menu should win over the remembered position
  const onNav = (e) => {
    const href = e.target.closest?.('a[href^="#"]')?.getAttribute('href')
    if (href) savedScroll.current = null
  }
  const backToWork = () => {
    window.location.hash = 'work'
  }

  return (
    <div className="home" onClick={onNav}>
      <Nav />
      {page === 'about' ? (
        <AboutPage />
      ) : (
        <>
          <main className="h-case">
            <div className="h-container h-case__top">
              <Button onClick={backToWork}>← Back to the map</Button>
              <p className="h-case__eyebrow">{project.title}</p>
            </div>
            <ProjectDetail project={project} onBack={backToWork} variant="home" />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}

export default AppStory
