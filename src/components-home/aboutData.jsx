// The words and photos of the About page.
import { contactEmail, socialLinks } from './homeData'

export const photos = [
  { src: '/about/portrait.webp', caption: 'This is me — usually with a smile', position: 'top' },
  { src: '/about/evening.webp', caption: 'A quiet pause between projects' },
  { src: '/about/workspace.webp', caption: 'Currently in Figma more than I care to admit' },
  { src: '/about/desk.webp', caption: 'Where the work actually happens' },
  { src: '/about/life.webp', caption: 'A little life outside the screen' },
]

export const detours = [
  {
    title: 'A plan that didn’t survive 2020',
    background: '#fbebea',
    paragraphs: [
      'I had just finished school when the pandemic hit. Then I fell seriously ill and lost a year to recovery.',
      'I taught myself for the architecture entrance exam in that time and ranked around 3,000 in India, but I missed the application windows. Nobody had shown me how the process worked, so I decided to find my own way forward.',
    ],
  },
  {
    title: 'A logo job that changed the direction',
    background: '#dbf5f0',
    paragraphs: [
      'Stuck at home, I turned to Google and YouTube, found freelancing, and started pitching on Upwork. The first jobs were small logos. I loved the work before I knew it was called **graphic design**, and then I set out to learn everything I could about it.',
    ],
  },
  {
    title: 'From how it looks to why it works',
    background: '#ffe3fb',
    paragraphs: [
      'In February 2022, after a few rejections, I got a graphic design internship. It became a full-time role within two months, and a promotion followed six months later.',
      'The work moved into websites, and my questions changed with it. Making something look right was no longer enough. I wanted to understand the structure underneath, and why some interfaces work when others don’t.',
    ],
  },
  {
    title: 'Product design, and a degree to match',
    background: '#e3f2ff',
    paragraphs: [
      'I turned down offers that would have pulled me away from UX, and joined **HestaBit** in April 2023.',
      'I was studying for a B.Sc. at the time, and full-time work left no room for lab practicals. So I switched to a distance-learning **BA in Psychology**. It answered the question I kept running into at work: why do people do what they do?',
    ],
  },
  {
    title: 'Trying something of my own',
    background: '#fff1cf',
    paragraphs: [
      'In August 2026 I started GiftingCraft, selling handmade flowers and accessories. It didn’t make back what I invested, and I closed it in October. I learned that making a good product isn’t enough if people never find it.',
    ],
  },
]

export const highlights = [
  { value: '10+', label: 'Enterprise products at HestaBit', color: '#dbf5f0' },
  { value: '6', label: 'AI applications among them', color: '#fbebea' },
  { value: '80+', label: 'Components in a shared design system', color: '#e3e3ff' },
]

export const connect = [
  { label: 'Email', value: contactEmail, href: `mailto:${contactEmail}` },
  { label: 'LinkedIn', value: '@kanchan-singh', href: socialLinks.find((s) => s.label === 'LinkedIn')?.href },
  { label: 'Dribbble', value: '@KanchanS19', href: socialLinks.find((s) => s.label === 'Dribbble')?.href },
]

export const today = [
  'At HestaBit I designed AI products, dashboards and enterprise workflows for web and mobile. The domains changed, but one question kept coming back: **what does this person need to decide right now?**',
  'Psychology changed how I answer it. On **Helpline Club**, a voice AI companion, it’s why streaks stay in the background: pushing people too hard to return could turn a supportive conversation into a game.',
  'AI has changed how I work, too. I use language models to map information architecture, look for edge cases and refine interface copy. Deciding what’s worth building, and what to leave out, is still my job.',
  'Most of my work has been in a service environment, where I often handed over a product before its results came in. I’m now looking for a team where I can **stay with the outcome**: ship, measure, learn and improve.',
]

/** Renders **bold** segments. */
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  )
}
