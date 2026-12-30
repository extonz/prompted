import { EmailSignup } from './email-signup'

const steps = [
  {
    number: '01',
    title: 'Make it answer',
    description: 'Start with a tiny model and a tiny goal. Get your first useful output, even if it only knows a handful of things.',
    note: 'FIRST OUTPUT',
    sketch: <span className="step-equation"><b>1</b><i>+</i><b>1</b><em>= 2</em></span>
  },
  {
    number: '02',
    title: 'Give it a subject',
    description: 'Choose a niche, collect examples, prepare your data, and teach your model to focus on one kind of problem.',
    note: 'FIRST DATASET',
    sketch: <span className="step-files"><i>example_001.json</i><i>example_002.json</i><i>example_003.json</i></span>
  },
  {
    number: '03',
    title: 'Keep teaching',
    description: 'Bring in real articles and documents. Test what changed, find what is still wrong, and improve it again.',
    note: 'REAL-WORLD DATA',
    sketch: <span className="step-lines"><i /><i /><i /><b>+ 24 MORE SOURCES</b></span>
  }
]

export default function Home() {
  return (
    <main id="top">
      <hc-nav logo-src="/prompted-mark.svg" logo-alt="Prompted" logo-href="#top" sticky label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#your-path">Your path</a>
        <a href="#rewards">Rewards</a>
        <hc-button slot="cta" href="#join" size="sm" arrow>Get started</hc-button>
      </hc-nav>

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <hc-kicker>AN AI YOU SHIP, WE SHIP</hc-kicker>
            <h1>Teach a machine <span>something new.</span></h1>
            <p className="hero-description">
              Build a tiny AI with a very specific job. Start with almost nothing,
              teach it more, and see how far your curiosity takes it.
            </p>
            <EmailSignup />
            <p className="hero-footnote">A Hack Club YSWS <span>·</span> Small models welcome <span>·</span> Big curiosity encouraged</p>
          </div>

          <div className="hero-art" aria-label="A tiny model learns to answer a question">
            <span className="art-index">A LITTLE EXPERIMENT / NO. 001</span>
            <div className="art-question">
              <span>ASK IT</span>
              <strong>What is 1 + 1?</strong>
            </div>
            <svg className="art-network" viewBox="0 0 420 190" role="img" aria-label="A hand-drawn neural network connecting a question to an answer">
              <g className="network-lines">
                <path d="M25 35 C105 35 115 18 195 25 S310 82 390 92" />
                <path d="M25 35 C105 35 115 88 195 92 S310 92 390 92" />
                <path d="M25 35 C105 35 115 155 195 158 S310 105 390 92" />
                <path d="M25 95 C105 95 115 18 195 25 S310 82 390 92" />
                <path d="M25 95 C105 95 115 88 195 92 S310 92 390 92" />
                <path d="M25 95 C105 95 115 155 195 158 S310 105 390 92" />
                <path d="M25 155 C105 155 115 18 195 25 S310 82 390 92" />
                <path d="M25 155 C105 155 115 88 195 92 S310 92 390 92" />
                <path d="M25 155 C105 155 115 155 195 158 S310 105 390 92" />
              </g>
              <g className="network-input"><circle cx="25" cy="35" r="7" /><circle cx="25" cy="95" r="7" /><circle cx="25" cy="155" r="7" /></g>
              <g className="network-hidden"><circle cx="195" cy="25" r="8" /><circle cx="195" cy="92" r="8" /><circle cx="195" cy="158" r="8" /></g>
              <g className="network-output"><circle cx="390" cy="92" r="11" /></g>
            </svg>
            <div className="art-labels"><span>INPUT</span><span>LEARNING</span><span>OUTPUT</span></div>
            <div className="art-answer"><span>IT SAYS</span><strong>2</strong><b>✓</b></div>
            <span className="art-scribble">that's a start!</span>
          </div>
        </div>
        <div className="hero-bottom"><span>01 — START WITH A QUESTION</span><a href="#how-it-works">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section className="intro-band">
        <div className="intro-band-inner">
          <p>NOT ANOTHER PROMPTING CHALLENGE.</p>
          <p><strong>Actually build the thing that learns.</strong> You do not need a giant model, a GPU farm, or a perfect first attempt.</p>
        </div>
      </section>

      <hc-section id="how-it-works" tone="surface">
        <hc-container>
          <div className="section-heading">
            <div><hc-kicker>THE FUN PART</hc-kicker><hc-heading level={2} size="title">Start small. Keep teaching.</hc-heading></div>
            <p>Your first model does not have to be impressive. It just has to be a place to start.</p>
          </div>
          <div className="steps-list">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-main">
                  <span className="step-note">{step.note}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <div className="step-sketch" aria-hidden="true">{step.sketch}</div>
              </article>
            ))}
          </div>
          <p className="margin-note"><span>✳</span> Tiny is a feature, not a limitation. A model that does one thing and does it well is a perfectly good place to begin.</p>
        </hc-container>
      </hc-section>

      <hc-section id="your-path" tone="default">
        <hc-container>
          <div className="section-heading section-heading-centered">
            <hc-kicker>CHOOSE YOUR STARTING POINT</hc-kicker>
            <hc-heading level={2} size="title">Two ways to teach a machine.</hc-heading>
            <p>Start from a blank page or take an existing model and give it a new speciality. Both are real machine learning projects.</p>
          </div>
          <div className="paths">
            <article className="path">
              <span className="path-index">PATH A <span>↘</span></span>
              <h3>Build from scratch</h3>
              <p>Design a small model, prepare its training examples, and watch it learn from the ground up.</p>
              <ol><li>Choose a simple task</li><li>Build a small architecture</li><li>Train, test, and iterate</li></ol>
              <span className="path-caption">A GOOD WAY TO LEARN THE BASICS</span>
            </article>
            <article className="path">
              <span className="path-index">PATH B <span>↗</span></span>
              <h3>Train an existing model</h3>
              <p>Start with a model that already exists, then specialize it through fine-tuning or another training approach.</p>
              <ol><li>Pick a model that fits your project</li><li>Prepare relevant examples or data</li><li>Fine-tune and compare results</li></ol>
              <span className="path-caption">A GOOD WAY TO BUILD ON WHAT EXISTS</span>
            </article>
          </div>
          <p className="paths-footnote">You can work with small models and lightweight datasets. You do not need expensive hardware to take part.</p>
        </hc-container>
      </hc-section>

      <hc-section tone="ink" compact>
        <hc-container>
          <div className="quote-strip"><span className="quote-mark">“</span><p>You do not need to build the next ChatGPT. <strong>You just need to build something that learns.</strong></p><span className="quote-credit">THE PROMPTED IDEA</span></div>
        </hc-container>
      </hc-section>

      <hc-section id="rewards" tone="grid">
        <hc-container>
          <div className="rewards-layout">
            <div className="rewards-copy">
              <hc-kicker>YOU SHIP, WE SHIP</hc-kicker>
              <hc-heading level={2} size="title">Your hours turn into tokens.</hc-heading>
              <p>Track eligible work on your model. Once your hours are reviewed and approved, you earn tokens to spend in the Prompted Store.</p>
              <p className="review-note"><strong>Time is reviewed, not auto-approved.</strong> Tracking helps show your work. Reviews make sure the time submitted reflects genuine project progress.</p>
              <div className="tracker-note"><span className="tracker-dot" /><span><strong>Kairos</strong> is the preferred time tracker.</span><span className="tracker-divider">/</span><span>Hackatime can also be used.</span></div>
            </div>
            <div className="token-display">
              <span className="ticket-overline">PROMPTED REWARD RATE</span>
              <div className="ticket-rate"><strong>5</strong><span>TOKENS<br />PER HOUR</span></div>
              <div className="ticket-example"><span>THAT MEANS</span><p>10 approved hours = <strong>50 tokens</strong></p></div>
              <span className="ticket-foot">ONLY APPROVED HOURS EARN TOKENS</span>
            </div>
          </div>
        </hc-container>
      </hc-section>

      <hc-section tone="surface">
        <hc-container>
          <div className="store-heading">
            <div><hc-kicker>THE PROMPTED STORE</hc-kicker><hc-heading level={2} size="title">Good work deserves good tools.</hc-heading></div>
            <p>Spend your tokens on things that help you keep making, learning, and experimenting.</p>
          </div>
          <div className="store-list">
            <article className="store-item"><span className="store-index">01</span><h3>AI subscriptions</h3><p>Subscriptions to AI tools and services that support your work.</p><span className="store-category">DIGITAL</span></article>
            <article className="store-item"><span className="store-index">02</span><h3>Physical gear</h3><p>Hardware and useful kit, from tablets to Framework laptops.</p><span className="store-category">HARDWARE</span></article>
            <article className="store-item"><span className="store-index">03</span><h3>Project grants</h3><p>Grants to help take your experiments and ideas further.</p><span className="store-category">FUNDING</span></article>
          </div>
          <p className="store-disclaimer">Store items, availability, and token prices will be announced as the program is finalized.</p>
        </hc-container>
      </hc-section>

      <hc-section tone="default">
        <hc-container size="prose">
          <div className="faq-heading"><hc-kicker>GOOD QUESTIONS</hc-kicker><hc-heading level={2} size="title">A few things to know.</hc-heading></div>
          <div className="faq-list">
            <details><summary>Do I need to know machine learning already?</summary><p>No. Prompted is designed to let you start with a tiny experiment and learn as you go.</p></details>
            <details><summary>Does my model need to be a large language model?</summary><p>No. Small neural networks, simple models, and specialized experiments are welcome. The goal is to learn how models work, not to compete on size.</p></details>
            <details><summary>Can I use a model that already exists?</summary><p>Yes. You can either build a model from scratch or train an existing model to specialize it for a particular task.</p></details>
            <details><summary>What counts as an approved hour?</summary><p>Eligible project work is tracked and reviewed. The detailed submission and review rules will be published before the program opens.</p></details>
            <details><summary>Do I need a powerful GPU?</summary><p>No. Prompted encourages small models and experiments that can run on modest hardware. Some projects can even be trained on a CPU.</p></details>
          </div>
        </hc-container>
      </hc-section>

      <section className="final-cta">
        <div className="final-cta-content"><hc-kicker color="inherit">YOUR FIRST EXPERIMENT IS WAITING</hc-kicker><h2>Start with one tiny idea.</h2><p>Give it a job. Give it examples. See what happens.</p><hc-button href="#join" size="lg" arrow>Get started</hc-button></div>
        <span className="final-doodle" aria-hidden="true">?</span>
      </section>

      <hc-footer logo-href="#top">
        <img slot="logo" src="/prompted-mark.svg" alt="Prompted" />
        <p slot="about">A Hack Club YSWS about building small AI models and learning by experimenting.</p>
        <a slot="social" href="https://github.com/extonz/prompted" aria-label="Prompted on GitHub"><hc-icon glyph="github" size="48" /></a>
        <a slot="social" href="https://hackclub.com/slack/" aria-label="Hack Club Slack"><hc-icon glyph="slack" size="48" /></a>
        <hc-footer-column heading="Explore"><a href="#how-it-works">How it works</a><a href="#your-path">Building paths</a><a href="#rewards">Rewards</a></hc-footer-column>
        <hc-footer-column heading="Links"><a href="https://hackclub.com/" target="_blank" rel="noreferrer">Hack Club</a><a href="https://kairos.hackclub.com/" target="_blank" rel="noreferrer">Kairos</a><a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">Hackatime</a><a href="https://github.com/extonz/prompted" target="_blank" rel="noreferrer">GitHub</a></hc-footer-column>
        <p slot="legal">Prompted is a proposed Hack Club YSWS. Program details and store availability are subject to final confirmation.</p>
      </hc-footer>
    </main>
  )
}
