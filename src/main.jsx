import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// ── Switch which portfolio renders by commenting/uncommenting one line ──
// import App from './App'     // previous sidebar site
// import App from './AppV2'   // experimental site
// import App from './AppHome' // homepage from Figma (My Portfolio → Body)
import App from './AppStory'   // animated story homepage

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
