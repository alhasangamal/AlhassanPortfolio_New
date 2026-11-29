# Alhassan Gamal — Portfolio

Bilingual (English / Arabic, full RTL) portfolio with light/dark themes and an AI assistant that answers questions from the site's own content.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173 (also serves /api/chat)
npm run typecheck && npm run lint && npm run build
```

## Intro hero ("Laptop Dive")

The first screen (`src/components/DiveHero.tsx` + `dive.css`) is an interactive intro: scrolling pushes the camera into the laptop, which then shows case studies with a ticket card and prev/next controls. After the last case the page continues into the rest of the site. The full design brief, including prompts for generating a photo/video version later, is in [`docs/hero-brief.md`](docs/hero-brief.md). The transparent portrait `public/img/portrait-cut.webp` was made with `scripts/cutout-portrait.py`.

## Editing content

Everything the site says lives in **`src/data/profile.ts`** — experience, training, projects, skills, certifications, photos and LinkedIn posts, each in English and Arabic. The page, the offline assistant and the AI assistant all read from that one file, so update it there and every surface stays consistent. Headline numbers (years, employers, projects) are calculated from the data.

Images live in `public/img/` (`portrait.jpg`, `teaching/`, `work/`).

## AI assistant

- `api/chat.ts` is a Vercel serverless function; the logic is in `server/chat.ts`.
- It calls Claude with the whole portfolio as grounding (built by `src/data/knowledge.ts`), streams the answer, caches the prompt, and is told never to invent facts.
- Set `ANTHROPIC_API_KEY` in Vercel → Project → Settings → Environment Variables (and in `.env` for local dev). `ANTHROPIC_MODEL` is optional.
- With no key, or if the API is unreachable, the widget switches to **quick-answer mode** (`src/lib/localAnswer.ts`) and still answers from site data in both languages.

## Contact form

Sends through EmailJS. IDs can be set with the `VITE_EMAILJS_*` variables in `.env.example`; the current IDs are used as defaults. If sending fails, visitors are shown your email address.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · lucide-react · Anthropic SDK · EmailJS. Fonts: Fraunces, IBM Plex Sans / Mono / Sans Arabic.
