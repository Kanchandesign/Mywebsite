// Used only by scripts/prerender.mjs, at build time.
import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './AppStory'
import { loadPage } from './pages'

export { casePaths, routes, SITE } from './routes'

export async function render(route) {
  const { default: Page } = await loadPage[route.page]()
  return renderToString(
    <React.StrictMode>
      <App initial={{ route, Page }} />
    </React.StrictMode>,
  )
}
