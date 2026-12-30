import Link from 'next/link'

export const metadata = {
  title: 'Learn more — Prompted',
  description: 'What Prompted is, how to build a tiny AI, and how the YSWS works.'
}

export default function LearnPage() {
  return (
    <main className="learn-page">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Prompted home">prompted<span>.</span></a>
        <span className="header-note">a Hack Club YSWS</span>
      </header>

      <article className="learn-content">
        <Link className="back-link" href="/">← Back to RSVP</Link>
        <p className="eyebrow">THE SHORT README</p>
        <h1>Okay, so what's Prompted?</h1>
        <p className="learn-lead">
          Prompted is about building small AI models that learn to do one specific
          thing. Not just asking an AI to do stuff — actually making and teaching
          the model yourself. Tiny is good. Weird ideas are welcome.
        </p>

        <section className="readme-section">
          <h2>## The idea</h2>
          <p>
            Start with a simple task. Maybe your model learns to answer a basic
            maths question, sort a few things into categories, or recognize a
            particular pattern. Give it examples, train it, test it, and improve it.
          </p>
          <p>
            Then make it a little less tiny. Add better examples, a dataset, or
            useful source material. See what it gets right, what it gets wrong,
            and what happens when you teach it more.
          </p>
          <p className="readme-callout">
            You do not need to build the next ChatGPT. You just need to build
            something that learns.
          </p>
        </section>

        <section className="readme-section">
          <h2>## Pick your path</h2>
          <h3>1. Build from scratch</h3>
          <p>
            Make a small model yourself. Choose a narrow task, create a simple
            architecture, prepare training examples, and train it. This is a
            great way to understand what is actually happening under the hood.
          </p>
          <h3>2. Fine-tune an existing model</h3>
          <p>
            Start with a model that already exists and specialize it for your
            idea. Prepare a focused dataset, fine-tune the model, then compare
            how it behaves before and after.
          </p>
          <p>Both paths count. Pick whichever makes you want to start building.</p>
        </section>

        <section className="readme-section">
          <h2>## How the YSWS works</h2>
          <ol>
            <li>Come up with a small AI project and start experimenting.</li>
            <li>Track the time you spend doing eligible project work.</li>
            <li>Submit your work and time for review.</li>
            <li>Earn tokens for approved hours and use them in the Prompted Store.</li>
          </ol>
          <p>
            The proposed reward rate is <strong>5 tokens per approved hour</strong>.
            That means 10 approved hours would earn 50 tokens.
          </p>
          <p>
            Time is reviewed — it is not automatically approved just because a
            tracker is running. Your submission should reflect real progress on
            your Prompted project.
          </p>
        </section>

        <section className="readme-section">
          <h2>## Tracking your time</h2>
          <p>
            <strong>Kairos</strong> is the preferred time tracker. <strong>Hackatime</strong>
            can also be used. More specific instructions about what counts as
            eligible time and how reviews work will be shared before the program opens.
          </p>
          <p>
            Keep your work focused on your project: building, preparing data,
            training, testing, debugging, and documenting your experiments.
          </p>
        </section>

        <section className="readme-section">
          <h2>## The Prompted Store</h2>
          <p>Tokens are intended to go towards things that help you keep making:</p>
          <ul>
            <li>AI subscriptions and useful software.</li>
            <li>Physical gear, like tablets or Framework laptops.</li>
            <li>Project grants to help take an idea further.</li>
          </ul>
          <p>
            Store items, availability, and token prices are still being finalized.
            We will share the actual catalogue and rules once they are confirmed.
          </p>
        </section>

        <section className="readme-section">
          <h2>## Do I need fancy hardware?</h2>
          <p>
            Nope. The whole point is to start small. Lots of useful experiments
            can run on ordinary computers, and some can even be trained on a CPU.
            Choose a task and model size that make sense for the hardware you have.
          </p>
        </section>

        <section className="readme-section">
          <h2>## A few quick questions</h2>
          <h3>Do I need to know machine learning?</h3>
          <p>Nope. Being curious and willing to experiment is enough to get started.</p>
          <h3>Does it have to be a language model?</h3>
          <p>No. Small neural networks, classifiers, and other specialized models are all fair game.</p>
          <h3>Can I use an existing model?</h3>
          <p>Yep. Fine-tuning or otherwise specializing an existing model is one of the two project paths.</p>
          <h3>Can I start with something ridiculously simple?</h3>
          <p>Please do. A tiny first experiment is much better than a huge idea you never get around to building.</p>
        </section>

        <p className="readme-end">
          That's the gist. Program details, eligibility, review rules, and store
          availability are subject to final confirmation. <Link href="/">Ready to RSVP? Let's go →</Link>
        </p>
      </article>

      <footer className="site-footer">
        <span>made for curious people.</span>
        <a href="https://hackclub.com/" target="_blank" rel="noreferrer">Hack Club</a>
      </footer>
    </main>
  )
}
