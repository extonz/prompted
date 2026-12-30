import Link from 'next/link'

export const metadata = {
  title: 'About Prompted',
  description: 'The lowdown on Prompted, a Hack Club YSWS for building small AI models.'
}

export default function LearnPage() {
  return (
    <main className="learn-page">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="nav-wordmark" href="/">Prompted</a>
        <a href="/">Home</a>
        <a href="/#join">RSVP</a>
      </hc-nav>

      <article className="learn-content">
        <Link className="back-link" href="/">← Back home</Link>
        <p className="eyebrow">THE LOWDOWN</p>
        <h1>So, what's Prompted?</h1>
        <p className="learn-lead">
          Prompted is a Hack Club YSWS where you build a small AI model of your own.
          Pick a task, teach a model to handle it, test what happens, and keep
          tweaking until it works. No giant AI required.
        </p>

        <section className="readme-section">
          <h2>The whole idea</h2>
          <p>
            Start with one specific thing you want your model to do. Maybe it sorts
            stuff into categories, spots patterns, or answers a very particular
            kind of question. Give it examples, train it, see where it messes up,
            then make it better.
          </p>
          <p>
            You're here to learn how models actually learn by building something
            real. You don't need to make the next ChatGPT. Small and focused is
            totally the point.
          </p>
        </section>

        <section className="readme-section">
          <h2>Pick your path</h2>
          <h3>Build from scratch</h3>
          <p>
            Start with a blank slate and make a small model for your task. Choose
            an approach, put together some training examples, train it, and check
            how well it does.
          </p>
          <h3>Fine-tune an existing model</h3>
          <p>
            Got a model that's already close to what you need? Give it a more
            specific job. Prepare a focused dataset, fine-tune it, and compare
            what it could do before and after.
          </p>
          <p>Either route works. Pick the one that fits your idea best.</p>
        </section>

        <section className="readme-section">
          <h2>How it works</h2>
          <ol>
            <li>Come up with an idea and start building your model.</li>
            <li>Track the time you spend working on your project.</li>
            <li>Send in your project and tracked hours for review.</li>
            <li>Get tokens for approved hours and spend them in the Prompted Store.</li>
          </ol>
          <p>
            The proposed rate is <strong>5 tokens per approved hour</strong>.
            So, 10 approved hours would get you 50 tokens.
          </p>
          <p>
            Hours aren't auto-approved, though. Your submission needs to show
            actual work and progress on your Prompted project.
          </p>
        </section>

        <section className="readme-section">
          <h2>Tracking your time</h2>
          <p>
            Kairos is our preferred time tracker, but Hackatime can also be used.
            We'll share the full rules for eligible work and reviews before the
            program kicks off.
          </p>
          <p>
            That can include building your model, preparing data, training,
            testing, debugging, and writing down what you learned.
          </p>
        </section>

        <section className="readme-section">
          <h2>What's in the Store?</h2>
          <p>
            Tokens are meant to help you keep building. The plan is to have things
            like:
          </p>
          <ul>
            <li>AI subscriptions and software.</li>
            <li>Hardware, like tablets and Framework laptops.</li>
            <li>Grants for cool projects.</li>
          </ul>
          <p>
            The catalogue, availability, and token prices are still being figured
            out. We'll post the confirmed details before the program starts.
          </p>
        </section>

        <section className="readme-section">
          <h2>Do I need a monster PC?</h2>
          <p>
            Nope. Start small and work with the hardware you've got. Depending on
            your model and task, plenty of experiments can run on a regular
            computer.
          </p>
        </section>

        <section className="readme-section">
          <h2>Quick questions</h2>
          <h3>Do I need to know machine learning already?</h3>
          <p>Nope. Learn the basics as you build. That's the fun part.</p>
          <h3>Does it have to be a language model?</h3>
          <p>Not at all. Classifiers, small neural networks, and other specialized models are welcome too.</p>
          <h3>Can I use a model that already exists?</h3>
          <p>Yep. Fine-tuning or specializing an existing model is one of the ways to take part.</p>
          <h3>Can I keep my first project simple?</h3>
          <p>Please do. A small project that works is a great place to start.</p>
        </section>

        <p className="readme-end">
          Eligibility, review rules, rewards, and Store details still need final
          confirmation. <Link href="/#join">Sounds good? RSVP here →</Link>
        </p>
      </article>

      <hc-footer logo-href="/">
        <a slot="logo" className="footer-wordmark" href="/">Prompted</a>
        <span slot="about">A Hack Club YSWS for making small AI models that do cool, useful stuff.</span>
        <span slot="social"></span>
        <span slot="legal">Made with Hack Club.</span>
        <hc-footer-column heading="Take a look">
          <a href="/">Home</a>
          <a href="/#join">RSVP</a>
        </hc-footer-column>
      </hc-footer>
    </main>
  )
}
