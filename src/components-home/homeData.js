// Content for the new homepage (Figma: My Portfolio → "Body", node 652:1491).
// `projectId` links each featured card to its case study in src/data/projects.js.

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about-me' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanchan-singh-b3b002236', icon: '/mdi_linkedin.svg' },
  { label: 'Dribbble', href: 'https://dribbble.com/KanchanS19', icon: '/home/icon-dribbble.svg' },
  { label: 'Behance', href: 'https://www.behance.net/kanchansingh11', icon: '/mage_behance.svg' },
]

export const featuredProjects = [
  {
    projectId: 3,
    title: 'Y22 AI',
    category: 'AI Sales Intelligence Platform',
    description:
      'Designed an AI-powered coaching platform that analyzes sales conversations, scores performance, and helps teams close more deals.',
    tags: 'AI • SaaS • Enterprise',
    image: '/home/project-y22.png',
    background: '#edfcf5',
  },
  {
    projectId: 1,
    title: 'Helpline Club',
    category: 'Voice-first AI Companion',
    description:
      'Created a personalized AI helpline experience where users can call specialized AI personas for emotional support, coaching, and everyday guidance.',
    tags: 'AI • Mobile App',
    image: '/home/project-helpline.png',
    background: '#f8f3ff',
  },
  {
    projectId: 2,
    title: 'Gaia',
    category: 'AI-Powered Cooking Companion',
    description:
      'Helping people discover, plan, and cook personalized meals with AI-powered recipe recommendations and guided cooking experiences.',
    tags: 'AI • Mobile App',
    image: '/home/project-gaia.png',
    background: '#fffbf3',
  },
  {
    projectId: 4,
    title: 'Career Compass AI',
    category: 'AI Career Navigation',
    description:
      'Helping students discover career paths, identify skill gaps, and receive personalized learning roadmaps powered by AI.',
    tags: 'AI • EdTech',
    image: '/home/project-career-compass.png',
    background: '#f1fbff',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Problem Framing',
    body: 'I explore insights, and market context to clearly define the problem. Research findings are translated into ideas that shape direction, inform decisions, and establish a strong foundation for the project.',
    icon: '/home/process-1.svg',
    background: '#fbebea',
  },
  {
    number: '02',
    title: 'Shaping the Idea',
    body: 'Here, I refine initial ideas into clear concepts by aligning strategy and creativity. I develop structural directions that balance innovation with feasibility, while supporting both brand goals and user expectations.',
    icon: '/home/process-2.svg',
    background: '#dbf5f0',
  },
  {
    number: '03',
    title: 'Testing the Experience',
    body: 'In this phase, I bring concepts to life through prototyping and real-world testing. I validate functionality, usability, and clarity by iterating on feedback, refining details, and resolving issues before final delivery.',
    icon: '/home/process-3.svg',
    background: '#ffe3fb',
  },
  {
    number: '04',
    title: 'Polishing the Outcome',
    body: 'In the final stage of design, thorough attention is given to refine the product, ensuring it meets high standards of quality and functionality through testing, tweaking, and iteration to address any remaining issues.',
    icon: '/home/process-4.svg',
    background: '#e3f2ff',
  },
]

export const facts = [
  { value: '3+', label: 'Years Designing Digital Products', color: '#fbebea' },
  { value: '15+', label: 'Products Designed', color: '#e3e3ff' },
  { value: '8+', label: 'AI and SaaS Projects', color: '#e3f2ff' },
  { value: '20+', label: 'User Flow Designed', color: '#dbf5f0' },
  { value: '100+', label: 'High Fidelity Screens', color: '#ffe3fb' },
]

export const skills = [
  { label: 'UI Design', value: 95, color: '#e3f2ff' },
  { label: 'Web Design', value: 97, color: '#e9fac0' },
  { label: 'Framer', value: 85, color: '#ffe3fb' },
  { label: 'Wordpress', value: 80, color: '#e3e3ff' },
  { label: 'Photoshop', value: 90, color: '#dbf5f0' },
  { label: 'Illustration', value: 65, color: '#ffe7a9' },
]

export const capabilities = [
  { label: 'Mobile Design', icon: '/home/cap-1.svg' },
  { label: 'UX & Product Design', icon: '/home/cap-2.svg' },
  { label: 'Identity & Branding', icon: '/home/cap-3.svg' },
  { label: 'Illustration', icon: '/home/cap-4.svg' },
  { label: 'Web Development', icon: '/home/cap-5.svg' },
  { label: 'Shopify Integration', icon: '/home/cap-6.svg' },
  { label: 'Digital Solutions', icon: '/home/cap-7.svg' },
]

export const blogPosts = [
  {
    title: 'Design choices that age well and the ones you will regret later.',
    excerpt: 'Useful takeaways for product and web design work. From layout rhythm to final finishing touches.',
    date: 'Feb 7, 2026',
    category: 'Design',
    image: '/home/blog-1.png',
  },
  {
    title: 'Small design decisions that quietly change the entire experience.',
    excerpt: 'A curated mix of patterns I return to often. Use them to improve clarity, consistency, and flow.',
    date: 'Feb 7, 2026',
    category: 'Illustration',
    image: '/home/blog-2.png',
  },
]

export const contactEmail = 'kanchandecmeber2002@gmail.com'
