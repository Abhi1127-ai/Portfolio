# Portfolio — Abhishek Kumar

💼 Personal portfolio website designed to showcase my projects, professional experience, and technical skills.

## Pages
- `/` — Home (name, photo, tagline, Hire Me / My Works buttons)
- `/about` — About (bio, personal details, project count, Download CV)
- `/resume` — Resume preview + download
- `/skills` — Skill bars grouped by category
- `/projects` — Total project count + up to 4 featured projects
- `/projects/[id]` — Full project detail (description, features, project link)
- `/achievements` — Image + short description grid
- `/contact` — Phone, email, LinkedIn, GitHub
- `/admin/login` — Admin sign in (not linked in the nav on purpose)
- `/admin/dashboard` — Edit profile, resume, skills, projects, achievements

## First-time setup

```bash
npm install
```

Edit `.env.local` (already created for you) and set your own values:

```
ADMIN_PASSWORD=changeme123      # change this before sharing your link publicly
SESSION_SECRET=<already generated for you>
```

Then run it locally:

```bash
npm run dev
```

Visit http://localhost:3000 for the site and http://localhost:3000/admin/login
to sign in and add your real photo, resume, skills, projects and achievements.

## Editing content
Everything is editable from `/admin/dashboard` after logging in — no code changes
needed for day-to-day updates (resume PDF, skills, projects, achievements, contact
info, photo). The pre-filled skills/projects are just starter content pulled from
what you'd told me about (Aivice, AISH, Job Finder Bot) — replace or edit them from
the admin panel.

## Changing the look
- Colors and fonts are defined once in `app/globals.css` under `@theme inline`
  (`--color-accent`, `--color-bg`, `--color-surface`, etc.) — change them there and
  they apply everywhere.
- Nav items live in `components/Navbar.js`.

##  Important: where you deploy this matters

This project saves uploads and edits by **writing files to disk** (`/data` and
`/public/uploads`). That works perfectly:
- running on your own machine,
- or deployed to a host with a persistent, writable filesystem — e.g. **Railway**,
  **Render**, **Fly.io**, or a basic VPS.

It will **not** persist changes on serverless hosts like **Vercel** or **Netlify**,
because their filesystem is read-only/ephemeral outside of a request — any resume
you upload there would disappear on the next deploy or cold start. If you want to
deploy to Vercel later, say so and I'll swap the JSON/file storage for a small
managed database + blob storage (e.g. Vercel Postgres + Vercel Blob, or Supabase) —
everything else in the app stays the same.

## Security note
The admin panel uses a single shared password (`ADMIN_PASSWORD`) and a signed,
httpOnly session cookie — no third-party auth needed since it's just for you. Keep
`.env.local` out of version control (it already is, via `.gitignore`) and don't
commit your real password/secret.
