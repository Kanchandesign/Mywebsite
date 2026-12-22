import { useState } from 'react'
import LongCase, { Section, Table, Zoom } from './LongCase'
import './GaiaPage.css'

const SECTIONS = [
  ['g-problem', 'The problem'],
  ['g-role', 'What I did'],
  ['g-learn', 'What we studied'],
  ['g-roles', 'Four roles'],
  ['g-handoff', 'The handoff'],
  ['g-time', 'Deadlines'],
  ['g-track', 'One tracker'],
  ['g-dash', 'The dashboard'],
  ['g-create', 'Two layouts'],
  ['g-ai', 'Working with AI'],
  ['g-final', 'Final design'],
  ['g-system', 'Shared patterns'],
  ['g-limits', 'What I can’t claim'],
  ['g-next', 'Next time'],
  ['g-end', 'What I learned'],
]

/** The same five-stage tracker, as each role reads it. */
const ROLES = {
  employer: {
    label: 'Employer',
    src: '/cases/gaia/gaia-employer.webp',
    height: 1014,
    alt: 'Employer view of a campaign awaiting approval',
    need: 'What the employer needs: is anything waiting on me? The main actions are Approve and Need revision.',
    // Stage, what this role reads, how far along it is, agreed days against actual days
    stages: [
      ['Campaign request', 'You fill in the details.', 'done'],
      ['Pod assigned', 'A manager reviews it and assigns a pod member.', 'done'],
      ['Approval', 'The pod member sends it to you.', 'now'],
      ['Revisions', 'You share feedback and the pod works on it.', ''],
      ['Live', 'You approve it and it goes live.', ''],
    ],
  },
  pod: {
    label: 'Pod member',
    src: '/cases/gaia/gaia-pod.webp',
    height: 940,
    alt: 'Pod member view of a campaign that needs revision',
    need: 'What the pod member needs: what am I working on, and am I on time?',
    // Stage, what this role reads, how far along it is, agreed days against actual days
    stages: [
      ['Campaign assigned', 'Your manager has assigned you.', 'done'],
      ['Campaign created', 'You have started work.', 'done', 'Agreed 2 days, took 2'],
      ['Approval', 'Sent to the organisation.', 'now'],
      ['Revisions', 'Changes have been requested.', 'now', 'Agreed 2 days, at day 1'],
      ['Live', 'Goes live after approval.', ''],
    ],
  },
  manager: {
    label: 'Manager',
    src: '/cases/gaia/gaia-manager.webp',
    height: 960,
    alt: 'Manager view of the campaign with late stages in red',
    need: 'What the manager needs: where is work stuck, and who has it? Late stages turn red, and the assigned pod member can be changed.',
    late: true,
    // Stage, what this role reads, how far along it is, agreed days against actual days
    stages: [
      ['Campaign assigned', 'You assigned it to a pod member.', 'done'],
      ['Campaign created', 'The pod has started work.', 'done', 'Agreed 2 days, took 3'],
      ['Approval', 'Sent to the organisation.', 'now'],
      ['Revisions', 'Changes have been requested.', 'now', 'Agreed 3 days, at day 4'],
      ['Live', 'Goes live after approval.', ''],
    ],
  },
}

const LEAD = { src: '/cases/gaia/g-manager-dash.webp', w: 1440, h: 1024, alt: 'Gaia manager dashboard with campaign totals, requests, messages and delayed campaigns' }

/** The Gaia case study, with a tracker the visitor can read as each role. */
function GaiaPage() {
  const [role, setRole] = useState('employer')
  const view = ROLES[role]
  return (
    <LongCase
      id={2}
      sections={SECTIONS}
      headline="Four roles, one campaign, and a clear answer to “whose turn is it?”"
      lead="Gaia is a hiring campaign platform with help from AI. It’s the project I’m most proud of, because it taught me to design a system instead of a set of screens."
      brief={[
        ['Role', 'UX/UI designer, one of two core designers from early stages to final design'],
        ['Team', 'Four designers, with product, engineering and AI/ML'],
        ['Platform', 'Web app, for four user roles'],
        ['Status', 'Design complete. I can’t confirm which screens shipped'],
      ]}
      picture={LEAD}
      next="Turning sales practice into a loop, not a chatbot"
    >
      <Section id="g-problem">
        <h2>Posting a job sounds simple. It wasn’t.</h2>
        <p>Gaia began as a working product called Socially Recruited. We redesigned and expanded it, adding most of the features shown here.</p>
        <p>A recruiter wants to advertise a role and reach the right people. Behind that sat targeting, budgets, approvals, permissions, AI credits and scheduling.</p>
        <p>Customers relied heavily on support to create and manage campaigns. The business wanted that to change, and wanted one product flexible enough for agencies, organisations and individual recruiters.</p>
        <p>So we had two needs pulling against each other. Recruiters needed to launch with confidence, without learning how an advertising system works. The business needed that system’s full range.</p>
        <div className="ask">
          <p>How do we stop the system’s complexity from leaking into the user’s head, without taking control away?</p>
        </div>
      </Section>
      <Section id="g-role">
        <h2>I was one of two core designers, from early stages to final design</h2>
        <p>Four designers worked on Gaia. Another designer and I carried it from the early stages through to the final screens, so the decisions on this page are ones we made together.</p>
        <p>I worked with product to understand the business rules and with engineering to check what was possible. I stayed involved after handoff: answering questions, reviewing the build and adjusting designs when a constraint appeared.</p>
        <div className="panel">
          <h3>The size of the problem</h3>
          <dl className="nums">
            <div>
              <dt>user roles sharing one campaign</dt>
              <dd>4</dd>
            </div>
            <div>
              <dt>ad channels on one screen</dt>
              <dd>9</dd>
            </div>
            <div>
              <dt>stages from request to live</dt>
              <dd>5</dd>
            </div>
            <div>
              <dt>full-page screens and states in the team’s release file</dt>
              <dd>350+</dd>
            </div>
          </dl>
          <p className="small">These describe the design, not business results. I contributed to more than 100 of the screens.</p>
        </div>
      </Section>
      <Section id="g-learn">
        <h2>We studied the ad tools Gaia had to hide</h2>
        <p>We had no formal user interviews. What we could study were the tools a recruiter would otherwise have to learn. The team collected screens from LinkedIn, Google, Facebook, Snapchat, TikTok and X ad managers, and we also reviewed Indeed and Hootsuite.</p>
        <p>Each tool made sense alone. Together, they meant learning several versions of the same job.</p>
        <Table
          label="What we saw and what it meant for Gaia"
          heads={['What we saw', 'What it meant for a recruiter', 'What we did in Gaia']}
          rows={[
            ['Every channel has its own tool', 'Switching between tools to run one campaign', 'One ad set screen, with each channel as a tab'],
            ['Formats differ by channel', 'Needing to know what a story or a feed ad requires', 'Formats listed beside the channel, with a preview for each'],
            ['Built for people who run ads daily', 'Unfamiliar words before the first decision', 'Hiring words first: job title, location, benefits'],
          ]}
        />
      </Section>
      <Section id="g-roles">
        <h2>Four roles looked at one campaign and asked four different questions</h2>
        <p>The roles didn’t only have different permissions. They had different worries. Writing each one down as a question gave us a test for every screen: does this answer it?</p>
        <Table
          label="Roles and their questions"
          heads={['Role', 'Their question', 'What the design puts first']}
          rows={[
            ['Managed employer', 'Is anything waiting on me?', 'Campaigns for review, then Approve or Need revision'],
            ['Pod member', 'What am I working on, and am I on time?', 'New requests, agreed days against actual days, ad sets to edit'],
            ['Manager', 'Where is work stuck, and who has it?', 'Late campaigns, and the pod member each one belongs to'],
            ['Admin', 'How is the whole operation doing?', 'Totals by organisation, Gaia-managed and self-served work'],
          ]}
        />
        <p className="small">A pod member is the Gaia specialist who builds the campaign for the employer.</p>
      </Section>
      <Section id="g-handoff">
        <h2>The hard part sat between the screens</h2>
        <p>A managed campaign passes between people several times before it goes live. Each handoff is a moment where work can stop without anyone noticing.</p>
        <div className="panel scroll" tabIndex={0} role="region" aria-label="Campaign handoff map">
          <div className="map">
            <b>Employer</b>
            <span data-who="Employer"><i>1</i>Requests a campaign</span>
            <em />
            <em />
            <span data-who="Employer"><i>4</i>Approves, or asks for a revision</span>
            <em />
            <b>Manager</b>
            <em />
            <span data-who="Manager"><i>2</i>Agrees deadlines, then assigns a pod member</span>
            <em />
            <em />
            <em />
            <b>Pod member</b>
            <em />
            <em />
            <span data-who="Pod member"><i>3</i>Builds the campaign and its ad sets</span>
            <span className="back" data-who="Pod member"><i>If revised</i>Makes changes and sends it back</span>
            <span data-who="Pod member"><i>5</i>Publishes after approval</span>
          </div>
        </div>
        <p style={{ marginTop: '24px' }}>The orange step is easy to lose, because work moves backwards. So revisions have their own stage in the tracker, and a campaign sent back for changes has a clear place to be.</p>
      </Section>
      <Section id="g-time">
        <h2>One agreement, made early, tells everyone what “late” means</h2>
        <p>“Late” is only useful if people agree on it first. So before a manager can assign a pod member, Gaia asks for two numbers: how many days to create the campaign, and how many to revise it. After that, they are fixed.</p>
        <ol className="chain">
          <li><b>Agreed once</b>The manager sets the creation and revision days, then assigns the work.</li>
          <li><b>Shown in the work</b>The tracker puts agreed days next to actual days, and turns red when they pass.</li>
          <li><b>Raised by itself</b>Late campaigns collect on the dashboard, so nobody has to go looking.</li>
        </ol>
        <figure>
          <Zoom src="/cases/gaia/g-late.webp" width="1232" height="178" alt="Manager's tracker. Creation was agreed at 2 days and took 3. Revision was agreed at 3 days and is at 4. Both are red." />
          <figcaption>The manager’s tracker. Two stages have run past the agreed days.</figcaption>
        </figure>
        <figure>
          <Zoom src="/cases/gaia/g-delays-wide.webp" width="1240" height="100" alt="Three dashboard cards: creation delayed, revision delayed and due to go live in a few days" />
          <figcaption>The same information on the dashboard, grouped by what needs doing.</figcaption>
        </figure>
        <h3>What it cost</h3>
        <p>Fixed deadlines are fair, but strict. If a campaign turns out to be harder than expected, the manager can change the person but not the number. I’d want to know from managers whether that helps or gets in the way.</p>
      </Section>
      <Section id="g-track">
        <h2>The same tracker says something different to each person</h2>
        <p>We could have built a separate progress view for each role. We kept one five-stage tracker instead, and changed what it says. When two people talk about a campaign, they are looking at the same shape. Switch roles to compare.</p>
        <div className="roles" role="group" aria-label="Choose a role">
          {Object.entries(ROLES).map(([key, r]) => (
            <button key={key} type="button" aria-pressed={key === role} onClick={() => setRole(key)}>
              {r.label}
            </button>
          ))}
        </div>
        <div className="track" aria-live="polite">
          <ol className="st">
            {view.stages.map(([title, text, state, days]) => (
              <li key={title} className={state}>
                <b>{title}</b>
                {text}
                {days ? <span className={view.late ? 'late' : 'ok'}>{days}</span> : null}
              </li>
            ))}
          </ol>
          <p className="q">{view.need}</p>
        </div>
        <figure>
          <Zoom src={view.src} width="1440" height={view.height} alt={view.alt} />
          <figcaption>The real screen for this role. Tracker wording above is lightly edited for reading.</figcaption>
        </figure>
      </Section>
      <Section id="g-dash">
        <h2>The final dashboard points at work, not just numbers</h2>
        <p>We designed several versions. Side by side, they show the difference between a dashboard that reports on campaigns and one that tells you what needs doing.</p>
        <div className="pair">
          <figure>
            <Zoom src="/cases/gaia/g-dash-1.webp" width="1440" height="1060" alt="Dashboard version with a side menu and six metric cards" />
            <figcaption><b>Reporting first</b>Six numbers, including bounce rate and time saved, above a list of top campaigns. Nothing here asks you to act.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-dash-2.webp" width="1433" height="1056" alt="Dashboard version with dark cards, a chart, new requests and recent messages" />
            <figcaption><b>Adding work</b>Requests, messages and voice sit beside the numbers. The dark cards all carry the same weight.</figcaption>
          </figure>
        </div>
        <figure>
          <Zoom src="/cases/gaia/g-dash-3.webp" width="1440" height="1018" alt="Final pod member dashboard with light cards and a row for delayed campaigns" />
          <figcaption><b>Final</b>Light cards for reading, one bright card for emphasis, and a row for late work, outlined in red.</figcaption>
        </figure>
      </Section>
      <Section id="g-create">
        <h2>We designed campaign creation two ways</h2>
        <p>Creating a campaign meant many decisions: goal, budget, dates, audience, and where candidates should go. We explored a step-by-step form and a single page.</p>
        <div className="pair">
          <figure>
            <Zoom src="/cases/gaia/g-create-steps.webp" width="1260" height="750" alt="Three-step version with a step list on the left and three fields on the right" />
            <figcaption><b>Option A: three steps</b>Only a few fields at a time. But it puts one set of steps inside another: a three-step form under a five-stage tracker.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-create-page.webp" width="1260" height="690" alt="Single-page version with campaign details and ad set detail in two groups" />
            <figcaption><b>Option B: one page, two groups</b>Campaign details, then ad set details. This is the layout in the release file.</figcaption>
          </figure>
        </div>
        <h3>What the single page does better</h3>
        <p>There is only one progress bar to understand, and related answers can be checked together, such as an ad set’s budget against the campaign’s total.</p>
        <p>The task is still staged, but at the points where it really changes: fill in the details, choose a channel and format, build the ad, check the estimate, then send it for approval.</p>
        <h3>What it cost</h3>
        <p>The page is long, and a first-time user sees every required field at once. That’s the first thing I would test.</p>
      </Section>
      <Section id="g-ai">
        <h2>AI can suggest. People decide.</h2>
        <p>AI in Gaia touches real money and a company’s public image. So we avoided making any suggestion look like a final answer.</p>
        <figure>
          <div className="ann">
            <Zoom src="/cases/gaia/g-ad.webp" width="1440" height="1010" alt="Ad creation screen with manual controls on the left and an ad preview with a Generate with AI button on the right" />
            <i style={{ left: '51.5%', top: '40%' }}>1</i>
            <i style={{ left: '8.9%', top: '69.7%' }}>2</i>
            <i style={{ left: '51.5%', top: '58%' }}>3</i>
            <i style={{ left: '88.5%', top: '13.6%' }}>4</i>
          </div>
          <figcaption>Creating a Facebook ad. Placeholder ad text is hidden.</figcaption>
        </figure>
        <ol className="notes">
          <li>
            <b>1</b>
            <span><strong>AI is an offer, not a gate</strong>Generate with AI sits on the ad itself. You can ignore it and still finish.</span>
          </li>
          <li>
            <b>2</b>
            <span><strong>The manual route stays open</strong>Upload an image or choose one from the creative library.</span>
          </li>
          <li>
            <b>3</b>
            <span><strong>See it before it’s real</strong>The preview shows the ad as candidates would see it in that channel.</span>
          </li>
          <li>
            <b>4</b>
            <span><strong>A person saves it</strong>Nothing moves forward until someone chooses Save ad.</span>
          </li>
        </ol>
        <div className="pair">
          <figure>
            <Zoom src="/cases/gaia/g-reach.webp" width="515" height="588" alt="Reach estimate showing 1,500 to 2,000 clicks" />
            <figcaption><b>A range, not a promise</b>Estimated clicks appear as “1,500 to 2,000”. One exact number would claim more certainty than a forecast has.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-voice.webp" width="931" height="713" alt="Voice screen repeating the request: show me the campaign from date December 13 to January 13" />
            <figcaption><b>Say back what was heard</b>With Talk with Gaia, the request appears as text, so a mistake is easy to spot.</figcaption>
          </figure>
        </div>
        <h3>Turning credits into something people understand</h3>
        <p>AI features used credits, one more idea to learn. “1,000 credits” means nothing alone, so the plans page shows what it buys: one ad.</p>
      </Section>
      <Section id="g-final">
        <h2>Final design: two screens where the system comes together</h2>
        <h3>The manager’s dashboard</h3>
        <figure style={{ marginTop: '16px' }}>
          <div className="ann">
            <Zoom src="/cases/gaia/g-manager-dash.webp" width="1440" height="1024" alt="Manager dashboard" />
            <i style={{ left: '36.1%', top: '36%' }}>1</i>
            <i style={{ left: '64.6%', top: '64.7%' }}>2</i>
            <i style={{ left: '36.1%', top: '64.7%' }}>3</i>
            <i style={{ left: '79.5%', top: '18%' }}>4</i>
          </div>
        </figure>
        <ol className="notes">
          <li>
            <b>1</b>
            <span><strong>New work</strong>Campaign requests waiting to be assigned.</span>
          </li>
          <li>
            <b>2</b>
            <span><strong>Late work</strong>Creation and revision delays are separate, because they need different conversations.</span>
          </li>
          <li>
            <b>3</b>
            <span><strong>People</strong>Recent messages carry the name of the pod member and the campaign.</span>
          </li>
          <li>
            <b>4</b>
            <span><strong>A shortcut</strong>Ask for a view by voice instead of building it with filters.</span>
          </li>
        </ol>
        <h3 style={{ marginTop: '64px' }}>The employer’s approval</h3>
        <figure style={{ marginTop: '16px' }}>
          <div className="ann">
            <Zoom src="/cases/gaia/g-approve.webp" width="1440" height="1262" alt="Employer approval screen with Need revision and Approve buttons" />
            <i style={{ left: '69.6%', top: '14%' }}>1</i>
            <i style={{ left: '50%', top: '20.4%' }}>2</i>
            <i style={{ left: '8.9%', top: '88%' }}>3</i>
            <i style={{ left: '86.4%', top: '58.3%' }}>4</i>
          </div>
        </figure>
        <ol className="notes">
          <li>
            <b>1</b>
            <span><strong>Two choices</strong>Approve or Need revision. There is no third button to wonder about.</span>
          </li>
          <li>
            <b>2</b>
            <span><strong>Where things stand</strong>The tracker explains each stage in a sentence, for someone who visits rarely.</span>
          </li>
          <li>
            <b>3</b>
            <span><strong>What to expect</strong>Estimated clicks and impressions sit with the decision they affect.</span>
          </li>
          <li>
            <b>4</b>
            <span><strong>Ask first</strong>Chat stays within reach, so a small question doesn’t become a revision.</span>
          </li>
        </ol>
      </Section>
      <Section id="g-system">
        <h2>Shared patterns kept 350+ screens feeling like one product</h2>
        <p>I contributed to a shared Figma library of form fields, buttons, tables, filters, cards and status styles, with colour, type and spacing foundations. It was a practical set for this product, not a formal design system built from scratch.</p>
        <h3>Every state has a name and a colour</h3>
        <ul className="tags">
          <li style={{ background: '#fff1c9', borderColor: '#c49f67' }}>In progress</li>
          <li style={{ background: '#eafeff', borderColor: '#88b5b6' }}>Under review</li>
          <li style={{ background: '#f1dcff', borderColor: '#b77edb' }}>Needs revision</li>
          <li style={{ background: '#f1fff4', borderColor: '#90b5a6' }}>Approved</li>
          <li style={{ background: '#e2eaff', borderColor: '#668dff' }}>Unpublished</li>
          <li style={{ background: '#eafeff', borderColor: '#88b5b6' }}>Active</li>
          <li style={{ background: '#f1dcff', borderColor: '#b77edb' }}>Completed</li>
        </ul>
        <p style={{ marginTop: '20px' }}>Looking back, I see a flaw here. Needs revision and Completed share a colour, and so do Under review and Active. The words differ, but someone scanning a long table could mistake unfinished work for finished work. I would separate them.</p>
        <h3>The small moments between screens</h3>
        <div className="bits">
          <figure>
            <Zoom src="/cases/gaia/g-chat.webp" width="616" height="900" alt="Chat with a green banner saying the campaign is approved and a View campaign button" />
            <figcaption>An approval appears inside the chat, with a way to act on it.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-notify.webp" width="387" height="454" alt="Notifications for a request, an approval and a revision" />
            <figcaption>Each notification names the state and links to the campaign.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-move.webp" width="515" height="336" alt="Move to interview confirmation" />
            <figcaption>Moving a candidate sends an email, so we say so first.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-email.webp" width="515" height="606" alt="Editor for the email sent at a stage" />
            <figcaption>Employers write that email in their own words.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-stage.webp" width="515" height="420" alt="Create a new hiring stage" />
            <figcaption>Teams add their own hiring stages.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/gaia/g-empty.webp" width="1440" height="1340" alt="Empty employer dashboard with tutorial videos" />
            <figcaption>An empty dashboard teaches the first steps, aimed at questions that used to go to support.</figcaption>
          </figure>
        </div>
      </Section>
      <Section id="g-limits">
        <h2>What guided us, and what I can’t claim</h2>
        <p>Our decisions drew on product requirements, stakeholder knowledge, engineering feedback and the tools we studied. The client tested the product while we were still designing, and we changed the designs based on what they found.</p>
        <p>We had no formal user interviews, usability tests with recruiters, or analytics.</p>
        <p>So I can show you why the design works the way it does. I can’t tell you that it reduced support requests or helped people finish more campaigns, because I never saw that data.</p>
      </Section>
      <Section id="g-next">
        <h2>What I would do differently</h2>
        <h3>Test one path before designing hundreds of screens</h3>
        <p>I would put both creation layouts in front of five recruiters, and ask each to set up a campaign without help.</p>
        <h3>Agree on what success looks like</h3>
        <p>I would settle the measures with product at the start:</p>
        <ul>
          <li>Can a first-time user launch a campaign without support?</li>
          <li>How long does a campaign wait at each handoff?</li>
          <li>How often is a campaign sent back for revision, and why?</li>
        </ul>
        <h3>Check status colours in a full table</h3>
        <p>Each tag looked fine alone. The problem only shows when many sit together.</p>
      </Section>
      <Section id="g-end">
        <h2>I learned to design the rules before the screens</h2>
        <p>I couldn’t remove the approvals, permissions or campaign rules. I could decide what people needed to know, when they needed it and how much control to give them.</p>
        <p>I now start with flows, states and edge cases before I think about how a screen looks. Seeing those pieces come together as one product is why Gaia is the work I’m most proud of.</p>
      </Section>
    </LongCase>
  )
}

export default GaiaPage
