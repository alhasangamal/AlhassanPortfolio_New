<p align="center">
  <img src="public/logo/lockup-light-bg.svg" alt="Alhassan Gamal" height="64" />
</p>

<h1 align="center">Alhassan Gamal — Portfolio</h1>

<p align="center">
  Data Scientist &amp; Analytics Lead · Power BI · Python · Machine Learning · Corporate Training
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-1d4ed8?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-1d4ed8?logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-1d4ed8?logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3-1d4ed8?logo=tailwindcss&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-0b1f44?logo=vercel&logoColor=white" />
</p>

A bilingual (English / Arabic with full right-to-left layout) personal portfolio. It opens with an interactive "laptop dive" intro, then walks through experience, case studies, training work and a contact form. A built-in assistant answers visitors' questions using only what is on the site.

---

## Highlights

| | |
|---|---|
| **Laptop-dive intro** | Scroll, swipe or use the arrow keys to zoom into the laptop and flip through case studies. Skippable, keyboard-accessible and calm under `prefers-reduced-motion`. |
| **One data file** | Every word on the site comes from [`src/data/profile.ts`](src/data/profile.ts), in English and Arabic. Edit it once and every section and the assistant update together. |
| **Site assistant** | "Ask about Alhassan" answers questions about experience, skills, projects, training and contact details in both languages, straight from the site data. Live Claude answers can be switched on later (see below). |
| **Working contact form** | Messages arrive as a normal email in the inbox, with the sender set as reply-to. No account or API key needed. |
| **Bilingual + themes** | English / Arabic switch with RTL layout, and a white-to-blue light theme plus a navy dark theme. |
| **Motion** | Scroll reveals, word slides, image curtains and a marquee, all built on CSS and the Web Animations API. No animation library. |

## Sections

`Intro` · `Overview` · `About` · `Experience` · `Case studies` · `Teaching` · `Toolkit` · `Notes` · `Contact`

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

Checks before pushing:

```bash
npm run typecheck && npm run lint && npm run build
```

## Editing content

| What | Where |
|---|---|
| Jobs, training, projects, skills, certificates, posts | `src/data/profile.ts` |
| Interface labels (buttons, headings) in both languages | `src/i18n.tsx` |
| Images | `public/img/` (`portrait*.{jpg,webp}`, `work/`, `teaching/`) |
| Logo and favicon | `public/logo/`, `public/favicon.svg` (drawn by `python scripts/build-logo.py`, no font files needed) |
| Loading screen | inline in `index.html` (`#loader`); the hero lifts it once fonts and the portrait are ready |
| Colours, radius, fonts | CSS variables at the top of `src/index.css`; hero colours in `src/components/dive.css` |

Headline numbers (years of experience, employers, projects) are calculated from the data, so they never go stale.

## Site assistant

- By default the assistant runs **in the visitor's browser**: no server, no API key, no cost per question. A small text classifier ([`src/lib/assistant/model.ts`](src/lib/assistant/model.ts)) works out what is being asked in English, Arabic or Egyptian Arabic, `entities.ts` finds the job, project or tool it is about, and the reply is written from `profile.ts` and `resume.ts` only, so it does not invent facts. It remembers the last topic for follow-up questions and never quotes prices.
- New projects and jobs in `profile.ts` are picked up automatically. If it misunderstands a question, add a similar line to [`src/lib/assistant/examples.ts`](src/lib/assistant/examples.ts).
- `npm run test:assistant` checks it against 227 visitor questions.
- **Optional live AI.** To have Claude write the answers, set these in Vercel → Project → Settings → Environment Variables, then redeploy:
  - `VITE_ASSISTANT_LIVE=true`
  - `ANTHROPIC_API_KEY=…`
  - `ANTHROPIC_MODEL=claude-haiku-5-5` (optional; cheaper)

  The serverless endpoint is [`api/chat.ts`](api/chat.ts) → [`server/chat.ts`](server/chat.ts). It is grounded in the whole portfolio, rate-limited, and falls back to site-data answers automatically if the API is unavailable.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which delivers each message as a regular email to the address in `profile.ts`. Set `VITE_CONTACT_EMAIL` to use a different inbox.

> **One-time step:** the first message sent from the live site triggers an **"Activate form"** email from FormSubmit. Click the link in it once; every message after that arrives normally. If sending ever fails, visitors are shown the email address to write to directly.

A hidden honeypot field filters out simple bots.

## Deploy (Vercel)

1. Import this repository in Vercel (framework preset **Vite**; build `npm run build`, output `dist`).
2. Optionally add the environment variables above.
   The link preview image (`public/og.jpg`) is made absolute at build time from Vercel's production domain, or from `VITE_SITE_URL` if you set it (for a custom domain).
3. Every push to `main` redeploys automatically.

## Project structure

```
api/chat.ts                 Vercel function for live AI answers (optional)
server/chat.ts              Claude request, rate limiting, input checks
src/
  data/profile.ts           all content (EN + AR)
  data/knowledge.ts         turns profile data into assistant knowledge
  data/resume.ts            CV facts used only by the assistant
  lib/assistant/            the assistant's model, examples and name matching
  lib/localAnswer.ts        writes the assistant's answers from the site data
  components/               DiveHero, Overview, Experience, Work, Teaching, Contact, Assistant…
  i18n.tsx                  UI strings + language / direction switch
  index.css                 design tokens, components, motion
scripts/                    logo builder, portrait cut-out and upscaling
docs/hero-brief.md          design brief for the intro
```

## Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · lucide-react · Anthropic SDK (optional live mode) · FormSubmit. Fonts: Plus Jakarta Sans (headings), Inter (body), IBM Plex Sans Arabic.

## Contact

**Alhassan Gamal** · [LinkedIn](https://www.linkedin.com/in/alhasan-gamal-480473173/) · [GitHub](https://github.com/alhasangamal) · alhasangamal19@gmail.com

© Alhassan Gamal. All rights reserved.
