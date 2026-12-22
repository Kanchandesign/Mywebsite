// Words for the story homepage. Projects, skills, facts, process and links still come from
// components-home/homeData.js, so there is one place to edit each of them.

export const chapters = [
  { id: 'top', label: 'Intro', tone: 'ink' },
  { id: 'work', label: 'Work', tone: 'ink' },
  { id: 'process', label: 'How I work', tone: 'ink' },
  { id: 'skills', label: 'Skills', tone: 'ink' },
  // The first two places on this road are dark, the last two bright: the frame changes colour with them
  { id: 'about', label: 'My story', tone: 'light', inkFrom: 2.55 },
  { id: 'journey', label: 'Experience', tone: 'light' },
  { id: 'contact', label: 'Contact', tone: 'light' },
]

export const detours = [
  {
    when: '2020',
    title: 'The world shut down.',
    body: 'I had just finished school when the pandemic hit. Then I fell ill and lost a year to recovery. I still ranked around 3,000 in India for architecture, but missed the admission window.',
    tone: 'light',
  },
  {
    when: '2021',
    title: 'Then, a spark.',
    body: 'Stuck at home, I taught myself to freelance and pitched for small logo jobs on Upwork. The thing I loved turned out to have a name: design.',
    tone: 'light',
  },
  {
    when: '2022',
    title: 'One yes was enough.',
    body: 'After a few rejections, I landed an internship. It became a full-time job in two months and a promotion six months later. I moved into web design, and wanted to go deeper than how things looked.',
    tone: 'ink',
  },
  {
    when: '2023',
    title: 'But why do people do that?',
    body: 'I joined HestaBit and switched my degree to psychology. If I was going to design people’s decisions, I wanted to understand how they make them.',
    tone: 'ink',
  },
]

export const climb = [
  {
    when: 'March 2021 – February 2022',
    title: 'Freelance product designer',
    place: 'Remote',
    body: 'Worked with early-stage founders to sketch and prototype first versions of their products, then revised them using early user feedback.',
  },
  {
    when: 'February 2022 – March 2023',
    title: 'Graphic & visual designer',
    place: 'AB Web Technologies, Noida',
    body: 'Built visual identities, type and layout systems, then moved into web design. This is where structure started to interest me more than style.',
  },
  {
    when: 'April 2023 – July 2026',
    title: 'Product Designer',
    place: 'HestaBit, Noida',
    body: 'Designed enterprise web and mobile products from requirements to QA, six of them AI applications. I also built the shared component system that kept them consistent.',
  },
  {
    when: 'July 2026',
    title: 'BA in Psychology',
    place: 'IGNOU, alongside full-time work',
    body: 'A degree in how people think and decide, earned while designing products that ask them to do both.',
  },
  {
    when: 'August – October 2026',
    title: 'Founder',
    place: 'GiftingCraft',
    body: 'Made and sold handmade flowers and accessories through Meesho, an event stall and the local market. Sales didn’t cover what I invested, so I closed it. I had put too much into making products and too little into reaching customers.',
  },
]

/** Theme for each mission island, keyed by project id. */
export const missionThemes = {
  3: { prop: 'voice', iris: '#7a3ff2' },
  1: { prop: 'phone', iris: '#8b76dc' },
  2: { prop: 'megaphone', iris: '#0c4a43' },
  4: { prop: 'compass', iris: '#2430e0' },
}
