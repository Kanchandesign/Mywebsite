import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './Story.css'
import { gsap, ScrollTrigger, useMotionPreference } from './motion'
import { chapters } from './storyData'
import { casePaths } from '../routes'
import SiteNav from './SiteNav'
import { MotionSwitch } from './ui'
import { IllustrationDefs } from '../components-home/illustrations/parts'
import Opening from './chapters/Opening'
import Detours from './chapters/Detours'
import Grove from './chapters/Grove'
import River from './chapters/River'
import Missions from './chapters/Missions'
import Climb from './chapters/Climb'
import Campfire from './chapters/Campfire'

/* Where a link to a chapter lands, in screens from its start: once the scene is on and its text is up. */
const LANDING = { top: 0, about: 1.25, skills: 1.3, process: 1.55, work: 1.2, journey: 1.35, contact: 2 }

function Story({ onOpenPage, savedScroll }) {
  const [live, setLive] = useMotionPreference()
  const [active, setActive] = useState('top')
  const [tone, setTone] = useState('ink')
  const lenisRef = useRef(null)
  const irisRef = useRef(null)

  const goTo = useCallback(
    (id, immediate) => {
      const el = document.getElementById(id)
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      const y = live ? top + LANDING[id] * (el.firstElementChild.offsetHeight || window.innerHeight) : top
      if (lenisRef.current) {
        const far = Math.abs(y - window.scrollY) / window.innerHeight
        lenisRef.current.scrollTo(y, { immediate, force: true, duration: Math.min(1 + far * 0.18, 3.2) })
      } else window.scrollTo({ top: y, behavior: 'instant' })
    },
    [live],
  )

  // Smooth scrolling, driven by the same clock as the animations
  useEffect(() => {
    if (!live) return undefined
    const lenis = new Lenis({ lerp: 0.1, autoRaf: false })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [live])

  // First view: back from a case study, or a link straight to a chapter
  useEffect(() => {
    ScrollTrigger.refresh()
    const id = window.location.hash.slice(1)
    if (savedScroll.current !== null) {
      const y = savedScroll.current
      if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true })
      else window.scrollTo({ top: y, behavior: 'instant' })
    } else if (id) goTo(id, true)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onHash = () => goTo(window.location.hash.slice(1) || 'top')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [goTo, savedScroll])

  // Which chapter is on
  useEffect(() => {
    let queued = false
    const read = () => {
      queued = false
      if (!document.getElementById('top')) return // the visitor has left the homepage
      const line = window.innerHeight * (live ? -0.55 : 0.4)
      let current = 'top'
      chapters.forEach((c) => {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= line) current = c.id
      })
      setActive(current)
      const chapter = chapters.find((c) => c.id === current)
      const into = -document.getElementById(current).getBoundingClientRect().top / window.innerHeight
      setTone(!live || (chapter.inkFrom && into > chapter.inkFrom) ? 'ink' : chapter.tone)
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(read)
      }
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [live])

  // The page stays covered until the animated version has replaced the still one (see index.html)
  useEffect(() => {
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('motion-pending')))
    return () => cancelAnimationFrame(frame)
  }, [])

  // Chapter links travel through the story instead of jumping
  const onClick = (e) => {
    const link = e.target.closest?.('a[href^="#"], a[href^="/"]')
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
    const href = link.getAttribute('href')
    if (href === '/about') savedScroll.current = window.scrollY
    const id = href === '/' ? 'top' : href.match(/^\/?#(.+)/)?.[1]
    if (!chapters.some((c) => c.id === id)) return
    e.preventDefault()
    window.history.pushState(null, '', id === 'top' ? '/' : `#${id}`)
    goTo(id)
  }

  // Opening a case study: the screen closes in on the island's colour, then the case study opens
  const enter = (id, e, color) => {
    if (e?.metaKey || e?.ctrlKey || e?.shiftKey) return
    e?.preventDefault()
    savedScroll.current = window.scrollY
    if (!live || !irisRef.current) {
      onOpenPage(casePaths[id])
      return
    }
    const box = e.currentTarget.getBoundingClientRect()
    const at = `${box.left + box.width / 2}px ${box.top + box.height / 2}px`
    gsap.set(irisRef.current, { background: color, display: 'block' })
    gsap.fromTo(
      irisRef.current,
      { clipPath: `circle(0px at ${at})` },
      { clipPath: `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${at})`, duration: 0.75, ease: 'power2.in', onComplete: () => onOpenPage(casePaths[id]) },
    )
  }

  const props = { live }
  return (
    <div className={`story${live ? ' is-live' : ''}`} data-tone={tone} onClick={onClick}>
      <IllustrationDefs />
      <SiteNav className="st-hud" current={active === 'work' ? 'Work' : active === 'contact' ? 'Contact' : undefined} />
      <MotionSwitch live={live} setLive={setLive} className="st-motion" />

      <nav className="st-trail" aria-label="Sections">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={c.id === active ? 'step' : undefined}>
            <span>{c.label}</span>
          </a>
        ))}
      </nav>

      <main key={live ? 'live' : 'still'}>
        <Opening {...props} />
        <Missions {...props} onOpenProject={enter} />
        <River {...props} />
        <Grove {...props} />
        <Detours {...props} />
        <Climb {...props} />
        <Campfire {...props} />
      </main>
      <div ref={irisRef} className="st-iris" aria-hidden="true" />
    </div>
  )
}

export default Story
