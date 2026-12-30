import { EmailSignup } from './email-signup'

const steps = [
  {
    number: '01',
    title: 'Make it answer',
    description:
      'Start with a tiny model and a tiny goal. Get your first useful output, even if it only knows a handful of things.',
    note: 'FIRST OUTPUT'
  },
  {
    number: '02',
    title: 'Give it a subject',
    description:
      'Choose a niche, collect examples, prepare your data, and teach your model to focus on one kind of problem.',
    note: 'FIRST DATASET'
  },
  {
    number: '03',
    title: 'Keep teaching',
    description:
      'Bring in real articles and documents. Test what changed, find what is still wrong, and improve it again.',
    note: 'REAL-WORLD DATA'
  }
]

export default function Home() {
  return (
    <main id="top">
      <hc-nav
        logo-src="/prompted-mark.svg"
        logo-alt="Prompted"
        logo-href="#top"
        sticky
        label="Main navigation"
      >
        <a href="#how-it-works">How it works</a>
        <a href="#your-path">Your path</a>
        <a href="#rewards">Rewards</a>
        <hc-button slot="cta" href="#join" size="sm" arrow>
          Get started
        </hc-button>
      </hc-nav>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <hc-kicker>AN AI YOU SHIP, WE SHIP</hc-kicker>
            <h1>
              Teach a machine
              <br />
              <span>something new.</span>
            </h1>
            <p className="hero-description">
              Build a tiny AI with a very specific job. Start with almost
              nothing, teach it more, and see how far your curiosity takes it.
            </p>
            <EmailSignup />
            <p className="hero-footnote">
              A Hack Club YSWS · Small models welcome · Big curiosity encouraged
            </p>
          </div>

          <div className="model-lab" aria-label="Illustration of a small AI model being trained">
            <div className="lab-topbar">
              <div className="window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span>your-first-model.py</span>
              <span className="lab-live"><i /> TRAINING</span>
            </div>

            <div className="lab-body">
              <div className="lab-meta">
                <span>EXPERIMENT 001</span>
                <span>FINANCE / BASICS</span>
              </div>

              <div className="question-card">
                <span className="mini-label">INPUT</span>
                <p>What is 1 + 1?</p>
              </div>

              <div className="network-wrap">
                <svg className="network" viewBox="0 0 360 118" role="img" aria-label="A simple neural network connecting input, hidden, and output nodes">
                  <g className="network-lines">
                    <path d="M34 22 L165 18 L326 58 M34 22 L165 59 L326 58 M34 22 L165 100 L326 58 M34 59 L165 18 L326 58 M34 59 L165 59 L326 58 M34 59 L165 100 L326 58 M34 96 L165 18 L326 58 M34 96 L165 59 L326 58 M34 96 L165 100 L326 58" />
                  </g>
                  <g className="network-input">
                    <circle cx="34" cy="22" r="7" />
                    <circle cx="34" cy="59" r="7" />
                    <circle cx="34" cy="96" r="7" />
                  </g>
                  <g className="network-hidden">
                    <circle cx="165" cy="18" r="8" />
                    <circle cx="165" cy="59" r="8" />
                    <circle cx="165" cy="100" r="8" />
                  </g>
                  <g className="network-output">
                    <circle cx="326" cy="58" r="10" />
                  </g>
                </svg>
                <div className="network-labels">
                  <span>INPUT</span>
                  <span>HIDDEN LAYER</span>
                  <span>OUTPUT</span>
                </div>
              </div>

              <div className="answer-card">
                <span className="mini-label">MODEL OUTPUT</span>
                <div className="answer-row">
                  <strong>2</strong>
                  <span className="answer-check">✓</span>
                </div>
              </div>

              <div className="lab-bottom">
                <span><b>●</b> 4 examples loaded</span>
                <span>epoch 03 / 10</span>
              </div>
            </div>
            <span className="lab-sticker sticker-top">TINY MODEL CLUB</span>
            <span className="lab-sticker sticker-side">LEARN BY DOING ↗</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>01 — START WITH A QUESTION</span>
          <a href="#how-it-works">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="intro-band" aria-label="Program summary">
        <div className="intro-band-inner">
          <p>NOT ANOTHER PROMPTING CHALLENGE.</p>
          <p>
            <strong>Actually build the thing that learns.</strong> You do not
            need a giant model, a GPU farm, or a perfect first attempt.
          </p>
        </div>
      </section>

      <hc-section id="how-it-works" tone="surface">
        <hc-container>
          <div className="section-heading">
            <div>
              <hc-kicker>THE FUN PART</hc-kicker>
              <hc-heading level={2} size="title">Start small. Keep teaching.</hc-heading>
            </div>
            <p>
              Your first model does not have to be impressive. It just has to
              be a place to start.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-card-top">
                  <span className="step-number">{step.number}</span>
                  <span className="step-note">{step.note}</span>
                </div>
                <div className="step-illustration" aria-hidden="true">
                  {step.number === '01' ? (
                    <div className="equation"><span>1</span><i>+</i><span>1</span><b>= 2</b></div>
                  ) : step.number === '02' ? (
                    <div className="dataset-stack">
                      <span>example_001.json</span>
                      <span>example_002.json</span>
                      <span>example_003.json</span>
                    </div>
                  ) : (
                    <div className="article-stack">
                      <span>ARTICLE / 01</span>
                      <i />
                      <i />
                      <i />
                      <small>+ 24 MORE SOURCES</small>
                    </div>
                  )}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <hc-callout tone="tip" heading="Tiny is a feature, not a limitation.">
            A model that does one thing and does it well is a perfectly good
            place to begin. Progress matters more than parameter count.
          </hc-callout>
        </hc-container>
      </hc-section>

      <hc-section id="your-path" tone="default">
        <hc-container>
          <div className="section-heading section-heading-centered">
            <hc-kicker>CHOOSE YOUR STARTING POINT</hc-kicker>
            <hc-heading level={2} size="title">Two ways to teach a machine.</hc-heading>
            <p>
              Start from a blank page or take an existing model and give it a
              new speciality. Both are real machine learning projects.
            </p>
          </div>

          <div className="paths-grid">
            <article className="path-card path-card-scratch">
              <div className="path-card-head">
                <span>PATH A</span>
                <span className="path-icon">✳</span>
              </div>
              <h3>Build from scratch</h3>
              <p>
                Design a small model, prepare its training examples, and watch
                it learn from the ground up.
              </p>
              <ul>
                <li>Choose a simple task</li>
                <li>Build a small architecture</li>
                <li>Train, test, and iterate</li>
              </ul>
              <span className="path-caption">A GOOD WAY TO LEARN THE BASICS</span>
            </article>

            <article className="path-card path-card-finetune">
              <div className="path-card-head">
                <span>PATH B</span>
                <span className="path-icon">↗</span>
              </div>
              <h3>Train an existing model</h3>
              <p>
                Start with a model that already exists, then specialize it
                through fine-tuning or another training approach.
              </p>
              <ul>
                <li>Pick a model that fits your project</li>
                <li>Prepare relevant examples or data</li>
                <li>Fine-tune and compare results</li>
              </ul>
              <span className="path-caption">A GOOD WAY TO BUILD ON WHAT EXISTS</span>
            </article>
          </div>

          <p className="paths-footnote">
            You can work with small models and lightweight datasets. You do not
            need expensive hardware to take part.
          </p>
        </hc-container>
      </hc-section>

      <hc-section tone="ink" compact>
        <hc-container>
          <div className="quote-strip">
            <span className="quote-mark">“</span>
            <p>
              You do not need to build the next ChatGPT.
              <strong> You just need to build something that learns.</strong>
            </p>
            <span className="quote-credit">THE PROMPTED IDEA</span>
          </div>
        </hc-container>
      </hc-section>

      <hc-section id="rewards" tone="grid">
        <hc-container>
          <div className="rewards-layout">
            <div className="rewards-copy">
              <hc-kicker>YOU SHIP, WE SHIP</hc-kicker>
              <hc-heading level={2} size="title">Your hours turn into tokens.</hc-heading>
              <p>
                Track eligible work on your model. Once your hours are reviewed
                and approved, you earn tokens to spend in the Prompted Store.
              </p>
              <hc-callout tone="note" heading="Time is reviewed, not auto-approved.">
                Tracking helps show your work. Reviews make sure the time
                submitted reflects genuine project progress.
              </hc-callout>
              <div className="tracker-note">
                <span className="tracker-dot" />
                <span><strong>Kairos</strong> is the preferred time tracker.</span>
                <span className="tracker-divider">/</span>
                <span>Hackatime can also be used.</span>
              </div>
            </div>

            <div className="token-ticket">
              <span className="ticket-overline">PROMPTED REWARD RATE</span>
              <div className="ticket-rate">
                <strong>5</strong>
                <span>TOKENS<br />PER HOUR</span>
              </div>
              <div className="ticket-divider"><span>✳</span></div>
              <div className="ticket-example">
                <span>EXAMPLE</span>
                <p>10 approved hours</p>
                <strong>50 tokens</strong>
              </div>
              <span className="ticket-foot">ONLY APPROVED HOURS EARN TOKENS</span>
            </div>
          </div>
        </hc-container>
      </hc-section>

      <hc-section tone="surface">
        <hc-container>
          <div className="store-heading">
            <div>
              <hc-kicker>THE PROMPTED STORE</hc-kicker>
              <hc-heading level={2} size="title">Good work deserves good tools.</hc-heading>
            </div>
            <p>
              Spend your tokens on things that help you keep making, learning,
              and experimenting.
            </p>
          </div>
          <div className="store-grid">
            <article className="store-item">
              <span className="store-index">01 / DIGITAL</span>
              <div className="store-symbol store-symbol-ai">AI<span>+</span></div>
              <h3>AI subscriptions</h3>
              <p>Subscriptions to AI tools and services that support your work.</p>
            </article>
            <article className="store-item">
              <span className="store-index">02 / HARDWARE</span>
              <div className="store-symbol store-symbol-hardware">▱</div>
              <h3>Physical gear</h3>
              <p>Hardware and useful kit, from tablets to Framework laptops.</p>
            </article>
            <article className="store-item">
              <span className="store-index">03 / FUNDING</span>
              <div className="store-symbol store-symbol-grants">↗</div>
              <h3>Project grants</h3>
              <p>Grants to help take your experiments and ideas further.</p>
            </article>
          </div>
          <p className="store-disclaimer">
            Store items, availability, and token prices will be announced as the
            program is finalized.
          </p>
        </hc-container>
      </hc-section>

      <hc-section tone="default">
        <hc-container size="prose">
          <div className="faq-heading">
            <hc-kicker>GOOD QUESTIONS</hc-kicker>
            <hc-heading level={2} size="title">A few things to know.</hc-heading>
          </div>
          <div className="faq-list">
            <details>
              <summary>Do I need to know machine learning already?</summary>
              <p>No. Prompted is designed to let you start with a tiny experiment and learn as you go.</p>
            </details>
            <details>
              <summary>Does my model need to be a large language model?</summary>
              <p>No. Small neural networks, simple models, and specialized experiments are welcome. The goal is to learn how models work, not to compete on size.</p>
            </details>
            <details>
              <summary>Can I use a model that already exists?</summary>
              <p>Yes. You can either build a model from scratch or train an existing model to specialize it for a particular task.</p>
            </details>
            <details>
              <summary>What counts as an approved hour?</summary>
              <p>Eligible project work is tracked and reviewed. The detailed submission and review rules will be published before the program opens.</p>
            </details>
            <details>
              <summary>Do I need a powerful GPU?</summary>
              <p>No. Prompted encourages small models and experiments that can run on modest hardware. Some projects can even be trained on a CPU.</p>
            </details>
          </div>
        </hc-container>
      </hc-section>

      <section className="final-cta">
        <div className="final-cta-grid" aria-hidden="true" />
        <div className="final-cta-content">
          <hc-kicker color="inherit">YOUR FIRST EXPERIMENT IS WAITING</hc-kicker>
          <h2>Start with one tiny idea.</h2>
          <p>Give it a job. Give it examples. See what happens.</p>
          <hc-button href="#join" size="lg" arrow>
            Get started
          </hc-button>
        </div>
        <div className="final-doodle" aria-hidden="true">
          <span>?</span>
          <i />
          <b />
          <small>001</small>
        </div>
      </section>

      <hc-footer logo-href="#top">
        <img slot="logo" src="/prompted-mark.svg" alt="Prompted" />
        <p slot="about">
          A Hack Club YSWS about building small AI models and learning by
          experimenting.
        </p>
        <a slot="social" href="https://github.com/extonz/prompted" aria-label="Prompted on GitHub">
          <hc-icon glyph="github" size="48" />
        </a>
        <a slot="social" href="https://hackclub.com/slack/" aria-label="Hack Club Slack">
          <hc-icon glyph="slack" size="48" />
        </a>
        <hc-footer-column heading="Explore">
          <a href="#how-it-works">How it works</a>
          <a href="#your-path">Building paths</a>
          <a href="#rewards">Rewards</a>
        </hc-footer-column>
        <hc-footer-column heading="Links">
          <a href="https://hackclub.com/" target="_blank" rel="noreferrer">Hack Club</a>
          <a href="https://kairos.hackclub.com/" target="_blank" rel="noreferrer">Kairos</a>
          <a href="https://hackatime.hackclub.com/" target="_blank" rel="noreferrer">Hackatime</a>
          <a href="https://github.com/extonz/prompted" target="_blank" rel="noreferrer">GitHub</a>
        </hc-footer-column>
        <p slot="legal">
          Prompted is a proposed Hack Club YSWS. Program details and store
          availability are subject to final confirmation.
        </p>
      </hc-footer>
    </main>
  )
}