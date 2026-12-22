// Moving between pages without a full reload. AppStory listens for the changes.

let navigated = false

/** False until the visitor opens a second page: the first one arrives as finished HTML. */
export const hasNavigated = () => navigated

const EVENT = 'site:navigate'

/** Tells the app that the address has already changed. */
export function announce() {
  navigated = true
  window.dispatchEvent(new Event(EVENT))
}

export function navigate(href) {
  window.history.pushState(null, '', href)
  announce()
}

export function onNavigate(fn) {
  window.addEventListener(EVENT, fn)
  window.addEventListener('popstate', fn)
  return () => {
    window.removeEventListener(EVENT, fn)
    window.removeEventListener('popstate', fn)
  }
}
