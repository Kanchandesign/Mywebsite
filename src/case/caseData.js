// What a visitor sees on a case study page before opening the detail.
// The detail (every section, table and quote) stays in data/projects.js, for Y22 AI and Career Compass.
// Keyed by project id. Images live in public/cases.

/** The three main case studies, in order. Career Compass AI is listed separately, as an experiment. */
export const caseOrder = [2, 3, 1]

export const caseData = {
  // Gaia and Helpline Club have their own pages, GaiaPage.jsx and HelplinePage.jsx. These are their colours.
  2: { accent: '#0b5247', pop: '#b9f5dc', paper: '#f2fbf6' },
  3: {
    accent: '#6a2ce0',
    pop: '#e6d8ff',
    paper: '#f8f3ff',
    lead: { src: '/Y22%20images/dashboard.jpg', w: 1024, h: 676, alt: 'Y22 AI manager dashboard: team simulation score, call volume, reps below threshold and AI prospects' },
    tagline: 'A sales coaching platform where reps rehearse with an AI prospect, see how they did, and know what to work on next.',
    summary: {
      problem: 'Many reps practise on real customers. AI could make rehearsal available to everyone, but more feedback doesn’t tell a rep what to change.',
      role: 'Product Designer, and the only designer. I owned the design from framing the problem to checking the build.',
      decision: 'Give the feedback after the call the same design weight as the call itself.',
      result: 'The idea grew from a conversation tool into a full practice loop, and was handed off, built and reviewed. I don’t have usage data.',
      change: 'I’d test the report with reps. The whole idea depends on that feedback being clear.',
    },
    problem:
      'After every call there could be a transcript, a set of scores and a page of observations. More feedback, and no clearer idea of what to change.',
    decisionsTitle: 'Three decisions that shaped it',
    decisionsIntro: 'Every screen had to help a rep reach the next step: prepare, practise, evaluate, improve, then go again.',
    decisions: [
      {
        title: 'Design a loop, not a chatbot',
        why: 'The conversation is the most eye-catching part of the product, but a rep improves when they understand what went wrong and try again.',
        chose: 'A full learning loop, with preparation before the call and feedback after it.',
        rejected: 'The early idea, which centred on the AI conversation alone.',
        image: { src: '/cases/y22-screens.webp', w: 1500, h: 983, alt: 'Y22 AI screens around the call: AI prospects, call history, transcripts, dashboard and account setup' },
      },
      {
        title: 'Order feedback the way a rep asks for it',
        why: 'Shown together, scores, strengths, weaknesses and a transcript all look equally important. A rep can read everything and still not know what to do.',
        chose: 'Four questions in order: how did I do, what went well, where did I struggle, what should I improve?',
        rejected: 'Handing over the transcript, or showing one large scorecard.',
        cost: 'Reps who want all the detail take one more step to reach it.',
        image: { src: '/cases/y22-report.webp', w: 1500, h: 792, alt: 'Call report with an overall score, ten skill scores, what the rep did well and where to improve' },
      },
      {
        title: 'Let the conversation own the screen',
        why: 'A rep is listening, thinking and speaking at once. Every extra element competes with listening.',
        chose: 'The prospect and the conversation lead. Other controls stay available, but quiet.',
        rejected: 'Keeping every control, tip and number visible during the call.',
        image: { src: '/cases/y22-session-call.webp', w: 1348, h: 644, alt: 'Live practice call with an AI prospect called Alex, with a running transcript beside it' },
      },
    ],
    outcome: {
      title: 'A bigger idea, built and checked',
      body: 'AI states and technical limits were worked through during design, before handoff. Where an interaction was too complex to build, I kept the rep’s goal and simplified the route to it.',
      nextTitle: 'What I’d measure next',
      next: ['How many reps start a second session after reading feedback', 'Whether scores improve on the skill they were told to work on', 'Where people drop out during setup'],
    },
    gallery: [{ src: '/cases/y22-laptop.webp', w: 1500, h: 1177, label: 'A live training session on a laptop' }],
  },
  1: { accent: '#4a3f9c', pop: '#ffd3e6', paper: '#fbf3fb' },
  4: {
    experiment: true,
    accent: '#2430d8',
    pop: '#b5fbe2',
    paper: '#f3f8ff',
    lead: { src: '/Career%20Compass%20images/dashboard.jpg', w: 1024, h: 676, alt: 'Career Compass AI dashboard: readiness score, skill progress, next project and a suggested mock interview' },
    tagline: 'A three-day hackathon concept that turns “what should I learn next?” into one guided path towards a job.',
    summary: {
      problem: 'Career tools often show people a destination and leave them to find the way.',
      role: 'Product Designer. I took it from nothing to a designed concept in three days.',
      decision: 'Join assessment, learning, coaching and job readiness into one loop.',
      result: 'A hackathon concept, not a launched product.',
      change: 'I’d question the readiness score first. People should be able to see what’s behind a number like that.',
    },
    problem: 'Skill gaps stay abstract, courses live somewhere else, and the advice is generic. The effort of joining it all up falls on the person looking for a job.',
    decisionsTitle: 'Two decisions that held it together',
    decisionsIntro: 'What should I learn next, and how will I know I’m ready? The concept had to answer both.',
    decisions: [
      {
        title: 'Connect the steps',
        why: 'Assessment, learning, coaching and job readiness usually live in separate tools. The missing piece was the connection between them.',
        chose: 'One loop: skill gap, learning path, AI coaching, career readiness.',
        rejected: 'Designing one part in depth.',
        cost: 'Less depth in each step.',
      },
      {
        title: 'Always show a next step',
        why: 'A list of missing skills can be discouraging, and hard to act on.',
        chose: 'A path with a readiness score, skill progress, the next milestone and a recommended action.',
        rejected: 'A library to search.',
      },
    ],
    video: {
      src: 'https://www.loom.com/embed/f188cb12dca7426893b21896fc70ddb1?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true&autoplay=1',
      title: 'Career Compass AI product walkthrough',
      poster: '/career-compass-ai.jpg',
    },
    outcome: {
      title: 'A connected concept in three days',
      body: 'One problem, one journey and one designed experience. The next step would be testing its riskiest assumptions.',
      nextTitle: 'What I’d test first',
      next: ['Do people trust a readiness score?', 'Is the suggested next step specific enough to act on?', 'Does a guided path feel helpful or restrictive?'],
    },
  },
}
