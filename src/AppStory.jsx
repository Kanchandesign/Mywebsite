import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { announce, navigate, onNavigate } from './navigation'
import { loadPage } from './pages'
import { findRoute, SITE } from './routes'

const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)

function describe(route) {
  document.title = route.title
  setMeta('meta[name="description"]', route.description)
  setMeta('meta[property="og:title"]', route.title)
  setMeta('meta[property="og:description"]', route.description)
  setMeta('meta[property="og:url"]', SITE + route.path)
  setMeta('meta[property="og:image"]', SITE + route.image)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + route.path)
}

/** Shows the page for the current address. `initial` is the page the HTML was rendered with. */
function AppStory({ initial }) {
  const [{ route, Page }, setPage] = useState(initial)
  const savedScroll = useRef(null) // where the visitor left the homepage

  useEffect(() => {
    let latest = 0
    const onChange = () => {
      const next = findRoute(window.location.pathname)
      const request = (latest += 1)
      if (!next) {
        window.location.reload()
        return
      }
      loadPage[next.page]()
        .then((module) => {
          if (request !== latest) return
          setPage((now) => {
            if (now.route === next) return now
            describe(next)
            return { route: next, Page: module.default }
          })
        })
        .catch(() => window.location.reload())
    }
    return onNavigate(onChange)
  }, [])

  // Every page opens at its top; the homepage then finds its own place (see Story)
  const shown = useRef(route)
  useLayoutEffect(() => {
    if (shown.current === route) return
    shown.current = route
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  // Links between pages change the page without a reload
  const onClick = (e) => {
    const link = e.target.closest?.('a[href]')
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target) return
    const url = new URL(link.href)
    const next = url.origin === window.location.origin && findRoute(url.pathname)
    if (!next || (next === route && url.hash)) return
    e.preventDefault()
    // A chapter picked from the menu wins over the remembered position
    if (next.page === 'home') savedScroll.current = null
    navigate(url.pathname + url.hash)
    if (next === route) window.scrollTo({ top: 0 })
  }

  return (
    <div onClick={onClick}>
      <Page key={route.path} id={route.id} savedScroll={savedScroll} onOpenPage={navigate} />
    </div>
  )
}

/** Links from before each page had its own address: /#case-2, /#about-me. */
export function redirectOldLinks() {
  const target = window.__oldLink?.(window.location.hash)
  if (!target) return
  window.history.replaceState(null, '', target)
  announce()
}

export default AppStory
