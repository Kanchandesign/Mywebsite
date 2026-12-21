import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './AppHome.css'
import { projects } from './data/projects'

const Story = lazy(() => import('./story/Story'))
const CasePage = lazy(() => import('./case/CasePage'))
const AboutStory = lazy(() => import('./about/AboutStory'))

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

  // A chapter picked from this page's menu should win over the remembered position;
  // moving between missions keeps it
  const onNav = (e) => {
    const href = e.target.closest?.('a[href^="#"]')?.getAttribute('href')
    if (href && !href.startsWith('#case-')) savedScroll.current = null
  }

  if (project) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#fff9fd' }} />}>
        <div onClick={onNav}>
          <CasePage
            key={project.id}
            project={project}
            onBack={() => {
              window.location.hash = 'work'
            }}
          />
        </div>
      </Suspense>
    )
  }

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#fff5f9' }} />}>
      <div onClick={onNav}>
        <AboutStory
          onBack={() => {
            window.location.hash = 'top'
          }}
        />
      </div>
    </Suspense>
  )
}

export default AppStory
