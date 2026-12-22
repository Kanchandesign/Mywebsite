// The case studies that read as one long page: Gaia and Helpline Club.
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import '../story/Story.css'
import './CasePage.css'
import './LongCase.css'
import { IllustrationDefs } from '../components-home/illustrations/parts'
import { useMotionPreference } from '../story/motion'
import SiteNav from '../story/SiteNav'
import { caseData } from './caseData'
import { Crumbs, nameOf, NextCase, SiteFooter, TopPicture } from './frame'
import { animateOpening, BigTitle, Scribble, usePageMotion } from './kit'

const Page = createContext(null) // { sections, open }: the page's section names, and how to enlarge a screen

/** A screen that opens full size. */
export function Zoom(image) {
  const { open } = useContext(Page)
  return (
    <button className="zoom" type="button" onClick={() => open(image)}>
      <img {...image} loading="lazy" />
    </button>
  )
}

/** One part of the story, numbered and named as in "On this page". */
export function Section({ id, children }) {
  const { sections } = useContext(Page)
  const at = sections.findIndex(([key]) => key === id)
  return (
    <section id={id}>
      <p className="cp-tag">
        <b>{String(at + 1).padStart(2, '0')}</b> {sections[at][1]}
      </p>
      {children}
    </section>
  )
}

/** A table that turns into cards on a phone, where each cell carries its column's name. */
export function Table({ label, heads, rows }) {
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label={label}>
      <table>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={heads[i]} data-label={i ? heads[i] : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** "On this page", which marks the section being read. */
function Contents({ sections }) {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), { rootMargin: '-20% 0px -70% 0px' })
    sections.forEach(([id]) => seen.observe(document.getElementById(id)))
    return () => seen.disconnect()
  }, [sections])
  return (
    <nav className="toc" aria-label="Case study sections">
      <p>On this page</p>
      <ul>
        {sections.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Everything around the story. `picture` is one image, or several phone screens. */
export default function LongCase({ id, sections, headline, lead, brief, picture, next, children }) {
  const [big, setBig] = useState(null)
  const dialog = useRef(null)
  const root = useRef(null)
  const [live, setLive] = useMotionPreference()
  const { accent, pop, paper } = caseData[id]

  useEffect(() => {
    if (big) dialog.current.showModal()
  }, [big])

  usePageMotion(root, live, animateOpening)

  return (
    <div ref={root} className="cp lc" style={{ '--accent': accent, '--pop': pop, '--paper': paper }}>
      <IllustrationDefs />
      <SiteNav current="Work" />

      <main>
        <article>
          <div className="cp-head cp-wrap">
            <Crumbs id={id} />
            <div className="cp-top">
              <div className="cp-top__words">
                <BigTitle text={nameOf(id).title} />
                <p className="cp-headline-text">{headline}</p>
                <p className="cp-summary cp-summary--small">{lead}</p>
                <dl className="cp-brief">
                  {brief.map(([term, text]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <TopPicture id={id} image={picture} clear={!Array.isArray(picture)} />
            </div>
            <Scribble />
          </div>

          <div className="cp-wrap long">
            <Contents sections={sections} />
            <div className="body">
              <Page.Provider value={{ sections, open: setBig }}>{children}</Page.Provider>
            </div>
          </div>
        </article>
        <NextCase id={id} line={next} />
      </main>

      <dialog ref={dialog} className="cp-zoom" aria-label="Enlarged image" onClick={(e) => e.target.tagName !== 'IMG' && dialog.current.close()} onClose={() => setBig(null)}>
        <button type="button">Close</button>
        {big ? <img src={big.src} alt={big.alt} width={big.width} height={big.height} /> : null}
      </dialog>

      <SiteFooter live={live} setLive={setLive} />
    </div>
  )
}
