import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App, { redirectOldLinks } from './AppStory'
import { loadPage } from './pages'
import { findRoute, routes } from './routes'

const root = document.getElementById('root')
const route = findRoute(window.location.pathname) ?? routes[0]

loadPage[route.page]().then(({ default: Page }) => {
  const app = (
    <React.StrictMode>
      <App initial={{ route, Page }} />
    </React.StrictMode>
  )
  // The build puts each page's finished HTML in #root; the dev server leaves it empty
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})

window.addEventListener('hashchange', redirectOldLinks)
