import { EmailSignup } from './email-signup'

export default function Home() {
  return (
    <main className="rsvp-page">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Prompted home">prompted<span>.</span></a>
        <span className="header-note">a Hack Club YSWS</span>
      </header>

      <section className="rsvp-main" aria-labelledby="page-title">
        <p className="eyebrow">Y000, LET'S MAKE SOMETHING</p>
        <h1 id="page-title">Teach a machine <span>something new.</span></h1>
        <p className="intro">
          Build a tiny AI, teach it a very specific thing, and see what happens.
          From-scratch models or fine-tuning — your call. No big-brain experience needed.
        </p>

        <EmailSignup />

        <p className="tiny-note">uh oh, curious already? you're in the right place.</p>
      </section>

      <footer className="site-footer">
        <span>made for curious people.</span>
        <a href="https://hackclub.com/" target="_blank" rel="noreferrer">Hack Club</a>
      </footer>
    </main>
  )
}
