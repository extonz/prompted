import Link from 'next/link'
import { EmailSignup } from './email-signup'

export default function Home() {
  return (
    <main className="rsvp-page">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Prompted home">prompted<span>.</span></a>
        <span className="header-note">a Hack Club YSWS</span>
      </header>

      <section className="rsvp-main" aria-labelledby="page-title">
        <p className="eyebrow">Y000, YOU FOUND US</p>
        <h1 id="page-title">Teach a machine <span>something new.</span></h1>
        <p className="intro">
          Build a tiny AI that does one thing really well. Start from scratch or
          teach an existing model a new trick. Small experiments absolutely count.
        </p>

        <EmailSignup />

        <p className="learn-link"><Link href="/learn">Learn more <span aria-hidden="true">→</span></Link></p>
      </section>

      <footer className="site-footer">
        <span>made for curious people.</span>
        <a href="https://hackclub.com/" target="_blank" rel="noreferrer">Hack Club</a>
      </footer>
    </main>
  )
}
