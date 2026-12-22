import LongCase, { Section, Table, Zoom } from './LongCase'
import { StoryLink } from '../story/ui'

const SECTIONS = [
  ['h-problem', 'The problem'],
  ['h-role', 'What I did'],
  ['h-know', 'What we assumed'],
  ['h-people', 'Four people'],
  ['h-direction', 'Direction'],
  ['h-sprints', 'Sprint by sprint'],
  ['h-call', 'The call'],
  ['h-ring', 'It rings you'],
  ['h-memory', 'Memory'],
  ['h-coins', 'Coins and streaks'],
  ['h-colour', 'Colour'],
  ['h-safety', 'Safety'],
  ['h-final', 'Final design'],
  ['h-limits', 'What I can’t claim'],
  ['h-next', 'What I’d test'],
  ['h-end', 'What I learned'],
]

const PHONES = [
  { src: '/cases/helpline/h-list.webp', w: 375, h: 812, alt: 'Helpline list with one-tap calling' },
  { src: '/cases/helpline/h-incoming.webp', w: 375, h: 812, alt: 'Incoming call from the Bad Golfer persona' },
  { src: '/cases/helpline/h-incall.webp', w: 375, h: 812, alt: 'Active call showing that the persona is listening' },
]

/** The Helpline Club case study. */
function HelplinePage() {
  return (
    <LongCase
      id={1}
      sections={SECTIONS}
      headline="An AI that calls you, instead of another chat window"
      lead="Helpline Club is a voice app where people ring an AI persona, such as a dad, a golf buddy or someone to vent to. The persona can ring them too."
      brief={[
        ['Role', 'Only designer, from information architecture to design QA'],
        ['Team', 'Two developers, three stakeholders, and a senior manager who mentored me'],
        ['Started', 'July 2025'],
        ['Status', 'Live on iOS and Android. I don’t have usage data'],
      ]}
      picture={PHONES}
      next="Four roles, one campaign, and a clear answer to “whose turn is it?”"
    >
      <Section id="h-problem">
        <h2>It had to feel like a call, and still work as a business</h2>
        <p>The idea came from a psychologist who saw how hard it can be to find someone you feel comfortable talking to openly.</p>
        <p>People would come for a conversation. The business needed coins, streaks, badges and an upgrade plan, because voice calls cost money to run. All of it had to share one small screen.</p>
        <p>Each of those extras gives people something to work out. What does a coin do? Is a streak the same thing? Which of these voices is for me? Ask too much, and the app feels like a game or a shop when someone wanted to talk.</p>
        <div className="ask">
          <p>How do we keep the conversation at the centre of a product that needs payment and engagement to survive?</p>
        </div>
      </Section>
      <Section id="h-role">
        <h2>I was the only designer</h2>
        <p>I owned the experience from information architecture to design QA, mentored by a senior manager and working with two developers.</p>
        <p>Stakeholders approved the major product decisions. My part was turning business needs and technical limits into options they could choose between. I checked voice states, scheduling, coins and streak logic with engineering before treating a design as final.</p>
        <div className="panel">
          <h3>The size of the work</h3>
          <dl className="nums">
            <div>
              <dt>sprints across two releases</dt>
              <dd>6</dd>
            </div>
            <div>
              <dt>personas designed</dt>
              <dd>6</dd>
            </div>
            <div>
              <dt>persona ideas the system had to allow for</dt>
              <dd>20+</dd>
            </div>
            <div>
              <dt>mobile screens and states in the design file</dt>
              <dd>200+</dd>
            </div>
          </dl>
          <p className="small">These describe the design, not business results.</p>
        </div>
      </Section>
      <Section id="h-know">
        <h2>We had no time for interviews, so I wrote down what we were assuming</h2>
        <p>There was no product data to study either. I started with the client’s call recordings and scope documents, then used knowledge-transfer sessions, competitor research and engineering discussions.</p>
        <p>I kept each assumption next to where it came from, so nobody would mistake it for a finding.</p>
        <Table
          label="Working assumptions"
          heads={['Working assumption', 'Where it came from', 'What it meant for the design']}
          rows={[
            ['Some people have no one they feel able to talk to', 'The psychologist who started the product', 'It should feel like calling someone you know'],
            ['A kind of conversation is easier to spot than a single persona', 'Mapping 20+ persona ideas', 'Organise by intent, then by persona'],
            ['Coins and streaks are easy to confuse', 'Design reasoning: both are earned, only one pays', 'Separate them, and explain each one'],
            ['Pushing people to come back can feel wrong here', 'A concern about the streak idea', 'Keep rewards in a supporting role'],
          ]}
        />
      </Section>
      <Section id="h-people">
        <h2>Four imagined people, wanting four kinds of conversation</h2>
        <p>I grouped the persona ideas into four kinds of conversation, and sketched one person for each. They are built from assumptions, not interviews. They gave us a shared way to ask “who is this for?”</p>
        <Table
          label="Four assumed users"
          heads={['Kind of conversation', 'Who we pictured', 'What they want', 'Example helplines']}
          rows={[
            ['Emotional support', 'Rebecca, 36, a product manager and mother of two', 'Someone who listens without judging', 'Venting, motivation'],
            ['Humour and company', 'Jayden, 23, a barista who lives online', 'Something funny when he’s bored or alone', 'Your Pet, Dad'],
            ['Practical advice', 'Michael, 42, an operations manager', 'A quick, useful answer without fluff', 'Career, parenting'],
            ['Curiosity', 'Aanya, 29, a freelance designer', 'To be surprised or gently challenged', '3AM ideas, make a decision'],
          ]}
        />
        <p>They want opposite things. Michael wants fewer words and Jayden wants more nonsense. So tone couldn’t be fixed for everyone. It had to be something each person sets.</p>
        <div className="ph">
          <figure>
            <Zoom src="/cases/helpline/h-tone.webp" width="375" height="812" alt="Setup question: what tone feels right for you, with Friendly, Playful and Chatty ticked" />
            <figcaption><b>Tone</b>Short and direct for one person, chatty for another.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-humour.webp" width="375" height="812" alt="Setup question: your humour style, from light and simple to no jokes" />
            <figcaption><b>Humour</b>“No jokes” is a real option.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-bound.webp" width="375" height="812" alt="Setup question: select your conversation boundaries, such as no work talk or no family talk" />
            <figcaption><b>Boundaries</b>People can say what not to bring up.</figcaption>
          </figure>
        </div>
        <p>These questions can all be skipped, so this first setup never stands between someone and their first call.</p>
      </Section>
      <Section id="h-direction">
        <h2>Protect the call</h2>
        <p>I prioritised one thing: getting from opening the app to talking, without having to learn the system first. Four principles came from that:</p>
        <ul>
          <li>One main action on every screen</li>
          <li>Explain a feature when it matters, not before</li>
          <li>Colour describes content, never the action</li>
          <li>Engagement supports the conversation</li>
        </ul>
        <h3>Structure first, in grey</h3>
        <p>I worked out the layout in wireframes before adding any colour or illustration.</p>
        <div className="ph">
          <figure>
            <Zoom src="/cases/helpline/h-w2.webp" width="375" height="812" alt="Wireframe of a home screen for one persona, with a Start Call button at the top" />
            <figcaption><b>One persona</b>The call comes first, but there’s nowhere to choose.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-w1.webp" width="375" height="812" alt="Wireframe of a home screen with a row of three helplines" />
            <figcaption><b>Several helplines</b>There’s a choice, and room for more personas.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-w3.webp" width="375" height="812" alt="Wireframe of a call screen with a circle, call time and end button" />
            <figcaption><b>The call</b>Who, how long, and a way to stop. Nothing else.</figcaption>
          </figure>
        </div>
      </Section>
      <Section id="h-sprints">
        <h2>Six sprints, each adding one layer around the call</h2>
        <p>The first designs covered sign-in, setup, the helplines and the call itself. Each sprint then added something new, and the same question came back every time: does this get in the way of talking?</p>
        <Table
          label="What each sprint added"
          heads={['Sprint', 'What was added', 'The design question']}
          rows={[
            ['Release 1, sprint 1', 'Memory, notifications, feedback after a call', 'How does an AI remember without feeling creepy?'],
            ['Release 1, sprint 2', 'Private calls, calls with two personas, three new personas', 'How do people know what is being saved?'],
            ['Release 1, sprints 3 and 4', 'Inviting friends, unlocking personas, buying talk time', 'How do we ask for payment without spoiling the mood?'],
            ['Release 2, sprint 1', 'Streaks, badges, a voice store', 'How do we reward return visits without guilt?'],
            ['Release 2, sprint 2', 'Scheduled calls, sharing clips', 'Can the app start the conversation?'],
          ]}
        />
      </Section>
      <Section id="h-call">
        <h2>On a call, silence needs an explanation</h2>
        <p>When a person goes quiet on the phone, you guess they’re thinking. When an app goes quiet, you guess it’s broken. So the call screen always says which one of three things is happening.</p>
        <div className="ph">
          <figure>
            <Zoom src="/cases/helpline/h-listen.webp" width="375" height="812" alt="Call screen reading Madge is listening" />
            <figcaption><b>Listening</b>It’s your turn to talk.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-think.webp" width="375" height="812" alt="Call screen reading Madge is thinking" />
            <figcaption><b>Thinking</b>It heard you. Give it a moment.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-speak.webp" width="375" height="812" alt="Call screen reading Madge is speaking, with a glow around the circle" />
            <figcaption><b>Speaking</b>The ring around the persona glows.</figcaption>
          </figure>
        </div>
        <p>The rest of the screen stays almost empty: the persona, the time and one red button to hang up. “Madge” was the golf persona’s earlier name.</p>
      </Section>
      <Section id="h-ring">
        <h2>“Someone is calling me” feels different from “I’m opening an app”</h2>
        <p>If you always have to start the conversation, a companion feels like any other tool. So people can pick a persona and a time, and the persona rings them.</p>
        <div className="ph four">
          <figure>
            <Zoom src="/cases/helpline/h-sched.webp" width="375" height="606" alt="Schedule a call with a time, a daily repeat and a note about a golf match" />
            <figcaption><b>1. Set it</b>Pick a time and leave a note on what to talk about.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-done.webp" width="375" height="270" alt="Call scheduled confirmation" />
            <figcaption><b>2. Know it’s set</b>The confirmation repeats the day and time.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-incoming.webp" width="375" height="812" alt="Incoming call with Decline and Accept" />
            <figcaption><b>3. It rings</b>Decline and Accept, like any phone call.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-missed.webp" width="375" height="812" alt="Missed call message with a Call now button" />
            <figcaption><b>4. If you miss it</b>One tap calls back.</figcaption>
          </figure>
        </div>
        <h3>What I chose, and why</h3>
        <p>The other way to bring people back was more notifications and rewards. A scheduled call keeps the person in control, because they decided when it would happen.</p>
        <h3>What it cost</h3>
        <p>It interrupts. A call is louder than a notification, so every scheduled call can be changed or cancelled from one list. Looking back, “Missed a call” in red is too harsh for a friendly app. I’d soften it.</p>
      </Section>
      <Section id="h-memory">
        <h2>Remembering is only friendly if you can say no</h2>
        <p>A friend remembers what you told them. An app that does the same can feel like it’s watching you. So memory asks first, explains itself and can be deleted.</p>
        <div className="ph four">
          <figure>
            <Zoom src="/cases/helpline/h-memask.webp" width="375" height="812" alt="Request to enable memory, with a Not now option" />
            <figcaption><b>Ask first</b>“Not now” is always there.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-memon.webp" width="375" height="812" alt="Memory settings for one persona, listing what it may remember" />
            <figcaption><b>Per persona</b>Dad can remember things that Venting doesn’t.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-memdel.webp" width="375" height="812" alt="Confirmation explaining what deleting memory will erase" />
            <figcaption><b>Forget everything</b>It says exactly what will be lost.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-private.webp" width="375" height="400" alt="Private call option listing what is not saved" />
            <figcaption><b>Private call</b>Nothing from this call is kept.</figcaption>
          </figure>
        </div>
        <p>For private calls, I listed what isn’t saved: history, memory, updates to the persona and summaries. “Private” alone can mean anything. The recommended setting asks before every call, which adds a step, but means nobody has to remember to protect themselves.</p>
      </Section>
      <Section id="h-coins">
        <h2>Coins pay. Streaks don’t. Never let them blur</h2>
        <p>Both are small numbers at the top of the screen, and both are earned. Only one of them buys something. That’s an easy mix-up, so each has its own icon and its own page, and tapping it explains it.</p>
        <Table
          label="Coins compared with streaks"
          heads={['', 'Coins', 'Streaks']}
          rows={[
            ['What it is', 'Something you spend', 'Something you build'],
            ['What it does', 'Adds talk time, unlocks personas and voices', 'Earns badges, and some coins every ten days'],
            ['If you ignore it', 'Nothing changes', 'It resets, but your best is kept'],
          ]}
        />
        <div className="ph four">
          <figure>
            <Zoom src="/cases/helpline/h-wallet.webp" width="375" height="812" alt="Wallet with a balance of 120 coins and a history" />
            <figcaption><b>Wallet</b>One line says what coins are for.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-bundle.webp" width="375" height="812" alt="Talk time bundles priced in coins" />
            <figcaption><b>Talk time</b>Minutes come first, coins second.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-streak.webp" width="375" height="812" alt="Five day streak with progress and badges" />
            <figcaption><b>Streak</b>Progress, rewards and badges on one page.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-reset.webp" width="375" height="812" alt="Streak reset page with an encouraging message and previous best of 14 days" />
            <figcaption><b>A broken streak</b>No guilt. It keeps your best of 14 days.</figcaption>
          </figure>
        </div>
        <h3>What it cost</h3>
        <p>A gentler push to return. Stronger rewards might have driven more visits, but risked turning a supportive conversation into a game.</p>
      </Section>
      <Section id="h-colour">
        <h2>Colour gets one job: what kind of conversation is this?</h2>
        <p>One colour for each persona sounds logical until you picture more than 20 of them. It becomes noise. I began with four category colours, one for each kind of conversation, and let the illustration and name identify the persona.</p>
        <p>That also solved a second problem. With so much colour on screen, the main button was getting lost. I kept looking for the right button colour, when the problem was hierarchy. Black became the colour for the main action.</p>
        <h3>Testing a brighter direction</h3>
        <p>Later, I explored how the app could feel warmer and more playful:</p>
        <div className="ph">
          <figure>
            <Zoom src="/cases/helpline/h-th0.webp" width="375" height="812" alt="Original home screen with a soft purple background and muted persona colours" />
            <figcaption><b>Original</b>Calm, but a little cool. Black buttons.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-th1.webp" width="375" height="812" alt="First variation with a large orange upgrade card" />
            <figcaption><b>Variation 1</b>Warm, but the orange card shouts over the helplines.</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-new.webp" width="375" height="812" alt="Second variation developed further, with six bright persona colours on a cream background" />
            <figcaption><b>Variation 2, developed</b>Bright personas on a quiet background.</figcaption>
          </figure>
        </div>
        <p>With this came a new limit: six colour groups at most. Any future persona has to join one of them, so the palette can’t grow out of control. I can’t confirm whether this version was released.</p>
      </Section>
      <Section id="h-safety">
        <h2>A question about safety that I would design differently now</h2>
        <p>People may call this app when they’re upset or alone. We did think about it. When setting up two of the personas, we asked what should happen if things turn serious.</p>
        <div className="ph pair2">
          <figure>
            <Zoom src="/cases/helpline/h-down.webp" width="375" height="812" alt="Setup question: if you sound down, the persona should increase praise, gently encourage real support, or keep things light" />
            <figcaption><b>You’re Awesome</b>If you sound down, the persona should...</figcaption>
          </figure>
          <figure>
            <Zoom src="/cases/helpline/h-serious.webp" width="375" height="812" alt="Setup question: when conversations get serious, the pet should redirect playfully, suggest talking to a human, or disengage" />
            <figcaption><b>Your Pet</b>When conversations get serious, the pet should...</figcaption>
          </figure>
        </div>
        <p>It’s the right question, asked in the wrong place. Someone choosing “keep things light” on a good day can’t know what they’ll need on a bad one. <strong>Tone can be a preference. Safety can’t.</strong></p>
        <h3>What I would change</h3>
        <Table
          label="Safety changes"
          heads={['Moment', 'Now', 'What I would design']}
          rows={[
            ['Someone sounds at risk', 'Depends on a setup answer, for two personas', 'The same response in every persona, with a clear route to a real person, agreed with a psychologist'],
            ['Talk time runs out', 'A message before a call starts. I found no design for running out during one', 'An early warning, and a gentle close that never cuts off a hard conversation'],
            ['Streaks', 'The designs make no exception for emotional calls', 'No streaks or rewards for emotional calls'],
            ['Who it’s for', 'My designs said 18+ in the terms and as an age group on the profile. The App Store rates the app 13+', 'One agreed age limit, asked for clearly at sign-up instead of inside the terms'],
          ]}
        />
      </Section>
      <Section id="h-final">
        <h2>Final design: choose, tap, talk</h2>
        <h3>The helplines</h3>
        <div className="side">
          <div className="ann">
            <Zoom src="/cases/helpline/h-list.webp" width="375" height="812" alt="Helpline list" />
            <i style={{ left: '97%', top: '47%' }}>1</i>
            <i style={{ left: '4%', top: '43%' }}>2</i>
            <i style={{ left: '97%', top: '35%' }}>3</i>
            <i style={{ left: '4%', top: '24%' }}>4</i>
          </div>
          <ol className="notes">
            <li>
              <b>1</b>
              <span><strong>Call from here</strong>Each card has its own call button, so there’s no extra page to open.</span>
            </li>
            <li>
              <b>2</b>
              <span><strong>“Is this one for me?”</strong>An icon, a category and one sentence answer it.</span>
            </li>
            <li>
              <b>3</b>
              <span><strong>Everything else in a menu</strong>Schedule, preferences, memory and voice stay close, but quiet.</span>
            </li>
            <li>
              <b>4</b>
              <span><strong>Two personas at once</strong>Conference calls sit apart, so a new idea doesn’t complicate a normal call.</span>
            </li>
          </ol>
        </div>
        <h3 style={{ marginTop: '64px' }}>The home screen</h3>
        <div className="side">
          <div className="ann">
            <Zoom src="/cases/helpline/h-home.webp" width="375" height="812" alt="Home screen with an upcoming callback, shortcuts and helplines" />
            <i style={{ left: '58%', top: '12%' }}>1</i>
            <i style={{ left: '4%', top: '37%' }}>2</i>
            <i style={{ left: '4%', top: '51%' }}>3</i>
            <i style={{ left: '4%', top: '76%' }}>4</i>
          </div>
          <ol className="notes">
            <li>
              <b>1</b>
              <span><strong>Coins and streaks</strong>Side by side, divided by a line, each with its own icon.</span>
            </li>
            <li>
              <b>2</b>
              <span><strong>What’s next</strong>An upcoming call comes before anything we want to sell.</span>
            </li>
            <li>
              <b>3</b>
              <span><strong>Two shortcuts</strong>Plan a call, or share a moment from one.</span>
            </li>
            <li>
              <b>4</b>
              <span><strong>The helplines</strong>I would move these higher. On this version, they start below the middle of the screen.</span>
            </li>
          </ol>
        </div>
      </Section>
      <Section id="h-limits">
        <h2>The app is live. I can’t tell you how it’s doing</h2>
        <p>Helpline Club is available on the App Store and Google Play. Its store listing includes scheduled callbacks, streaks, badges and a voice store, all of which I designed.</p>
        <p>I don’t have usage data, and we never ran formal user tests. So I can explain why the design works the way it does, but not whether people find the right persona faster, or come back more.</p>
        <div className="st-actions">
          <StoryLink href="https://apps.apple.com/us/app/helplineclub/id6754909738" newTab>
            See it on the App Store
          </StoryLink>
          <StoryLink href="https://play.google.com/store/apps/details?id=com.helplineclub.app" newTab quiet>
            See it on Google Play
          </StoryLink>
        </div>
      </Section>
      <Section id="h-next">
        <h2>What I would test first</h2>
        <p>I’d sit with five adults, one at a time, and watch without helping:</p>
        <ul>
          <li>Can they choose a persona and start a call?</li>
          <li>Can they explain what a coin is for, and how a streak is different?</li>
          <li>Do they understand what a private call doesn’t save?</li>
          <li>How does it feel when the app rings them?</li>
        </ul>
        <p>Then I would compare two things over time: do scheduled calls bring people back more than streaks do?</p>
      </Section>
      <Section id="h-end">
        <h2>The more expressive option was often harder to use</h2>
        <p>Colour taught me this first. Each time I made something more exciting, I had to check whether it had also become harder to understand.</p>
        <p>Safety taught me the rest. In a product about feelings, the difficult moment isn’t an edge case. It’s where the design matters most, and I’d start there next time.</p>
      </Section>
    </LongCase>
  )
}

export default HelplinePage
