import Link from 'next/link'

export const metadata = {
  title: 'About Prompted',
  description: 'Learn what Prompted is and how the Hack Club YSWS works.'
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
        <Link className="back-link" href="/">← Back to RSVP</Link>
        <p className="eyebrow">ABOUT THE PROJECT</p>
        <h1>What is Prompted?</h1>
        <p className="learn-lead">
          Prompted is a Hack Club YSWS where you learn about machine learning by
          building a small AI model of your own. Choose a focused task, train a
          model to do it, and improve it as you go.
        </p>

        <section className="readme-section">
          <h2>The idea</h2>
          <p>
            Start with a simple task. Your model could sort items into categories,
            recognize a pattern, or answer a specific kind of question. Prepare
            examples, train it, test the results, and make improvements.
          </p>
          <p>
            The goal is to understand how models learn through a practical project.
            You do not need to build a large or complicated AI system.
          </p>
        </section>

        <section className="readme-section">
          <h2>Choose how to build</h2>
          <h3>Build a model from scratch</h3>
          <p>
            Create a small model for a specific task. Choose an approach, prepare
            training examples, train the model, and evaluate how well it works.
          </p>
          <h3>Fine-tune an existing model</h3>
          <p>
            Start with a model that already exists and specialize it for your
            project. Prepare a focused dataset, fine-tune the model, and compare
            its results before and after training.
          </p>
          <p>Both approaches are valid. Choose the one that best fits your idea.</p>
        </section>

        <section className="readme-section">
          <h2>How the YSWS works</h2>
          <ol>
            <li>Choose an idea and start working on your AI project.</li>
            <li>Track the time you spend on eligible project work.</li>
            <li>Submit your project and tracked time for review.</li>
            <li>Receive tokens for approved hours and use them in the Prompted Store.</li>
          </ol>
          <p>
            The proposed reward rate is <strong>5 tokens per approved hour</strong>.
            For example, 10 approved hours would earn 50 tokens.
          </p>
          <p>
            Tracked time is reviewed and is not automatically approved. Submissions
            should show genuine progress on your Prompted project.
          </p>
        </section>

        <section className="readme-section">
          <h2>Time tracking</h2>
          <p>
            Kairos is the preferred time tracker. Hackatime can also be used.
            More information about eligible activities and the review process will
            be published before the program opens.
          </p>
          <p>
            Eligible work may include building your model, preparing data, training,
            testing, debugging, and documenting your experiments.
          </p>
        </section>

        <section className="readme-section">
          <h2>The Prompted Store</h2>
          <p>Tokens are intended to be used for resources that help you continue building, including:</p>
          <ul>
            <li>AI subscriptions and software.</li>
            <li>Hardware, such as tablets and Framework laptops.</li>
            <li>Project grants.</li>
          </ul>
          <p>
            The catalogue, availability, and token prices are still being finalized.
            Confirmed details will be published before the program begins.
          </p>
        </section>

        <section className="readme-section">
          <h2>Do I need powerful hardware?</h2>
          <p>
            No. Projects should start small and match the hardware available to you.
            Many experiments can run on an ordinary computer, depending on the model
            and task you choose.
          </p>
        </section>

        <section className="readme-section">
          <h2>Frequently asked questions</h2>
          <h3>Do I need previous machine learning experience?</h3>
          <p>No. You can learn the concepts as you work on your project.</p>
          <h3>Does my project need to use a language model?</h3>
          <p>No. Classifiers, small neural networks, and other specialized models are also suitable.</p>
          <h3>Can I use an existing model?</h3>
          <p>Yes. Fine-tuning or specializing an existing model is one of the project paths.</p>
          <h3>Can my first project be simple?</h3>
          <p>Yes. A focused project is a good way to learn and demonstrate what you have built.</p>
        </section>

        <p className="readme-end">
          Program details, eligibility, review rules, and store availability are
          subject to final confirmation. <Link href="/#join">RSVP for Prompted →</Link>
        </p>
      </article>

      <hc-footer logo-href="/">
        <a slot="logo" className="footer-wordmark" href="/">Prompted</a>
        <span slot="about">A Hack Club YSWS about building and training small AI models.</span>
        <span slot="social"></span>
        <span slot="legal">Made with Hack Club.</span>
        <hc-footer-column heading="Explore">
          <a href="/">Home</a>
          <a href="/#join">RSVP</a>
        </hc-footer-column>
      </hc-footer>
    </main>
  )
}
