// Every page of the site: its address, and what search engines and link previews show for it.
// scripts/prerender.mjs writes one HTML file per entry; index.html redirects the old #case-… links.

export const SITE = 'https://kanchan.work'

export const casePaths = {
  2: '/work/gaia',
  3: '/work/y22-ai',
  1: '/work/helpline-club',
  4: '/work/career-compass-ai',
}

export const routes = [
  {
    path: '/',
    page: 'home',
    title: 'Kanchan Singh | Product Designer',
    description: 'I design AI products people can understand and question. At HestaBit, I worked on hiring, sales coaching and voice.',
    image: '/share/home.jpg',
  },
  {
    path: casePaths[2],
    page: 'gaia',
    title: 'Gaia case study | Kanchan Singh, Product Designer',
    description: 'Four roles, one campaign, and a clear answer to “whose turn is it?” How two of us designed Gaia, a hiring campaign platform with help from AI.',
    image: '/share/gaia.jpg',
  },
  {
    path: casePaths[3],
    page: 'case',
    id: 3,
    title: 'Y22 AI case study | Kanchan Singh, Product Designer',
    description: 'Designing an AI sales coach around the feedback after the call, so reps know what to work on next.',
    image: '/share/y22-ai.jpg',
  },
  {
    path: casePaths[1],
    page: 'helpline',
    title: 'Helpline Club case study | Kanchan Singh, Product Designer',
    description: 'An AI that calls you, instead of another chat window. How I designed Helpline Club, a voice app where people ring an AI persona, and it can ring them.',
    image: '/share/helpline-club.jpg',
  },
  {
    path: casePaths[4],
    page: 'case',
    id: 4,
    title: 'Career Compass AI | Kanchan Singh, Product Designer',
    description: 'A three-day hackathon concept that joins skill gaps, learning, coaching and job readiness into one path.',
    image: '/share/career-compass-ai.jpg',
  },
  {
    path: '/about',
    page: 'about',
    title: 'About Kanchan Singh | Product Designer',
    description: 'How a missed architecture place, small logo jobs and a psychology degree led me to product design.',
    image: '/share/home.jpg',
  },
]

export const findRoute = (pathname) => routes.find((r) => r.path === (pathname.replace(/\/+$/, '') || '/')) ?? null
