# Prompted platform setup

This branch introduces the first persistent platform foundation. The UI is backed by server routes and Supabase; it is not ready for public launch until the external credentials and migration below are configured.

## 1. Create a dedicated Supabase project

Do not reuse the existing `secret-shippers` project. Prompted needs its own database and access boundary.

In Supabase:
1. Create a project named `prompted` in the organization you choose.
2. Wait until the project is healthy.
3. Apply `supabase/migrations/20261231000000_prompted_platform.sql`.
4. Copy the project URL and the server-side service role key.\n\nThe dedicated Prompted project is already provisioned in EU West (Ireland), and both the platform foundation and foreign-key index migrations have been applied.

Add these variables to Vercel Preview and Production:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `AUTH_SECRET` (at least 32 random characters)

The service role key is server-only. Never prefix it with `NEXT_PUBLIC_`, never put it in a client component, and never commit its value.

The migration creates profiles, projects, devlogs, activity events, reviewer assignments and review decisions. RLS is enabled and browser roles receive no table privileges. Server routes verify the signed Hack Club session and the database role before using the service role.

## 2. Register Hack Club Auth

Create an OAuth application in [Hack Club Auth Developer Apps](https://auth.hackclub.com/developer/apps).

- Preview redirect URI: `https://prompted-git-feat-real-platform-foundation-extonzs-projects.vercel.app/auth/hackclub/callback`\n- Production redirect URI: use the final production hostname plus `/auth/hackclub/callback`
- Scopes: `openid profile email verification_status`
- Grant type: authorization code

Add these Vercel variables:

- `HACKCLUB_CLIENT_ID`
- `HACKCLUB_CLIENT_SECRET`
- `HACKCLUB_REDIRECT_URI`

The callback checks OAuth state, exchanges the code on the server, fetches `/api/v1/me`, and stores the Hack Club identity ID in Prompted's profile table. The app keeps its own short-lived signed, HTTP-only session cookie; it does not store the Hack Club access token.

For the first administrator, add the Hack Club identity ID to `PROMPTED_ADMIN_HCA_IDS` (comma-separated if there is more than one). On the next sign-in, that profile receives the admin role. Reviewers can be assigned the reviewer role by an administrator.

## 3. What works after setup

- Hack Club sign-in and Prompted profile creation.
- Participant project drafts stored in Supabase.
- Devlogs stored against their owning project.
- Project submission from the participant workspace (requires a repository URL).
- A real staff queue with participant identity, project links and devlog evidence.
- Persistent reviewer assignment and status transition.
- Review decisions and notes saved together with an activity event.
- Server-side ownership and staff-role checks.

## 4. Deliberately not enabled yet

- **Hackatime/Kairos time totals:** no hours are fabricated or displayed. A separate Hackatime OAuth app and the Prompted/Kairos program API credentials are required before the platform can fetch participant time. Kairos should be the source of truth if the program uses its combined time data.
- **Credits/rewards:** no tokens are minted when a reviewer approves a project. The conversion rate, eligible time window, AI-time weighting, reship rules and reward policy need explicit program decisions first.
- **File uploads and screenshots:** the first schema stores text and URLs only. Add controlled Supabase Storage uploads once accepted evidence types and size limits are agreed.
- **Reviewer notifications:** assignments and decisions persist, but email/Slack notifications are not configured.

## 5. Smoke test

1. Sign in with a Hack Club account at `/app`.
2. Create a project and add a real repository URL.
3. Add a devlog.
4. Send it to review.
5. Sign in as an identity configured in `PROMPTED_ADMIN_HCA_IDS`.
6. Open `/admin`, inspect the submission and devlogs, assign a reviewer, and record a decision.
7. Confirm the participant dashboard shows the updated status.

The preview branch builds without Hack Club OAuth credentials, but sign-in and the protected admin area cannot work until `HACKCLUB_CLIENT_ID`, `HACKCLUB_CLIENT_SECRET`, and `PROMPTED_ADMIN_HCA_IDS` are set. `AUTH_SECRET` and the preview callback URL are already configured in Vercel.\n\nNo sample participants, projects, hours, rewards or review outcomes are seeded. The database starts empty and every visible count comes from real records.
