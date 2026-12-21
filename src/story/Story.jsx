import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './Story.css'
import { gsap, ScrollTrigger, useMotionPreference } from './motion'
import { chapters } from './storyData'
import { socialLinks } from '../components-home/homeData'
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

function Story({ onOpenProject, savedScroll }) {
  const [live, setLive] = useMotionPreference()
  const [active, setActive] = useState('top')
  const [tone, setTone] = useState('ink')
  const [menu, setMenu] = useState(false)
  const lenisRef = useRef(null)
  const irisRef = useRef(null)
  const menuButton = useRef(null)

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
      savedScroll.current = null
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

  useEffect(() => {
    if (!menu) return undefined
    lenisRef.current?.stop()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenisRef.current?.start()
    }
  }, [menu])

  // Chapter links travel through the story instead of jumping
  const onClick = (e) => {
    const link = e.target.closest?.('a[href^="#"]')
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
    const id = link.getAttribute('href').slice(1)
    if (id === 'about-me') {
      savedScroll.current = window.scrollY
      return
    }
    if (!chapters.some((c) => c.id === id)) return
    e.preventDefault()
    window.history.pushState(null, '', `#${id}`)
    setMenu(false)
    lenisRef.current?.start()
    goTo(id)
  }

  // Entering a mission: the screen closes in on the island's colour, then the case study opens
  const enter = (id, e, color) => {
    if (e?.metaKey || e?.ctrlKey || e?.shiftKey) return
    e?.preventDefault()
    savedScroll.current = window.scrollY
    if (!live || !irisRef.current) {
      onOpenProject(id)
      return
    }
    const box = e.currentTarget.getBoundingClientRect()
    const at = `${box.left + box.width / 2}px ${box.top + box.height / 2}px`
    gsap.set(irisRef.current, { background: color, display: 'block' })
    gsap.fromTo(
      irisRef.current,
      { clipPath: `circle(0px at ${at})` },
      { clipPath: `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${at})`, duration: 0.75, ease: 'power2.in', onComplete: () => onOpenProject(id) },
    )
  }

  const props = { live }
  return (
    <div className={`story${live ? ' is-live' : ''}`} data-tone={tone} onClick={onClick}>
      <IllustrationDefs />
      {live ? (
        <button type="button" className="st-skip" onClick={() => setLive(false)}>
          Read without animation
        </button>
      ) : null}

      <header className="st-hud">
        <a className="st-logo" href="#top">
          Kanchan
        </a>
        <button ref={menuButton} type="button" className="st-menubtn" aria-expanded={menu} aria-controls="st-menu" onClick={() => setMenu((v) => !v)}>
          {menu ? 'Close' : 'Map'}
        </button>
      </header>

      <nav className="st-trail" aria-label="Chapters">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-current={c.id === active ? 'step' : undefined}>
            <span>{c.label}</span>
          </a>
        ))}
      </nav>

      <div id="st-menu" className={`st-menu${menu ? ' is-open' : ''}`} inert={!menu}>
        <nav className="st-menu__chapters" aria-label="Story map">
          {chapters.map((c) => (
            <a key={c.id} href={`#${c.id}`} aria-current={c.id === active ? 'step' : undefined}>
              {c.label}
            </a>
          ))}
        </nav>
        <div className="st-menu__side">
          <a href="#about-me">About me, in full</a>
          <a href="/resume.pdf?v=20260907" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
          <button type="button" aria-pressed={live} onClick={() => { setLive(!live); setMenu(false) }}>
            Animation: {live ? 'on' : 'off'}
          </button>
        </div>
      </div>

      <main key={live ? 'live' : 'still'}>
        <Opening {...props} />
        <Detours {...props} />
        <Grove {...props} />
        <River {...props} />
        <Missions {...props} onOpenProject={enter} />
        <Climb {...props} />
        <Campfire {...props} />
      </main>
      <div ref={irisRef} className="st-iris" aria-hidden="true" />
    </div>
  )
}

export default Story
