import Link from 'next/link'
import { EmailSignup } from './email-signup'

export default function Home() {
  return (
    <main className="rsvp-page">
      <hc-nav sticky>
        <a slot="logo" className="nav-wordmark" href="/">Prompted</a>
        <a href="/learn">About the project</a>
        <a href="#join">RSVP</a>
      </hc-nav>

      <section className="rsvp-main" aria-labelledby="page-title">
        <p className="eyebrow">A HACK CLUB YSWS</p>
        <h1 id="page-title">Prompted</h1>
        <h2 className="rsvp-subtitle">Build an AI that does one thing well.</h2>
        <p className="intro">
          Learn how AI models work by building and training one of your own.
          Start from scratch or fine-tune an existing model, then keep improving it
          through small experiments.
        </p>

        <EmailSignup />

        <p className="learn-link"><Link href="/learn">Learn more about Prompted <span aria-hidden="true">→</span></Link></p>
      </section>

      <hc-footer logo-href="/">
        <a slot="logo" className="footer-wordmark" href="/">Prompted</a>
        <span slot="about">A Hack Club YSWS about building and training small AI models.</span>
        <span slot="social"></span>
        <span slot="legal">Made with Hack Club.</span>
      </hc-footer>
    </main>
  )
}
