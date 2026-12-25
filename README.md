# Kaium Al Limon · Portfolio

Personal portfolio of Kaium Al Limon, live at
[kaiumallimon.vercel.app](https://kaiumallimon.vercel.app).

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, Radix UI primitives, Framer Motion, GSAP
- **Database:** MongoDB via Mongoose (site settings, projects, experiences,
  skills, education, achievements, contact messages). Static fallback data in
  `lib/data-service.ts` is used when MongoDB is unreachable or unconfigured.
- **Email:** Nodemailer (SMTP) for contact-form notifications
- **Rate limiting:** Upstash Redis REST (optional; see below)
- **GitHub data:** REST + GraphQL APIs for stats and contribution calendar,
  with a cached fallback in `lib/github-contributions-cache.json`
- **Deployment:** Vercel

There is no admin panel and no Supabase backend in the current code. The
`lib/supabase/` modules are zero-dependency stubs kept from an earlier
migration; every query resolves empty and real data comes from MongoDB or the
static fallback.

## Pages

- `/` — hero, GitHub telemetry, about, stats, skills, education, experience,
  projects, thesis, recognition, contact call-to-action
- `/projects` — project archive with search and pagination
- `/projects/[id]` — project detail with gallery, GitHub stats and README
- `/contact` — plain contact form (name, email, subject, message)
- `/thesis` — thesis overview

## Contact form

`POST /api/contact` validates input server-side, applies a honeypot and rate
limiting (5 messages/hour/IP), then saves to MongoDB and/or emails via SMTP.
It reports success only if at least one of those succeeds.

Rate limiting uses Upstash Redis when `UPSTASH_REDIS_REST_URL` and
`UPSTASH_REDIS_REST_TOKEN` are set, which persists across serverless
instances. Without them it falls back to a best-effort in-memory counter that
does not persist across instances or cold starts.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

The site runs without any environment variables using static fallback data;
the contact form then reports an error instead of pretending to send.

## Environment variables

See `.env.example` for the full list (names only). Key ones:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Contact email delivery |
| `CONTACT_NOTIFICATION_EMAIL` | Inbox for contact messages (defaults to `SMTP_USER`) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shared contact rate limiting |
| `GITHUB_TOKEN` / `GITHUB_FINE_GRAINED_TOKEN` | GitHub stats/contributions (optional, raises rate limits) |
| `GITHUB_USERNAME` | GitHub username override |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap and Open Graph |

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint
npm test        # unit tests (node:test)
npx tsc --noEmit
```

## Project structure

```
app/                  Routes (home, projects, contact, thesis, API)
components/monochrome Live UI sections
components/           Shared, legacy and utility components
lib/                  Data service, GitHub integration, contact logic, models
data/                 Static education/experience/stack data
public/               Images and documents
```
