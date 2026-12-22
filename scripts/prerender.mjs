// Runs after `vite build`: writes dist/<page>/index.html for every page in src/routes.js, with its
// text, title, description and share image already in the HTML. Then the browser takes over from there.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { casePaths, render, routes, SITE } = await import(pathToFileURL(path.resolve('node_modules/.prerender/entry-server.js')))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))

const ENTRY = { home: 'src/story/Story.jsx', case: 'src/case/CasePage.jsx', gaia: 'src/case/GaiaPage.jsx', helpline: 'src/case/HelplinePage.jsx', about: 'src/about/AboutStory.jsx' }

/** The scripts and styles one page needs, so they load with the HTML instead of after it. */
function assets(key, seen = new Set(), css = new Set()) {
  if (!seen.has(key)) {
    seen.add(key)
    manifest[key].imports?.forEach((k) => assets(k, seen, css))
    manifest[key].css?.forEach((f) => css.add(f))
  }
  return { css, js: [...seen].map((k) => manifest[k].file) }
}

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`)
  // With no second group, the next argument is the match's position (a number), not text
  return html.replace(pattern, (_, before, after) => before + escape(value) + (typeof after === 'string' ? after : ''))
}

// index.html redirects old links with its own copy of these addresses: stop if the two disagree
for (const [id, to] of Object.entries(casePaths)) {
  if (!template.includes(`'#case-${id}': '${to}'`)) throw new Error(`index.html does not redirect #case-${id} to ${to}`)
}

for (const route of routes) {
  const { css, js } = assets(ENTRY[route.page])
  const links = [
    ...[...css].filter((f) => !template.includes(f)).map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...js.filter((f) => !template.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ]
  let html = template
  html = swap(html, /(<title>)[^<]*(<\/title>)/, route.title)
  html = swap(html, /(<meta name="description" content=")[^"]*/, route.description)
  html = swap(html, /(<link rel="canonical" href=")[^"]*/, SITE + route.path)
  for (const kind of ['property="og', 'name="twitter']) {
    html = swap(html, new RegExp(`(<meta ${kind}:title" content=")[^"]*`), route.title)
    html = swap(html, new RegExp(`(<meta ${kind}:description" content=")[^"]*`), route.description)
    html = swap(html, new RegExp(`(<meta ${kind}:image" content=")[^"]*`), SITE + route.image)
  }
  html = swap(html, /(<meta property="og:url" content=")[^"]*/, SITE + route.path)
  html = html.replace('</head>', () => `  ${links.join('\n    ')}\n  </head>`)
  const body = await render(route)
  html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  if (!html.includes(body)) throw new Error('index.html has no empty #root')
  for (const tag of [
    `<title>${escape(route.title)}</title>`,
    `name="description" content="${escape(route.description)}"`,
    `rel="canonical" href="${SITE + route.path}"`,
    `property="og:url" content="${SITE + route.path}"`,
    ...['property="og', 'name="twitter'].flatMap((kind) => [
      `${kind}:title" content="${escape(route.title)}"`,
      `${kind}:description" content="${escape(route.description)}"`,
      `${kind}:image" content="${SITE + route.image}"`,
    ]),
  ]) {
    if (!html.includes(tag)) throw new Error(`${route.path} has the wrong ${tag}`)
  }
  const file = path.join(dist, route.path, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`${route.path}  ${(html.length / 1024).toFixed(0)} KB`)
}

const urls = routes.map((r) => `  <url><loc>${SITE}${r.path}</loc></url>`).join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await rm(path.join(dist, '.vite'), { recursive: true })
