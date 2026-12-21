// The short version of each case study: what a visitor sees before the full reasoning.
// The long version (every section, table and quote) stays in data/projects.js.
// Keyed by project id. Gallery images live in public/cases.

export const caseOrder = [3, 1, 2, 4]

export const caseData = {
  3: {
    accent: '#6a2ce0',
    pop: '#e6d8ff',
    paper: '#f8f3ff',
    hero: { src: '/cases/y22-laptop.webp', w: 1500, h: 1177, alt: 'Y22 AI live training session on a laptop', focus: '50% 25%' },
    summary: 'A sales coaching platform where reps practise with an AI client, see how they did, and know what to work on next.',
    problem:
      'Sales calls are high pressure, and most reps get their practice on real customers. The question was how to make rehearsal feel realistic enough to be useful, and the feedback clear enough to act on.',
    solutionTitle: 'I designed a loop, not a chatbot',
    solution:
      'The first idea was an AI conversation tool. I moved it towards a full learning loop: prepare, practise, evaluate, improve, then go again.',
    moves: [
      { title: 'Prepare in seconds', body: 'Setup answers three things: who am I talking to, what am I practising, what do I do next.' },
      { title: 'Keep the call in focus', body: 'The live conversation leads. Everything else on the screen stays quiet until it is needed.' },
      { title: 'Design the waiting', body: 'Preparing, responding, analysing, interrupted. Every AI state tells the rep what is happening.' },
      { title: 'Feedback in four questions', body: 'How did I do, what went well, where did I struggle, what should I improve.' },
      { title: 'Summary first, depth later', body: 'Scores come first. Evidence and detail open up when the rep wants them.' },
      { title: 'Protect the outcome', body: 'When something was too complex to build, I kept the user’s goal and simplified the interaction.' },
    ],
    madeOf: { title: 'One visual language for talk and data', sectionId: 'system' },
    gallery: [
      { src: '/cases/y22-session.webp', w: 1500, h: 867, label: 'Live practice call with an AI prospect' },
      { src: '/cases/y22-report.webp', w: 1500, h: 792, label: 'Performance report after a call' },
      { src: '/Y22%20images/dashboard.jpg', w: 1024, h: 676, label: 'Manager dashboard' },
      { src: '/cases/y22-screens.webp', w: 1500, h: 983, label: 'Screens across the product' },
    ],
  },
  1: {
    accent: '#4a3f9c',
    pop: '#ffd3e6',
    paper: '#fbf3fb',
    hero: { src: '/cases/helpline-hero.webp', w: 1500, h: 703, alt: 'Helpline Club home screen on a phone' },
    summary: 'A voice-first iOS companion. Pick a persona, call it, and talk the way you would to a person.',
    problem:
      'The app had to feel like someone was there for you, while coins, streaks and badges kept it running as a business. None of those mechanics could be louder than the conversation.',
    solutionTitle: 'I made the mechanics quiet and the call obvious',
    solution:
      'I was the only designer on the project, from information architecture through to handoff and design QA, working with two developers.',
    moves: [
      { title: 'Four families, not twenty colours', body: 'More than 20 personas share four category colours. Icons tell them apart.' },
      { title: 'One screen, one main action', body: 'Each screen has a single primary button, however much else is going on.' },
      { title: 'Coins and streaks, kept apart', body: 'Coins pay for calls. Streaks reward coming back. Tap either one to see how it works.' },
      { title: 'Let the persona call you', body: 'Schedule a call and it rings you, so it feels like someone is thinking of you.' },
      { title: 'Streaks in the back seat', body: 'One minute a day keeps a streak alive. The conversation stays the point.' },
      { title: 'Never colour alone', body: 'Icons and labels back up every category colour, so nobody is left guessing.' },
    ],
    madeOf: { title: 'A system built for many voices', sectionId: 'system' },
    gallery: [
      { src: '/cases/helpline-home.webp', w: 1500, h: 1171, label: 'Home screen, annotated' },
      { src: '/cases/helpline-list.webp', w: 1500, h: 1171, label: 'Helpline list with one-tap calling' },
      { src: '/cases/helpline-colors.webp', w: 1500, h: 952, label: 'From 20+ colours to four categories' },
      { src: '/cases/helpline-core.webp', w: 1500, h: 952, label: 'Invites, streaks, voice store and profile' },
      { src: '/cases/helpline-wireframes.webp', w: 1500, h: 1641, label: 'Wireframes' },
      { src: '/cases/helpline-brand.webp', w: 1500, h: 1609, label: 'Colour, type and icon' },
      { src: '/cases/helpline-hands.webp', w: 1500, h: 1125, label: 'In the hand' },
    ],
  },
  2: {
    accent: '#0b5247',
    pop: '#b9f5dc',
    paper: '#f2fbf6',
    hero: { src: '/cases/gaia-hand.webp', w: 1500, h: 1250, alt: 'Gaia hiring dashboard on a laptop held up by a hand', focus: '50% 38%' },
    summary: 'A self-serve platform where recruiters create, launch and manage hiring campaigns with help from AI.',
    problem:
      'Posting a job sounds simple. Behind it sat targeting, budget, approvals, permissions, AI credits and scheduling, and all of that complexity was leaking into the recruiter’s head.',
    solutionTitle: 'I asked what people need to decide right now',
    solution:
      'We first put every control up front, and it was heavy. We regrouped the decisions into stages and brought advanced options in later. I worked on 100+ screens in a team of four designers.',
    moves: [
      { title: 'A form became a path', body: 'Goal, ad, targeting and budget, review, launch, manage. One decision at a time.' },
      { title: 'Hide complexity, not control', body: 'Dependencies stay out of the way until they affect a choice.' },
      { title: 'AI suggests, people decide', body: 'Recommendations come with context, and the recruiter always has the final say.' },
      { title: 'Four roles, one product', body: 'Pod members, employees, managers and admins see different powers in the same patterns.' },
      { title: 'Credits when they matter', body: 'AI credit costs appear at the moment you spend them, not as a billing page.' },
      { title: 'Campaigns have a life', body: 'Scheduled, active, ended. Every state shows what is happening and what you can do.' },
    ],
    madeOf: { title: 'Patterns that held up across 100+ screens', sectionId: 'scale' },
    gallery: [
      { src: '/cases/gaia-create.webp', w: 1500, h: 917, label: 'Creating a campaign' },
      { src: '/cases/gaia-edit.webp', w: 1500, h: 883, label: 'Editing an ad set' },
      { src: '/cases/gaia-active.webp', w: 1500, h: 900, label: 'Managing an active campaign' },
      { src: '/cases/gaia-dashboard.webp', w: 1500, h: 1798, label: 'The full dashboard' },
      { src: '/Gaia%20images/screens-collage.jpg', w: 1024, h: 682, label: 'Screens across the product' },
      { src: '/cases/gaia-wireframes.webp', w: 1500, h: 576, label: 'Wireframes' },
      { src: '/cases/gaia-system.webp', w: 1500, h: 869, label: 'Reusable components' },
    ],
  },
  4: {
    accent: '#2430d8',
    pop: '#b5fbe2',
    paper: '#f3f8ff',
    hero: { src: '/career-compass-ai.jpg', w: 1024, h: 896, alt: 'Career Compass AI dashboard on a laptop', focus: '50% 56%' },
    summary: 'A three-day hackathon concept that turns “what should I learn next?” into one guided path to a job.',
    problem:
      'Career tools tend to show people a destination without helping them get there. Skill gaps stay abstract, courses live somewhere else, and the advice is generic.',
    solutionTitle: 'I joined four tools into one journey',
    solution:
      'Assessment, learning, coaching and job readiness are usually separate products. I designed them as one loop, so the next step is always clear.',
    moves: [
      { title: 'Find the gap', body: 'Compare your skills with the role you want, and see what is missing.' },
      { title: 'Learn what matters', body: 'A learning path built around those gaps, not a library to search through.' },
      { title: 'Get coached', body: 'AI feedback tied to your role, your gaps and your next milestone.' },
      { title: 'Know when you’re ready', body: 'Milestones that turn progress into a clear sense of career readiness.' },
    ],
    video: { sectionId: 'overview' },
    gallery: [{ src: '/Career%20Compass%20images/dashboard.jpg', w: 1024, h: 676, label: 'Dashboard with readiness score and skill progress' }],
  },
}
