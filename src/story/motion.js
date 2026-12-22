import { useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const QUERY = '(prefers-reduced-motion: reduce)'
const KEY = 'story-motion'

const read = () => {
  try {
    return window.localStorage.getItem(KEY)
  } catch {
    return null
  }
}

const listeners = new Set()
let choice // this visit's choice, for browsers that won't store it

const wantsMotion = () => {
  const saved = choice ?? read()
  return saved ? saved === 'on' : !window.matchMedia(QUERY).matches
}

const subscribe = (fn) => {
  const mq = window.matchMedia(QUERY)
  listeners.add(fn)
  mq.addEventListener('change', fn)
  return () => {
    listeners.delete(fn)
    mq.removeEventListener('change', fn)
  }
}

const choose = (next) => {
  choice = next ? 'on' : 'off'
  try {
    window.localStorage.setItem(KEY, choice)
  } catch {
    /* private mode: the choice lasts for this visit */
  }
  listeners.forEach((fn) => fn())
}

/**
 * [live, setLive]. Follows the system's reduced-motion setting until the visitor picks one here.
 * The pre-rendered HTML is always the still version, so every word is readable without JavaScript.
 */
export function useMotionPreference() {
  const live = useSyncExternalStore(subscribe, wantsMotion, () => false)
  return [live, choose]
}

/** Shows a piece of narration between two points of a chapter's timeline. */
export function beat(tl, target, from, to) {
  tl.fromTo(target, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, from)
  tl.fromTo(
    gsap.utils.toArray(target).flatMap((el) => Array.from(el.children)),
    { y: 46 },
    { y: 0, duration: 0.2, stagger: 0.035, ease: 'power2.out' },
    from,
  )
  if (to !== undefined) {
    tl.to(target, { autoAlpha: 0, y: -50, duration: 0.14, ease: 'power1.in' }, to)
  }
  return tl
}

/** fromTo with a stagger, one tween per element so each one waits in its starting pose. */
export function each(tl, targets, from, to, at, stagger) {
  gsap.utils.toArray(targets).forEach((el, i) => tl.fromTo(el, from, { ...to }, at + i * stagger))
  return tl
}

/** Draws an SVG path that has pathLength="1". */
export function draw(tl, target, at, duration, vars = {}) {
  return tl.fromTo(
    target,
    { strokeDasharray: '1 1', strokeDashoffset: 1 },
    { strokeDashoffset: 0, duration, ...vars },
    at,
  )
}

/**
 * Walk cycle for <Walker>. Feed it the distance walked: the legs follow the scroll exactly,
 * and settle to a standing pose when it stops.
 */
export function createWalker(svg) {
  const part = (name) => svg.querySelector(`[data-rig="${name}"]`)
  const rig = Object.fromEntries(
    ['body', 'legNear', 'legFar', 'kneeNear', 'kneeFar', 'armNear', 'armFar'].map((n) => [n, part(n)]),
  )
  const flip = part('flip')
  let distance = 0
  let last = 0
  let stride = 0
  let facing = 1

  const rotate = (el, deg) => el.setAttribute('transform', `rotate(${deg.toFixed(2)})`)
  const tick = () => {
    const moving = Math.abs(distance - last) > 0.05
    if (!moving && stride < 0.004) return
    if (moving) facing = distance > last ? 1 : -1
    last = distance
    stride += ((moving ? 1 : 0) - stride) * (moving ? 0.2 : 0.1)
    const p = (distance / 210) * Math.PI * 2
    const swing = Math.sin(p)
    rotate(rig.legNear, -27 * swing * stride)
    rotate(rig.legFar, 27 * swing * stride)
    rotate(rig.kneeNear, (6 + 40 * Math.max(0, Math.cos(p) * facing)) * stride)
    rotate(rig.kneeFar, (6 + 40 * Math.max(0, -Math.cos(p) * facing)) * stride)
    rotate(rig.armNear, 26 * swing * stride)
    rotate(rig.armFar, -26 * swing * stride)
    rig.body.setAttribute('transform', `translate(0 ${(-7 * Math.abs(Math.cos(p)) * stride).toFixed(2)})`)
  }
  gsap.ticker.add(tick)
  return {
    to(d) {
      distance = d
    },
    face(dir) {
      flip.setAttribute('transform', dir < 0 ? 'translate(260 0) scale(-1 1)' : '')
    },
    destroy() {
      gsap.ticker.remove(tick)
    },
  }
}

export { gsap, ScrollTrigger }
