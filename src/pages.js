// Each page's code loads only when someone opens it.
export const loadPage = {
  home: () => import('./story/Story'),
  case: () => import('./case/CasePage'),
  gaia: () => import('./case/GaiaPage'),
  helpline: () => import('./case/HelplinePage'),
  about: () => import('./about/AboutStory'),
}
