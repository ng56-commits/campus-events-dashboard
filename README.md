# Campus Board — Frontend Skeleton

Full page skeleton for the campus club events dashboard, running on mock data.
No backend wired up yet — that's next, once the schema is ready.

## Run it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## What's in here

- **`/`** — Landing page (hero + upcoming preview)
- **`/events`** — Full event board, filterable by category
- **`/events/:id`** — Event detail (registration for upcoming, winners for past)
- **`/calendar`** — Month calendar view with clash detection (days with 2+ events flagged)
- **`/past-events`** — Hall of Fame archive with winners
- **`/clubs/:id`** — Club profile page
- **`/club-dashboard`** — Event posting form + management list (hardcoded to Coding Club for the demo)
- **`/login`** — Login screen (UI only, no auth wired up)
- **`/admin`** — Institute-wide analytics overview

## Design system

- **Fonts:** Space Grotesk (display), Inter (body), IBM Plex Mono (dates/labels/data)
- **Palette:** ink navy background (`#12141C`), signal yellow accent (`#F5D90A`), per-category
  accent colors defined in `tailwind.config.js` under `theme.colors.cat`
- **Signature element:** events render as ticket stubs — a dashed perforation separates the
  event info from a torn-off date stub, echoing a corkboard/notice-tape motif for the whole app

## Mock data

Everything lives in `src/data/mockData.js` — `clubs`, `events`, `categories`. The shape is a
rough guess at the real schema (club, event, registrations count, winners array). Swap this file
out for real Supabase queries once Saita's schema is in; component props were kept close to this
shape on purpose to minimize rewiring later.

## Not done yet (on purpose)

- No auth / Supabase wiring
- No real registration flow (button is a no-op)
- `/club-dashboard` is hardcoded to one club — needs real auth to know who's logged in
- No notifications/reminders
- No image uploads for event posters

## Tech stack

React + Vite, React Router, Tailwind CSS. See project chat history for the full stack decision
(Supabase for auth/DB, Vercel/Netlify for hosting).
