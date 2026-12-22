import gaiaCardImage from '../components/gaia.png'
import gaiaCaseImage from '../components/Gaia case.png'

/**
 * Portfolio projects + structured case studies (layout inspired by long-form case study pages).
 * `image` = ProjectCard background. `detailImages` = fallback gallery if no caseStudy.
 */
export const projects = [
  {
    id: 3,
    title: 'Y22 AI',
    subtitle: 'AI Sales Platform',
    image: '/Free MacBook Pro mockup on stone pedestal (Mockuuups Studio).png',
    detailLayout: 'grid',
    detailImages: ['/y22.png'],
    backgroundColor: '#1a1420',
    color: 'dark',
    dots: 1,
    card: {
      client: 'Y22 AI',
      category: 'AI Sales Platform',
      headline: 'Turning sales practice into\nactionable coaching',
      body: 'A sales coaching platform where reps rehearse with an AI prospect, see how they did, and know what to work on next.',
      metrics: [
        { value: 'AI', label: 'Coaching' },
        { value: 'Persona', label: 'Simulation' },
        { value: 'E2E', label: 'Design' },
      ],
      panelColor: '#1a1420',
      visual: 'cover',
    },
    caseStudy: {
      kicker: 'Y22 AI',
      headline: 'Turning sales practice into\nactionable coaching',
      number: '02',
      intro:
        'A sales coaching platform where reps rehearse with an AI prospect, see how they did, and know what to work on next.',
      meta: [
        { label: 'Role', value: 'Product Designer, the only designer' },
        { label: 'Platform', value: 'Web' },
        { label: 'Team', value: '1 Designer · Developers · Stakeholders' },
        { label: 'Status', value: 'Designed through implementation' },
      ],
      contents: [
        { id: 'context', label: '01 / A place to get it wrong first' },
        { id: 'challenge', label: '02 / The challenge: practice without a next step' },
        { id: 'users', label: '03 / Understanding reps under pressure' },
        { id: 'direction', label: '04 / Direction: from conversation tool to learning loop' },
        { id: 'decisions', label: '05 / Two more decisions: setup and silence' },
        { id: 'solution', label: '06 / The final experience' },
        { id: 'reflection', label: '07 / Looking back, and what comes next' },
      ],
      sections: [
        {
          id: 'context',
          title: 'A place to get it wrong first',
          paragraphs: [
            'Y22 AI is a web platform where sales reps rehearse client conversations with an AI prospect, then see how they did and what to work on. Managers can follow team scores, call volume and the reps who have fallen below the threshold.',
            '**I was the designer on the project** and owned the design process end to end: framing the problem, structuring the journey, designing the interface and checking the build. I worked closely with stakeholders and developers, within a service project’s limits on scope and time.',
          ],
        },
        {
          id: 'challenge',
          title: 'The challenge: practice without a next step',
          lead: 'Many reps learn on real customers, where a mistake can cost the business.',
          paragraphs: [
            'Knowing the product isn’t enough. Reps can still struggle to handle an objection, ask a good question or close. Role-play with a colleague helps, but it’s hard to scale and varies from team to team.',
            'AI could make rehearsal available to every rep. It could also create a new problem: a transcript, a set of scores and a page of observations after every call. **More feedback, and no clearer idea of what to change.**',
          ],
          quote: 'How might we make practice realistic enough to be useful, and feedback clear enough to act on?',
          quoteCaption: 'The core problem',
        },
        {
          id: 'users',
          title: 'Understanding reps under pressure',
          paragraphs: [
            'I worked from business requirements, stakeholder reviews and engineering reviews. The view of reps below is my reasoning from the brief and the task.',
            'It helped to look at what a rep has to deal with at each point.',
          ],
          table: {
            headers: ['Moment', 'What makes it hard', 'Design opportunity'],
            rows: [
              ['Before the call', 'Setup can feel like admin before any practice begins', 'Ask only for what the session needs'],
              ['During the call', 'Listening, thinking and speaking all at once', 'Keep the interface out of the way'],
              ['While the AI works', 'Silence can look like failure', 'Say what is happening'],
              ['After the call', 'Many observations, all given equal weight', 'Lead towards one thing to improve'],
            ],
          },
          paragraphsAfter: ['The last row mattered most. A realistic call that ends in an unreadable report teaches very little.'],
        },
        {
          id: 'direction',
          title: 'Direction: from conversation tool to learning loop',
          lead: 'The early idea centred on the AI conversation. I moved the focus to what happens around it.',
          paragraphs: [
            'The conversation is the most eye-catching part of the product, but improvement happens when a rep understands what went wrong and tries again. So I gave feedback the same design weight as the call.',
          ],
          process: ['Prepare', 'Practise', 'Evaluate', 'Improve', 'Go again'],
          processNote: 'Every screen had to help a rep reach the next step.',
          subheading: 'Principles and limits',
          paragraphsAfter: [
            '**Understandable, not magical.** Reps need to know what the AI is doing and what the result means. They don’t need to know how it works.',
            '**Action over information.** A score should lead to an insight, and an insight to something to do.',
            '**Protect the outcome, not the pixels.** Some early interactions were too complex to build. When one had to change, the rep’s goal stayed the same.',
          ],
        },
        {
          id: 'decisions',
          title: 'Two more decisions: setup and silence',
          decisions: [
            {
              title: 'Keep setup to three questions',
              problem: 'Different prospects make practice relevant, but creating one can become a chore.',
              learned: 'Reps don’t need to understand the AI to prepare for a call.',
              options: 'One generic conversation for everyone, or prospects built around different situations and objections.',
              chose: 'Varied prospects, with setup limited to three answers: who am I talking to, what am I practising, what do I do next?',
              why: 'It keeps the realism and removes the configuration work.',
              value: 'Make starting easy enough to do often.',
            },
            {
              title: 'Design the silence',
              problem: 'AI needs time to respond and analyse, and sometimes it fails.',
              learned: 'In a live conversation, an unexplained pause feels like a broken product.',
              options: 'Treat loading and errors as details for later, or design them as part of the core experience.',
              chose: 'Distinct states for preparing, processing, responding, analysing, completed and interrupted.',
              why: 'Waiting is part of every session, so it deserves the same care as the conversation.',
              value: 'Protect trust when the technology is slow. Designing states early also brought engineering limits to light sooner.',
            },
          ],
        },
        {
          id: 'solution',
          title: 'The final experience',
          lead: 'A rep picks a prospect, has the conversation and leaves with something specific to work on.',
          paragraphs: [
            'The report opens with one overall score and a breakdown across ten skills, from discovery and listening to objection handling. Strengths and areas to improve come next, with deeper analysis available below.',
            'Managers get a separate view: average team score, call volume, and which reps need attention.',
            'Live conversation and dense data are very different kinds of screen. I built both from the same components, so the product feels like one tool whether someone is talking or reading.',
          ],
        },
        {
          id: 'reflection',
          title: 'Looking back, and what comes next',
          cards: [
            { title: 'What worked', body: 'Reframing early. Once the product was a loop, it was much easier to judge what each screen was for.' },
            { title: 'What I learned', body: 'Designing an AI product is mostly designing the relationship between a person and the AI.' },
            { title: 'What comes next', body: 'Trust in the score. If a rep disagrees with it, can they see why it was given?' },
          ],
          quote: 'A good AI product turns intelligence into something people can understand, trust and act on.',
        },
      ],
    },
  },
  {
    id: 4,
    title: 'Career Compass AI',
    subtitle: 'Hackathon Project',
    image: '/career-compass-ai.jpg',
    detailLayout: 'grid',
    detailImages: [],
    backgroundColor: '#1c2b3a',
    color: 'dark',
    dots: 1,
    card: {
      client: 'Career Compass AI',
      category: 'Hackathon Project',
      headline: 'Designing an AI-powered\ncareer navigation system',
      body: 'A hackathon concept that connects skill gaps, learning, coaching and job readiness, so the next step is clear.',
      metrics: [
        { value: '3 days', label: 'Challenge' },
        { value: '0→1', label: 'Concept' },
      ],
      panelColor: '#2a1f8a',
      visual: 'laptop',
      cta: 'View project',
    },
    caseStudy: {
      kicker: 'Career Compass AI',
      link: { label: 'View project on Contra', url: 'https://on.contra.com/9FPq97' },
      headline: 'Turning career advice\ninto a next step',
      number: '04',
      intro: 'A three-day hackathon concept that connects skill gaps, learning, coaching and job readiness in one guided journey.',
      meta: [
        { label: 'Role', value: 'Product Designer' },
        { label: 'Type', value: 'Hackathon concept' },
        { label: 'Timeline', value: '3 days' },
        { label: 'Scope', value: '0→1 product concept' },
      ],
      contents: [
        { id: 'context', label: '01 / Three days, one question' },
        { id: 'challenge', label: '02 / The challenge: a destination with no directions' },
        { id: 'outcome', label: '03 / What it is, and what I’d test' },
      ],
      sections: [
        {
          id: 'context',
          title: 'Three days, one question',
          paragraphs: [
            'Career Compass AI is a hackathon concept for people working out how to get from where they are to the job they want. I worked as the product designer and took it from nothing to a designed concept in three days.',
          ],
        },
        {
          id: 'challenge',
          title: 'The challenge: a destination with no directions',
          lead: 'Career tools often show people where to go and leave them to find the way.',
          cards: [
            { title: 'Gaps stay abstract', body: 'People can see what’s missing, but not what to do about it.' },
            { title: 'Learning is disconnected', body: 'Courses, advice and job goals live in different places.' },
            { title: 'Coaching is generic', body: 'Feedback is rarely tied to a role, a gap or a milestone.' },
          ],
          quote: 'What should I learn next, and how will I know I’m ready?',
          quoteCaption: 'The question the concept had to answer',
          closing: 'With three days, I designed from this framing rather than from user research.',
        },
        {
          id: 'outcome',
          title: 'What it is, and what I’d test',
          lead: 'It’s a concept, not a launched product: a clear point of view on the problem, carried through to a designed experience.',
          cards: [
            { title: 'What I’d question first', body: 'The readiness score. A number can motivate someone or mislead them, so people should be able to see what’s behind it.' },
            { title: 'What I’d test first', body: 'Whether the suggested next step is specific enough that someone would do it today.' },
          ],
        },
      ],
    },
  },
  {
    id: 5,
    title: 'Chef Ami',
    subtitle: 'Product',
    hidden: true,
    image: '/Pixel 7a.png',
    comingSoon: true,
    detailLayout: 'grid',
    detailImages: [],
    backgroundColor: '#f5a557',
    color: 'light',
    dots: 1,
    comingSoonSubtitle: 'Case study coming soon.',
  },
]
