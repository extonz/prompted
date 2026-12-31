# Prompted UI notes

Prompted is a Hack Club YSWS, not a generic SaaS dashboard. The interface should feel like a small, thoughtful tool made by people who build things.

## Visual direction

- Use the Hack Club Design System and `@hackclub/theme` as the foundation.
- Use the official Hack Club red (`#ec3750`) as the primary action and accent. Supporting colors stay restrained: near-black surfaces, warm off-white text, and neutral greys.
- Never introduce violet/purple as a brand color.
- Use Phantom Sans for product UI, following Hack Club's brand guidance.
- Keep the layout editorial and direct: strong type, clear hierarchy, whitespace, thin dividers, and lists.
- Use cards only when a distinct surface is genuinely useful. Avoid floating-card grids and ornamental dashboard widgets.
- No decorative stock imagery, emoji decoration, fake charts, placeholder metrics, or pretend activity.
- Keep the Hack Club navigation and footer components. Make every visible link and control do something real.
- Mobile is a first-class layout, not a compressed desktop page.

## Voice

Write in casual, clear English. Sound like a friendly maker, not a company help centre. Small bits of personality are welcome ("uh oh", "welp", "YOOO", "rn", "lil"), but don't force slang into every sentence. Be clear about important actions, review decisions, eligibility, and program rules.

## Participant workspace

The project is the centre of the experience. Makers can create a project, edit its details while it is a draft or needs changes, publish build updates, see real review notes, and ship it for review. Every count and status comes from the database. Empty states explain what to do next without inventing example projects.

## Review desk

The review desk reads the real submission queue. Reviewers should be able to inspect the project description, repository, demo, build updates, and project history before making a decision. Assignments and decisions must be persisted. Feedback should be specific and useful to the maker.

## Reference patterns

- **Hack Club Theme / Design System:** component primitives, navigation, footer, typography, and shared design tokens.
- **Voyage:** project-first detail views, progress/devlog history, reusable review context, and an operational review queue. Adapt the patterns; do not copy Voyage's visual theme or its program-specific systems.
- **TTY:** restraint, direct hierarchy, and minimal UI chrome.
- **Bashed:** careful interaction states and clear feedback.

## Data integrity

Never seed fake participant records, submissions, hours, rewards, review outcomes, or analytics. If a data source or integration is not configured, say so plainly in the UI. Reward rates, time tracking, and store rules remain provisional until the program confirms them.
