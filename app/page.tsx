import Link from 'next/link'
import { EmailSignup } from './email-signup'

export default function Home() {
  return (
    <main className="rsvp-page">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="nav-wordmark" href="/">Prompted</a>
        <a href="/learn">About</a>
        <a href="#join">RSVP</a>
      </hc-nav>

      <section className="rsvp-main" aria-labelledby="page-title">
        <p className="eyebrow">A HACK CLUB YSWS</p>
        <h1 id="page-title">Prompted</h1>
        <h2 className="rsvp-subtitle">Build an AI model of your own.</h2>
        <p className="intro">
          Learn how machine learning works by training a small model for a task
          you care about. Start from scratch or fine-tune an existing model.
        </p>

        <EmailSignup />

        <p className="learn-link">
          <Link href="/learn">Learn more about the project <span aria-hidden="true">→</span></Link>
        </p>
      </section>

      <hc-footer logo-href="/">
        <a slot="logo" className="footer-wordmark" href="/">Prompted</a>
        <span slot="about">A Hack Club YSWS about building and training small AI models.</span>
        <span slot="social"></span>
        <span slot="legal">Made with Hack Club.</span>
        <hc-footer-column heading="Explore">
          <a href="/learn">About Prompted</a>
          <a href="#join">RSVP</a>
        </hc-footer-column>
      </hc-footer>
    </main>
  )
}
