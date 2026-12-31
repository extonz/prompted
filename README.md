# Prompted

**Train it. Teach it. Ship it.**

An AI-focused Hack Club YSWS: build a small, specialised AI model, test it, document what you learn and share the result.

## Product

- The public landing page and RSVP remain separate from the participant platform.
- `/app` is the participant workspace: Hack Club sign-in, project drafts, devlogs and project submission.
- `/admin` is the staff review queue: real submissions, reviewer assignments, evidence and recorded decisions.
- The application stores project data in Supabase. It does not seed fake participants, submissions or hours.
- Rewards and time eligibility are deliberately not calculated yet. The program rules and the time-tracking integration must be confirmed before credits can be issued.

## Design references

- [Hack Club Design System](https://design.hackclub.com/)
- [Bashed Demo](https://github.com/hackclub/bashed-demo)
- [Voyage](https://github.com/hackclub/voyage)
- [TTY](https://github.com/hackclub/tty)

Voyage informed the project lifecycle, devlog evidence, review queue, reviewer assignments and event history. Its Rails implementation is a reference for behaviour; Prompted keeps its own Next.js architecture.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Required services

1. **Supabase:** create a dedicated project for Prompted and apply `supabase/migrations/20261231000000_prompted_platform.sql`.
2. **Hack Club Auth:** register an OAuth app with callback `https://YOUR_DOMAIN/auth/hackclub/callback` and scopes `openid profile email verification_status`.
3. **Vercel:** add the server-only environment variables from `.env.example` to the Preview and Production environments.
4. **Staff access:** add the Hack Club identity IDs of initial administrators to `PROMPTED_ADMIN_HCA_IDS`. Reviewer roles can then be granted in the database by an administrator.

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `HACKCLUB_CLIENT_SECRET` or `AUTH_SECRET) in browser code or `NEXT_PUBLIC_*` variables.

See [docs/platform-setup.md](docs/platform-setup.md) for the setup sequence and current integration boundaries.
