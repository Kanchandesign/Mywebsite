// Words for the story homepage. Projects, skills, facts, process and links still come from
// components-home/homeData.js, so there is one place to edit each of them.

export const chapters = [
  { id: 'top', label: 'Opening', tone: 'ink' },
  // The first two places are dark, the last two bright: the frame changes colour with them
  { id: 'about', label: 'The detours', tone: 'light', inkFrom: 2.55 },
  { id: 'skills', label: 'The grove', tone: 'ink' },
  { id: 'process', label: 'The river', tone: 'ink' },
  { id: 'work', label: 'The missions', tone: 'ink' },
  { id: 'journey', label: 'The climb', tone: 'light' },
  { id: 'contact', label: 'The campfire', tone: 'light' },
]

export const detours = [
  {
    when: '2020',
    title: 'The world shut down.',
    body: 'I had just finished 12th grade when the pandemic hit. Then I fell ill and lost a year to recovery. I still ranked around 3,000 in India for architecture, and missed the admission window.',
    tone: 'light',
  },
  {
    when: '2021',
    title: 'Then, a spark.',
    body: 'Stuck at home, I found freelancing through Google and YouTube. I pitched for small logo jobs on Upwork and learned that the thing I loved had a name: graphic design.',
    tone: 'light',
  },
  {
    when: '2022',
    title: 'One yes was enough.',
    body: 'After a few rejections I landed an internship. Two months in, it became a full-time job. Six months later, a promotion. Six more, my first raise.',
    tone: 'ink',
  },
  {
    when: '2023',
    title: 'But why do people do that?',
    body: 'I joined HestaBit as a UI/UX designer and switched my degree to psychology. I wanted to know what makes people act, not only what looks good.',
    tone: 'ink',
  },
]

export const climb = [
  {
    when: 'March 2021 – February 2022',
    title: 'Freelance product designer',
    place: 'Remote',
    body: 'Sketched and prototyped first versions of products with early-stage founders, then reshaped them around what users said.',
  },
  {
    when: 'February 2022 – March 2023',
    title: 'Graphic & visual designer',
    place: 'AB Web Technologies, Noida',
    body: 'Built visual identities, type and layout systems. That groundwork led straight into product UX.',
  },
  {
    when: 'April 2023 – Present',
    title: 'Product & UI/UX designer',
    place: 'HestaBit, Noida',
    body: 'Own UX for 10+ web and mobile enterprise products. 220+ production-ready screens and a design system of 80+ components.',
  },
  {
    when: 'July 2026',
    title: 'BA in Psychology',
    place: 'IGNOU, alongside full-time work',
    body: 'Mental models and human behaviour, applied to complex interfaces every working day.',
  },
]

/** Theme for each mission island, keyed by project id. */
export const missionThemes = {
  3: { prop: 'voice', iris: '#7a3ff2' },
  1: { prop: 'phone', iris: '#8b76dc' },
  2: { prop: 'megaphone', iris: '#0c4a43' },
  4: { prop: 'compass', iris: '#2430e0' },
}
