# Prompted

**Train it. Teach it. Ship it.**

An AI-focused Hack Club YSWS concept. Participants build tiny, specialized AI models from scratch or train existing models, track eligible work, and earn 5 tokens for each approved hour.

## Website

The landing page is built with Next.js and the official Hack Club Design System (Theme v2).

### Design references

- [Hack Club Design System](https://design.hackclub.com/)
- [Bashed Demo](https://github.com/hackclub/bashed-demo)
- [Voyage](https://github.com/hackclub/voyage)
- [TTY](https://github.com/hackclub/tty)

These projects informed the page's product storytelling, responsive composition, visual details, and clarity. Their designs and source code have not been copied.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- The navigation, buttons, email signup, callout, headings, layout sections, and footer use Hack Club Theme v2 web components.
- The email signup redirects to https://hackclub.rsvp/prompted and forwards the entered address as an `email` query parameter.
- Program operations, review rules, and store inventory are intentionally described as subject to final confirmation where details are not yet settled.
