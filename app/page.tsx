import Link from 'next/link'
import { EmailSignup } from './email-signup'

export default function Home() {
  return (
    <main className="rsvp-page">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="nav-wordmark" href="/">Prompted</a>
        <a href="/learn">What's this?</a>
        <a href="#join">I'm in</a>
      </hc-nav>

      <section className="rsvp-main" aria-labelledby="page-title">
        <p className="eyebrow">A HACK CLUB YSWS</p>
        <h1 id="page-title">Prompted</h1>
        <h2 className="rsvp-subtitle">Build a tiny AI model. Make it do your thing.</h2>
        <p className="intro">
          Got an idea for a model? Build one from scratch or fine-tune an existing
          one. Keep it small, make it useful, and figure out how this AI stuff
          actually works along the way.
        </p>

        <EmailSignup />

        <p className="learn-link">
          <Link href="/learn">Okay, but how does it work? <span aria-hidden="true">→</span></Link>
        </p>
      </section>

      <hc-footer logo-href="/">
        <a slot="logo" className="footer-wordmark" href="/">Prompted</a>
        <span slot="about">A Hack Club YSWS for making small AI models that do cool, useful stuff.</span>
        <span slot="social"></span>
        <span slot="legal">Made with Hack Club.</span>
        <hc-footer-column heading="Take a look">
          <a href="/learn">How it works</a>
          <a href="#join">RSVP</a>
        </hc-footer-column>
      </hc-footer>
    </main>
  )
}
