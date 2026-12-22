// What a visitor sees on a case study page before opening the detail.
// The detail (every section, table and quote) stays in data/projects.js.
// Keyed by project id. Images live in public/cases.

/** The three main case studies, in order. Career Compass AI is listed separately, as an experiment. */
export const caseOrder = [2, 3, 1]

export const caseData = {
  2: {
    accent: '#0b5247',
    pop: '#b9f5dc',
    paper: '#f2fbf6',
    lead: { src: '/cases/gaia-lead.webp', w: 1800, h: 1275, alt: 'Gaia dashboard: campaign totals, applications against clicks, delayed campaigns and the Talk With Gaia assistant' },
    headline: 'Making a complex hiring platform feel like one clear path',
    tagline:
      'Gaia is a self-serve platform where recruiters create, launch and manage hiring campaigns with help from AI. It’s the project I’m most proud of, because it taught me to design a whole system instead of a set of screens.',
    summary: {
      problem: 'Running a hiring campaign meant handling targeting, budgets, approvals, permissions and AI credits all at once.',
      role: 'Product Designer, one of two core designers from the early stages through final design.',
      decision: 'Replace controls shown all at once with a staged path.',
      result: 'Design completed. I don’t have verified launch or performance data.',
      change: 'I’d test the staged path with recruiters before designing at full scale.',
    },
    problem: 'Posting a job sounds simple. It wasn’t.',
    problemBody: {
      paragraphs: [
        'A recruiter’s goal is easy to state: advertise a role and reach the right candidates. Behind it sat a chain of decisions about the ad, audience, budget, schedule and approval.',
        'Customers relied heavily on support to create and manage campaigns. The business wanted them to do it themselves, and saw AI features and credits as a reason to upgrade their plans.',
        'That gave us two needs to balance:',
      ],
      list: [
        'Recruiters needed to launch with confidence, without learning how an advertising system works.',
        'The business needed a product flexible enough for agencies, organisations and individual recruiters.',
      ],
      paragraphsAfter: ['The system’s complexity was leaking into the user’s head. My job was to help stop that without taking control away.'],
    },
    beforeDecisions: [
      {
        tag: 'Version one',
        title: 'Our first direction gave people too much control',
        body: {
          paragraphs: [
            'We started by putting more controls up front. The logic was reasonable: Gaia served many customer types, so more options should mean more flexibility.',
            'As we mapped the experience, the problem became clear. People had to understand several concepts before they could start the task they came to do.',
            'So we changed the question from “What can the system do?” to **“What does the user need to decide right now?”**',
          ],
        },
      },
    ],
    decisionsTitle: 'Three decisions that shaped Gaia',
    decisions: [
      {
        title: 'Turn the form into a path',
        why: 'We grouped related decisions and moved advanced options later.',
        steps: ['Set the campaign goal', 'Create the ad', 'Choose targeting and budget', 'Review', 'Schedule or launch', 'Manage the live campaign'],
        rejected: 'Keeping every control visible.',
        cost: 'A staged path is easier to follow, but gives experienced users less access to everything at once. We accepted that to make the main task clearer.',
        image: { src: '/cases/gaia-adset.webp', w: 1600, h: 667, alt: 'Edit Ad Set screen with job type, budget and dates, and a tracker showing the campaign at the creation stage' },
      },
      {
        title: 'Let AI suggest and people decide',
        why: 'AI helped with targeting, budgets and ad content. These choices affect real spending, so a suggestion could not look like a final answer.',
        chose: 'Recommendations that carry enough context to judge them. The final decision stays with the recruiter.',
        rejected: 'Presenting AI output as the answer.',
        image: { src: '/cases/gaia-start.webp', w: 1600, h: 778, alt: 'Campaign Details screen with two ways to start, Create Campaign Manually and Create Campaign With AI, above the five campaign stages' },
      },
      {
        title: 'Show credits when they matter',
        why: 'AI features used credits, which added another thing to understand.',
        chose: 'Credit information appears at the point where it affects a choice.',
        rejected: 'Showing every usage detail up front, which would have made Gaia feel like a billing dashboard.',
        image: { src: '/cases/gaia-credits.webp', w: 1600, h: 546, alt: 'Part of the plan comparison, with the AI credits included in each plan and whether more can be bought' },
      },
    ],
    stages: {
      title: 'Two sequences, two questions',
      body: 'The tracker on the screens and the path I describe above answer different questions. The tracker says where the campaign is and who has it. The path is what one recruiter works through while the campaign is in their hands.',
      rows: [
        ['Assigned', 'The campaign reaches the person who will build it'],
        ['Creation', 'Goal, ad, targeting and budget, then a review'],
        ['Approval', 'Someone with permission checks it'],
        ['Revisions', 'Requested changes go back to the recruiter'],
        ['Live', 'The campaign is running, and the recruiter manages it'],
      ],
    },
    afterDecisions: [
      {
        tag: 'The system',
        title: 'Designing the system behind the screens',
        wide: true,
        body: {
          paragraphs: ['With 100+ screens, a good individual page wasn’t enough. Each decision had to hold up when the role, campaign state or available data changed.'],
          table: {
            headers: ['What could change', 'What we had to work out', 'Our approach'],
            rows: [
              ['Role', 'What can a Pod Member, Managed Employee, Manager or Admin do?', 'One product with shared patterns, where available actions follow permissions'],
              ['Campaign state', 'Is it scheduled, active or ended, and what can still be edited?', 'Show the state and the available action together'],
              ['AI', 'What if a suggestion is wrong, or AI is unavailable?', 'Keep people in charge of the decision'],
              ['Scale', 'Will this pattern still make sense three screens later?', 'Reusable components instead of one-off solutions'],
            ],
          },
          paragraphsAfter: [
            'I contributed to a shared Figma foundation of form fields, buttons, cards, tables, filters and status patterns. It wasn’t a formal enterprise design system built from scratch. It was a practical set of components that helped a large product stay consistent.',
          ],
        },
        image: { src: '/cases/gaia-system.webp', w: 1500, h: 869, alt: 'Gaia component sheets: inputs, calendars, text areas, buttons, filters, cards and channel tabs with their states' },
      },
      {
        tag: 'The team',
        title: 'Working with product and engineering',
        body: {
          paragraphs: [
            'Much of Gaia’s difficulty lived in its business rules. I worked with product to understand requirements, and with engineering to check what was feasible.',
            'I stayed involved after handoff, answering questions, reviewing the build and adjusting designs when constraints appeared. The aim was for the intent to survive, even when a detail had to change.',
          ],
        },
      },
    ],
    gallery: [
      { src: '/cases/gaia-review.webp', w: 1600, h: 1360, label: 'Checking every ad set before review' },
      { src: '/cases/gaia-approval.webp', w: 1600, h: 1167, label: 'The employer approves, or asks for changes' },
      { src: '/cases/gaia-active.webp', w: 1500, h: 900, label: 'Managing an active campaign' },
      { src: '/cases/gaia-dashboard.webp', w: 1500, h: 1798, label: 'The full dashboard' },
      { src: '/Gaia%20images/screens-collage.jpg', w: 1024, h: 682, label: 'Screens across the product' },
      { src: '/cases/gaia-wireframes.webp', w: 1500, h: 576, label: 'Wireframes' },
      { src: '/cases/gaia-hand.webp', w: 1500, h: 1250, label: 'The dashboard on a laptop' },
    ],
    ending: [
      {
        tag: 'Evidence',
        title: 'What guided us, and what I can’t claim',
        body: {
          paragraphs: [
            'We had no formal user interviews or product analytics. Our decisions drew on product requirements, stakeholder knowledge, existing workflows, engineering feedback and a review of LinkedIn Ads, Indeed and Hootsuite.',
            'The result was a connected design covering campaign creation, approval, launch and management across four roles. I can’t say how it changed completion rates or support requests, because I don’t have that data.',
          ],
        },
      },
      {
        tag: 'Next time',
        title: 'What I’d do differently',
        body: {
          paragraphs: ['I would test the staged path with recruiters before designing at full scale. I’d want to know:'],
          list: ['Can a first-time user launch a campaign without help?', 'Does the path slow down experienced users?', 'Do people understand why AI made a suggestion, and when credits will be used?'],
          paragraphsAfter: ['I’d also agree on success measures with product at the start, beginning with campaign completion and support requests.'],
        },
      },
      {
        tag: 'Looking back',
        title: 'What Gaia taught me',
        body: {
          paragraphs: [
            'I couldn’t remove the permissions, approvals or campaign rules. I could decide what people needed to know, when they needed it and how much control to give them.',
            'I now start with flows, states and edge cases before I think about how a screen looks. Seeing those pieces come together as one coherent product is why Gaia is the work I’m most proud of.',
          ],
        },
      },
    ],
  },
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
  1: {
    accent: '#4a3f9c',
    pop: '#ffd3e6',
    paper: '#fbf3fb',
    lead: { src: '/cases/helpline-overview.webp', w: 1020, h: 925, alt: 'Helpline Club on two phones: a live call with a persona, and the home screen with coins, streak and personas' },
    tagline: 'A voice-first iOS companion. Pick a persona, call it, and talk the way you would to a person.',
    summary: {
      problem: 'The app needed coins, streaks and badges to work as a business, without them getting louder than the conversation.',
      role: 'Product Designer, and the only designer. I worked with two developers, from information architecture to design QA.',
      decision: 'Separate coins from streaks, and explain each one only when someone taps it.',
      result: 'In development. Stakeholders approved the major decisions, the client accepted the design, and engineering checked the logic.',
      change: 'I’d change the home screen. The upgrade card uses the strongest button on a page that should belong to the call.',
    },
    problem:
      'People come to talk. But the app also asks them to work out what a coin does, whether a streak is the same thing, and which of 20+ voices is for them.',
    decisionsTitle: 'Three decisions that shaped it',
    decisionsIntro: 'I prioritised one thing: getting from opening the app to talking, without having to learn the system first.',
    decisions: [
      {
        title: 'Give colour one job',
        why: 'A colour for every persona became noise. People need to recognise the kind of conversation they want, not memorise every persona.',
        chose: 'Four category colours, with icons and labels to tell personas apart.',
        rejected: 'A unique colour for each of 20+ personas.',
        cost: 'Each persona loses a little individual character.',
        image: { src: '/cases/helpline-colors.webp', w: 1500, h: 952, alt: 'Design board explaining the move from one colour per persona to four categories, beside the home screen' },
      },
      {
        title: 'Make coins and streaks impossible to mix up',
        why: 'Coins pay for calls. Streaks reward daily use and can earn coins. Each was simple; the connection between them was what caused confusion.',
        chose: 'Two separate items on the home screen. Tapping one explains what it is, how to earn it and what it affects.',
        rejected: 'Explaining the whole model up front, or leaving people to work it out.',
        cost: 'A gentler push to return. Stronger gamification might have driven more visits, but it risked turning a supportive conversation into a game.',
        image: { src: '/cases/helpline-coins.webp', w: 1580, h: 1093, alt: 'Home screen with separate coin and streak counters, the streak screen with its rewards, and the wallet explaining what coins are for' },
      },
      {
        title: 'Reserve black for the main action',
        why: 'With category colours, coins and badges on screen, the main button was getting lost. I had been looking for the right colour, but the problem was hierarchy.',
        chose: 'Black belongs to the most important action. Category colours only describe content.',
        rejected: 'Searching for a cleverer button colour.',
        image: { src: '/cases/helpline-actions.webp', w: 1080, h: 1093, alt: 'Helpline list with one black call button on each card, and Scheduled Calls with a single black Schedule New Call button' },
      },
    ],
    safety: {
      title: 'Safety and responsibility',
      body: 'People may call this app when they’re upset or alone. That makes these four questions part of the design.',
      listTitle: 'What I’d do differently now',
      items: [
        { title: 'Crisis escalation', body: 'I’d design what happens when someone sounds at risk, with a clear route to a real person, and agree it with the psychologist before launch.' },
        { title: 'Age limits', body: 'I’d settle who the app is for, and how it checks, before designing the first call.' },
        { title: 'Dependency', body: 'I’d question every streak and reward: does it help this person, or only bring them back?' },
        { title: 'When coins run out', body: 'I’d warn people early and let a difficult conversation close gently, so it never cuts off mid-sentence.' },
      ],
    },
    system: {
      title: 'Colour, type and icon',
      image: { src: '/cases/helpline-brand.webp', w: 1500, h: 1609, alt: 'Helpline Club brand board: app icon, purple scale, Inter typeface, black button and category colours' },
    },
    outcome: {
      title: 'Approved, handed off, in development',
      body: 'The full experience is with developers, along with a reusable system behind it. Voice, scheduling, coin and streak logic were checked with engineering before I treated the designs as final.',
      nextTitle: 'What I’d want to learn next',
      next: ['Can first-time users explain what a coin is for?', 'Do scheduled calls bring people back more than streaks?', 'Do people find a suitable persona faster by category?'],
    },
    gallery: [
      { src: '/cases/helpline-calls.webp', w: 1580, h: 1093, label: 'Three personas, one call screen' },
      { src: '/cases/helpline-home.webp', w: 1500, h: 1171, label: 'Home screen, annotated' },
      { src: '/cases/helpline-wireframes.webp', w: 1500, h: 1641, label: 'Wireframes' },
      { src: '/cases/helpline-hands.webp', w: 1500, h: 1125, label: 'In the hand' },
      { src: '/cases/helpline-hero.webp', w: 1500, h: 703, label: 'Home screen' },
    ],
  },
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
