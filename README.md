# Yafet Demeke — Cybersecurity Portfolio

React + Vite + Tailwind portfolio site.

## What changed in this update

- **Split into files.** `Portfolio.jsx` used to hold the entire site. It's now
  organized as:
  - `src/theme.js` — colors/fonts
  - `src/data.js` — nav, skills, tools, projects, timeline content (edit this to update your info)
  - `src/hooks/useReveal.js` — scroll-into-view detection
  - `src/components/` — small reusable pieces (Header, Footer, Reveal, SkillBar, etc.)
  - `src/sections/` — one file per page section: `Hero.jsx`, `About.jsx`, `Skills.jsx`, `Projects.jsx`, `Experience.jsx`, `Contact.jsx`
  - `src/Portfolio.jsx` — now just assembles the sections
- **Animations.** A reusable `<Reveal>` wrapper fades + slides content up as it
  scrolls into view (used across About, Skills, Projects, Experience, Contact).
  Plus: a floating/scanline effect on the terminal, staggered skill-chip
  entrance, an animated nav underline, and a hero fade-in on load.
- **HTML / CSS / JS added** to the Skills and Toolkit lists in `src/data.js`.
- **Contact form wired to Gmail.** The Contact section now has a real form
  (name/email/message) that POSTs to `/api/contact`, a Vercel serverless
  function that emails the submission straight to your Gmail using
  Nodemailer. The old mailto/GitHub/LinkedIn buttons are still there too.

## Contact form setup (required before the form will work)

The form needs a Gmail **App Password** — not your normal Gmail password.
Google blocks regular password logins from apps like this.

1. Turn on 2-Step Verification on your Google account, if it isn't already:
   https://myaccount.google.com/security
2. Go to https://myaccount.google.com/apppasswords
3. Create an app password (name it anything, e.g. "portfolio-site"). Google
   gives you a 16-character password — copy it.
4. In your Vercel project: **Settings → Environment Variables**, add:
   - `GMAIL_USER` = your Gmail address (e.g. `JaphethD299@gmail.com`)
   - `GMAIL_APP_PASSWORD` = the 16-character app password from step 3
5. Redeploy. That's it — submissions on `/contact` will land in that Gmail inbox,
   with "reply-to" set to whoever filled out the form.

For local testing, copy `.env.example` to `.env.local` and fill in the same
two values, then `vercel dev` (the plain `vite` dev server doesn't run
`/api` functions — only Vercel's dev server or a deployed instance does).

## Development

```bash
npm install
npm run dev       # local dev (UI only — /api routes need `vercel dev`)
npm run build      # production build
```
