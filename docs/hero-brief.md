# Alhassan Gamal — "Laptop Dive" Hero: Build Brief

Adapted from the *Haldoren "Laptop Dive"* brief for a real person: **Alhassan Gamal**, data scientist and analytics lead based in Muscat, Oman. The structure, motion language and interaction model stay the same; the person, copy, cases, colours and assets are his.

This hero is the **first screen of a longer portfolio site** (React + Vite + Tailwind), not a standalone page. While the hero is on screen it captures wheel / touch / keys and runs the dive; after the last case (or "full profile ↓") the page scrolls normally into the rest of the site: Overview, About, Experience, Work, Teaching, Toolkit, Notes, Contact, plus the AI assistant.

Implemented in `src/components/DiveHero.tsx` + `src/components/dive.css`.

---

## 1. Concept

On load you see a studio portrait on a deep-green stage:

- Alhassan, in a dark navy three-piece suit, white shirt and a burgundy striped tie, hands clasped, smiling, stands centred and bottom-anchored;
- a giant white **"ALHASSAN"** wordmark sits *behind* him (his head overlaps the middle letters);
- a handwritten **"data-science"** (Arabic UI: **"علم البيانات"**) sits over the left of the wordmark;
- a lanyard **ID badge** hangs from the top right;
- an open silver laptop rests at the lower left, angled toward him, its screen glowing with one of his dashboards.

When you scroll, the camera pushes into the laptop: the scene blows past and blurs, the laptop floats up, turns square to camera and fills the view. Its screen then shows a **case study** (his real dashboards and systems), framed by a punched paper ticket card, a short description and round prev/next buttons. Cases switch in place. "my profile" eases back to the hero; scrolling past the last case continues into the full site.

## 2. Assets

### Used now (all local, in `public/img/`)

| Key | File | What it is |
|---|---|---|
| `cut` | `portrait-cut.webp` | Transparent cut-out of his studio portrait (431×598), made locally from `portrait.jpg` by `scripts/cutout-portrait.py` (colour-key + edge decontamination). |
| `photo` | `portrait.jpg` | Original portrait, used for the head-and-shoulders crop on the badge. |
| case screens | `work/women-oman-dashboard.jpg`, `work/population-clock.jpg`, `work/opinion-survey.png`, `work/ai-hunter.png`, `work/tadabbur.png` | Screenshots shown on the laptop screen, slowly panning top → bottom so stills feel alive. |

The laptop is drawn in CSS (no brand mark). The dive is a CSS/Web-Animations camera move, not a video, so it works with the assets that exist today.

### Upgrade path — generate later and drop in

To get the original brief's photographic dive, generate these (Higgsfield / Kling / similar), keeping his real face from `portrait.jpg` as the reference:

1. **`plate`** (3:2, 2048×1360) — *"Studio portrait of the same man (reference photo), dark navy three-piece suit, white shirt, burgundy striped tie, standing in a deep-green seamless studio, holding an open silver laptop (no logo) in his left hand at chest height, screen facing slightly toward camera, soft key light, 50 mm, editorial, no text."*
2. **`cut`** — transparent PNG of the man only, pixel-aligned with `plate`.
3. **`casePlate`** (3:2) — *"The same silver laptop dead-centre and square to camera, black screen, on a green gradient (#1b4a34 top → mint bottom), no person."*
4. **`trans`** (Kling, 1280×720, 24 fps, ~5 s, no audio) — first frame = 16:9 crop of `plate`, last frame = 16:9 crop of `casePlate`: *"Slow camera push-in; the laptop floats out of his hand, rotates and lands straight-on, filling the frame."*

When those exist, swap the CSS laptop flight for the original §9 clip technique (blob-loaded video, eased playback-rate curve, plate↔caseplate swap). Everything else (UI, cases, controls) stays.

## 3. Fonts

| Family | Usage |
|---|---|
| **Inter Tight** 100–900 | Wordmark (900), nav tags (650), badge card, descriptions, buttons |
| **Caveat Brush** 400 | "data-science" handwriting (English) |
| **Aref Ruqaa** 700 | "علم البيانات" handwriting (Arabic) |
| **Anton** 400 | Ticket titles |
| **IBM Plex Sans Arabic** | All Arabic UI text |

## 4. Colour tokens

```
--green-900:#0b2f20   stage base
--green-800:#11402c   punch holes, next-button arrow
--green-700:#1a5a40
--mint:#cfeee0        next-button hover
--ink:#0d0f0e         text on white
```

Hero stage: `linear-gradient(180deg,#0c3523 0%,#14503a 45%,#1d6a4c 100%)` with a soft radial light behind him. Case stage cross-fades to `linear-gradient(180deg,#1b4a34 0%,#1b4a34 55%,#2f6a50 80%,#9fd8bf 100%)`. The burgundy tie is the only warm colour in the hero; the site's burnt-orange accent returns below.

## 5. Scene frame

Everything in the hero scene lives in one `.frame` of **1440×810 units** (`transform-origin:0 0`, placed with `translate(x,y) scale(s)` from JS). Desktop: `s = max(W/1440, H/810)`, `x = (W−1440s)/2`, `y = max(H−810s, −40s)` (top-anchored, never crops more than 40 units off the top). Mobile (≤ 820 px): `s = min(W/560, 0.64·H/810)`, centred, bottom-anchored.

| z | Element | Frame placement |
|---|---|---|
| 1 | radial light | behind him |
| 3 | `svg.wm` "ALHASSAN" | `0,24 · 1440×260`, text `x=14 y=230 textLength=1412`, Inter Tight 900 / 268 px / −6 px, vertical white→`#d7e6de`@.28 gradient so it melts into the green |
| 4 | `img.cut` | centred, bottom-anchored, 720 units tall |
| 5 | `.badge` | lanyard, top right |
| 6 | `.script` | "data-science", 82 px, rotate −8°, over the left letters |

The **laptop** is a separate layer outside the frame (it flies between frame space and viewport space). Its box is 1120×684: lid 1000×650 (silver shell, black bezel, 944×586 screen), base 1120×34 with a thumb notch. Transforms are `translate · scale · rotateX/Y/Z` around its centre under `perspective:1800px`.

## 6. Hero elements

### Lanyard badge

Pivot at the strap top. White strap, silver swivel clip, clear plastic sleeve, white card (`#141615` text, Inter Tight):

- `h4` "DATA<br>SCIENTIST" (30 px / .95 / 800), `.yr` "2026";
- `.role` "ANALYTICS LEAD // AI TRAINER";
- `.ph` a head-and-shoulders crop of `portrait.jpg`;
- four dotted rows:

  | Label | Value |
  |---|---|
  | NAME | A. GAMAL |
  | FOCUS | DATA & AI |
  | BASE | MUSCAT, OM |
  | TOOLS | POWER BI · SQL · PY |

### Viewport UI (`--n = min(W/1440, H/900)` px; `100vw/430` on mobile)

White nav tags with a hard 3n ledge + soft drop shadow; hover lifts and tilts −1.5°:

| Tag | English | Arabic | Action |
|---|---|---|---|
| t1 | my profile | ملفي | back to hero |
| t2 | case studies | دراسات الحالة | dive |
| t3 | experience | الخبرة | scroll to `#experience` |
| t4 | let's talk | لنتحدث | scroll to `#contact` |
| lang | العربية / English | | toggle language |

Centre logo "ALHASSAN" fades in only in case mode. Scroll hint "scroll into my work" / "مرّر لتدخل إلى أعمالي" with the dripping-bead line, plus a quiet "skip to full profile ↓".

### Case UI

- **Ticket** (top right / top centre on mobile): punched white card, Anton title, three dotted rows (context · category · stack).
- **Description** (left): `// key`, an em-dash sentence, `01 / 05` counter, "read the case study" (opens the case dialog) and "open live" when a link exists.
- **Prev / next** round buttons (next filled white with a green arrow; prev dimmed on case 1).
- **Bottom centre**: "full profile ↓" leaves the dive and scrolls into the site.

## 7. Cases

| # | Screen | Ticket title | Rows | Key | Description |
|---|---|---|---|---|---|
| 1 | women-oman-dashboard | WOMEN IN OMAN | NCSI, OMAN / BI & DASHBOARDS / POWER BI · DAX | `// women in oman` | — bilingual Power BI reports on the key indicators for women in Oman. |
| 2 | population-clock | POPULATION CLOCK | NCSI DATA / DATA ENGINEERING / PYTHON · SELENIUM | `// population clock` | — a daily scraping pipeline that turns a live counter into a time series. |
| 3 | opinion-survey | OPINION SURVEYS | NCSI, OMAN / SOFTWARE / PYTHON · SQL SERVER | `// opinion surveys` | — a secure desktop app for reporting on three national surveys. |
| 4 | ai-hunter | AI HUNTER | PERSONAL / AI AUTOMATION / N8N · GEMINI | `// ai hunter` | — an n8n agent that finds new data & AI roles and sends a shortlist to Telegram. |
| 5 | tadabbur | TADABBUR | PERSONAL / SOFTWARE / REACT · VITE | `// tadabbur` | — a web platform for reflecting on the Quran. |

All strings come from `src/data/profile.ts` (bilingual), so the cases stay in sync with the Work section and the AI assistant.

## 8. Motion

- **Entrance** (once, after fonts + cut-out load, 2.5 s cap): tags drop in with a springy overshoot (stagger 80 ms); the wordmark rises out of its baseline (clip-path); he fades up; the script writes on (direction-aware for RTL); the badge drops on its strap and settles, then sways forever (±1.1°, 3.2 s); the laptop slides up and settles at its angle; the hint fades in.
- **Hover swing** on the badge card (additive on top of the sway).
- **Dive** (~1.4 s): wordmark, script and badge fly out (380 ms); the frame pushes ×1.9 toward the laptop while blurring and fading; the laptop lifts, counter-rotates and lands square; the stage cross-fades to the case gradient; a white flash on the screen; ticket drops like a hung tag; description lines rise in.
- **Switching cases**: ticket and description out, screen flash, new screen scales 1.04 → 1, ticket/description in.
- **Back to hero**: reverse flight, frame zooms out from blur, wordmark rises, script writes on, badge drops back in.

## 9. Controls

Only while the hero is at the top of the page:

- **Forward**: wheel down (|Δy| ≥ 18, 900 ms lock), swipe up, ArrowDown / PageDown / Space, "case studies", next button, click on the screen. On the last case, forward leaves the dive and scrolls into the site.
- **Back**: wheel up, swipe down, ArrowUp / PageUp, prev button, Escape. Back on case 1 returns to the hero.
- ArrowLeft / ArrowRight switch cases (mirrored in Arabic).

## 10. Small screens (≤ 820 px)

Wordmark, script and badge move into the viewport UI (wordmark across the top, badge smaller at top right). He stays centred and bottom-anchored; the laptop rests at bottom left. Case mode: ticket centred at the top, description under it, laptop at the bottom, prev/next in a row along the bottom.

## 11. Reduced motion

No entrance, sway or flight: elements appear in place, the dive swaps states instantly, the screen pan is off.

## 12. Copy

English and Arabic strings live in `DiveHero.tsx` (UI) and `profile.ts` (cases). The badge stays in English, like a real ID card. Title: `Alhassan Gamal — Data Scientist & Analytics Lead`.
