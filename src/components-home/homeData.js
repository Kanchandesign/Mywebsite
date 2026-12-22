// Content for the new homepage (Figma: My Portfolio → "Body", node 652:1491).
// `projectId` links each featured card to its case study in src/data/projects.js.

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanchan-singh-b3b002236', icon: '/mdi_linkedin.svg' },
  { label: 'Dribbble', href: 'https://dribbble.com/KanchanS19', icon: '/home/icon-dribbble.svg' },
]

export const featuredProjects = [
  {
    projectId: 2,
    title: 'Gaia',
    category: 'AI Hiring Campaign Platform',
    description:
      'Launching a hiring campaign hides a long chain of decisions. As one of four designers, I helped turn a heavy setup form into a guided path.',
    tags: 'AI • SaaS • Enterprise',
    image: '/home/project-gaia.webp',
    background: '#fffbf3',
  },
  {
    projectId: 3,
    title: 'Y22 AI',
    category: 'AI Sales Intelligence Platform',
    description:
      'Many sales reps practise on real customers. I designed a coaching loop where they rehearse with an AI prospect, see how they did, and know what to work on next.',
    tags: 'AI • SaaS • Enterprise',
    image: '/home/project-y22.webp',
    background: '#edfcf5',
  },
  {
    projectId: 1,
    title: 'Helpline Club',
    category: 'Voice-first AI Companion',
    description:
      'An AI companion has to feel human and still work as a business. As the only designer, I kept the call at the centre and the coins and streaks easy to understand.',
    tags: 'AI • Mobile App',
    image: '/home/project-helpline.webp',
    background: '#f8f3ff',
  },
  {
    projectId: 4,
    experiment: true, // shown apart from the main case studies
    title: 'Career Compass AI',
    category: 'AI Career Navigation Concept',
    description:
      'A three-day hackathon concept that connects skill gaps, learning, coaching and job readiness, so people always know their next step.',
    tags: 'AI • EdTech',
    image: '/home/project-career-compass.webp',
    background: '#f1fbff',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Start with the decision',
    body: 'Gaia’s first setup form showed every control at once, and it felt heavy. We changed it to ask for one kind of decision at a time.',
    icon: '/home/process-1.svg',
    background: '#fbebea',
  },
  {
    number: '02',
    title: 'Look past the main screen',
    body: 'Y22 AI began as a conversation tool. I gave the feedback after the call the same weight, because that’s where a rep learns what to change.',
    icon: '/home/process-2.svg',
    background: '#dbf5f0',
  },
  {
    number: '03',
    title: 'Explain it when it matters',
    body: 'Helpline Club’s coins and streaks were easy to confuse. Now each one explains itself when you tap it, not before.',
    icon: '/home/process-3.svg',
    background: '#ffe3fb',
  },
]

export const facts = [
  { value: '10+', label: 'Enterprise products at HestaBit', color: '#e3e3ff' },
  { value: '6', label: 'AI applications among them', color: '#e3f2ff' },
  { value: '80+', label: 'Components in a shared system', color: '#ffe3fb' },
]

// `sign` is the label split over the lines of the sign in front of each plant; `height` is the plant's.
export const skills = [
  { label: 'Product design', sign: ['Product', 'design'], height: 364 },
  { label: 'Interaction design', sign: ['Interaction', 'design'], height: 410 },
  { label: 'Information architecture', sign: ['Information', 'architecture'], height: 340 },
  { label: 'AI product UX', sign: ['AI product', 'UX'], height: 400 },
  { label: 'Design systems', sign: ['Design', 'systems'], height: 352 },
  { label: 'Prototyping', sign: ['Prototyping'], height: 384 },
]

export const contactEmail = 'kanchandecember2002@gmail.com'
