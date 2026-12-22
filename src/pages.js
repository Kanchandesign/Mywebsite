// Each page's code loads only when someone opens it.
export const loadPage = {
  home: () => import('./story/Story'),
  case: () => import('./case/CasePage'),
  about: () => import('./about/AboutStory'),
}
