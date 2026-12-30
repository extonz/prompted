import Link from 'next/link'
import { README_SECTIONS } from './sections'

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

        {README_SECTIONS.map((section) => (
          <section className="readme-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.blocks.map((block, index) => {
              if (block.type === 'paragraph') {
                return <p key={index}>{block.text}</p>
              }

              if (block.type === 'subheading') {
                return <h3 key={index}>{block.text}</h3>
              }

              const ListTag = block.ordered ? 'ol' : 'ul'
              return (
                <ListTag key={index}>
                  {block.items.map((item) => <li key={item}>{item}</li>)}
                </ListTag>
              )
            })}
          </section>
        ))}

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
