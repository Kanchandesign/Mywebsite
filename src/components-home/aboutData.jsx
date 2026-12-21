// The words and photos of the About page.
import { contactEmail, socialLinks } from './homeData'

export const photos = [
  { src: '/about/portrait.png', caption: 'This is me — usually with a smile', position: 'top' },
  { src: '/about/evening.png', caption: 'A quiet pause between projects' },
  { src: '/about/workspace.png', caption: 'Currently in Figma more than I care to admit' },
  { src: '/about/desk.png', caption: 'Where the work actually happens' },
  { src: '/about/life.webp', caption: 'A little life outside the screen' },
]

export const detours = [
  {
    title: 'The Pandemic & The Reset',
    background: '#fbebea',
    paragraphs: [
      'Right after I finished my 12th grade, the pandemic hit. The world shut down, uncertainty was everywhere, and standard college admissions became impossible. To make things harder, I fell severely ill, losing an entire year (2020 to 2021) purely to recovery.',
      'During this phase, I self-studied for the JEE Mains Paper 2 (B.Arch). Even though I froze during the actual exam, I still managed an All India Rank around 3,000. But due to a lack of guidance, I missed the admission application windows. Navigating everything without proper information made things incredibly difficult, so I decided to take charge of my own destiny.',
    ],
  },
  {
    title: 'The Hustle & The Spark',
    background: '#dbf5f0',
    paragraphs: [
      'Isolated and trying to figure out a path forward, I turned to Google and YouTube. I discovered freelancing and thought, “Let’s try this to stand on my own feet.” I started pitching on Upwork, landing minor logo design projects. I quickly realized I loved the work, discovered it belonged to a broader field called **Graphic Design**, and immersed myself in learning everything about it.',
    ],
  },
  {
    title: 'The Corporate Proof',
    background: '#ffe3fb',
    paragraphs: [
      'In February 2022, after facing 2–3 initial rejections, I secured a graphic design internship. I put everything into my work. Within just two months, the team offered me a full-time role. Six months later, I was promoted. Another six months later, I earned my first salary hike.',
      'By this point, I had naturally transitioned into website design. I loved building interfaces, but I wanted to go deeper than just making things look visually good. I wanted to understand the backend, the functional UX, and the architecture of why things worked.',
    ],
  },
  {
    title: 'Stepping into Deep Product Design',
    background: '#e3f2ff',
    paragraphs: [
      'Knowing I wanted to focus strictly on core UI/UX, I started interviewing again. I faced rejections, and I turned down offers that didn’t match my focus, until I joined **HestaBit** as a UI/UX Designer in April 2023. At the time, I was also pursuing a regular B.Sc. degree, but balancing intense full-time design workloads with heavy science practicals became impossible.',
      'I paused, researched alternative paths, and made a strategic choice to switch to a distance-learning **BA in Psychology**. As a naturally curious person, I had always been fascinated by human behavior—why people take certain actions and what triggers their decisions.',
    ],
  },
]

export const highlights = [
  { value: '90%', label: 'Salary hike in my first year and a half', color: '#fbebea' },
  { value: '70%', label: 'Salary hike in my second year', color: '#dbf5f0' },
  { value: '3+', label: 'Years designing digital products', color: '#e3e3ff' },
]

export const connect = [
  { label: 'Email', value: contactEmail, href: `mailto:${contactEmail}` },
  { label: 'LinkedIn', value: '@kanchan-singh', href: socialLinks.find((s) => s.label === 'LinkedIn')?.href },
  { label: 'Dribbble', value: '@KanchanS19', href: socialLinks.find((s) => s.label === 'Dribbble')?.href },
  { label: 'Behance', value: '@kanchansingh11', href: socialLinks.find((s) => s.label === 'Behance')?.href },
]

export const today = [
  'Studying psychology while designing enterprise systems became my ultimate unfair advantage. As a UX designer, understanding human behavior allowed me to design with profound empathy. I began building interfaces that systematically eliminated cognitive load, ensuring users felt completely unburdened and at ease while navigating complex software.',
  'I put these exact behavioral principles into practice on **Helpline Club**, our Voice AI platform, delivering some of my finest architecture work. My contributions drove massive business value, translating into a **90% salary hike** in my first year and a half, followed by a **70% hike** in my second year.',
  'After driving massive growth at HestaBit, I am now looking for my next challenge—ready to bring my experience in complex systems and human psychology to a high-impact product team.',
  'With AI reshaping everything, I believe in this craft more than ever. The workflows have changed. I remember how boxed-in design used to feel, capped by what we could create on a canvas. Now, whatever we can imagine, we can actually build. That makes us the **most powerful generation of designers to ever exist**—and I am ready for the next complex challenge.',
]

/** Renders **bold** segments. */
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  )
}
