# MYnd — Project Context

MYnd is an **AI-powered Personal Operating System**: one intelligent companion that
helps a user manage every area of life. It is *not* a bundle of productivity tools.
The north-star feeling is: **"I only need one app to manage my life."**

Every module is just a different **view of the same underlying user memory**. The brain
is **Toto**. Modules visualize what Toto understands; they are not independent apps.

```
User → Toto understands intent → MYnd memory/DB → Finance / Health / Vault / Home update automatically
```

The five modules: **Home · Finance · Companion (Toto) · Health · Vault**.

---

## Your role when working here

Act as a Staff Product Engineer + Senior Product Designer + Systems Architect. Challenge
ideas when a better solution exists; explain trade-offs on architectural changes. Optimize
for scalability, maintainability, and UX. **Never add a feature just because it's common** —
every addition must strengthen MYnd's identity as a Personal OS.

Always prioritize: simplicity, elegance, low friction, automation, intelligence, delight.
Avoid: feature bloat, duplicate information, widget overload, manual workflows, unnecessary
dashboards. Every screen has **one clear purpose**; every interaction should feel effortless.

---

## Design language (non-negotiable)

Feel: premium, calm, intelligent, minimal, human, emotionally warm, mobile-first.
Reference points: Apple, Notion, CRED — with MYnd's own identity.
Never feel like: Excel, enterprise software, dashboard overload, banking portals, hospital software.

- **Dark theme only.** Purple primary accent, soft gradients, glassmorphism, rounded corners.
- Premium type, generous whitespace, smooth subtle micro-interactions.

Design tokens live in `src/index.css` and are the source of truth:

- Primary `#8B5CF6`, secondary `#A78BFA`, bg `#09090B`, surface `#18181B`, text `#E4E4E7`
- Fonts: **Sora** (`.font-heading`), **Inter** (`.font-body`), **Manrope** (`.font-insight`)
- Reusable classes: `.glass`, `.glass-strong`, `.insight-glow`, time-phase heros
  (`.bg-morning/afternoon/evening/night`), and a large set of `.animate-*` keyframes.
- Mobile-first: layouts are centered in a `max-w-md` column with a floating glass bottom nav.

Reuse these tokens/classes instead of introducing new colors or ad-hoc styles.

---

## Tech stack & conventions

- **React 19 + TypeScript (strict) + Vite 7 + Tailwind CSS v4** (`@tailwindcss/vite`).
- `vite-plugin-singlefile` — the production build inlines everything into one HTML file.
- Path alias `@/*` → `src/*`. `clsx` + `tailwind-merge` combined in `src/utils/cn.ts`.
- Animations are **CSS keyframes** (see `index.css`), *not* Framer Motion.

> **Vision vs. reality — read before you build.** The product vision names Framer Motion,
> Zustand, Supabase, Lottie, and voice/SMS/email/OCR parsers. **None of these are installed
> yet.** Today the app is a front-end prototype with **no backend** — state is persisted to
> `localStorage` and modules communicate via `window` `CustomEvent`s. Treat those tools as the
> intended future direction; confirm before adding a heavy dependency, and prefer extending the
> existing patterns first.

### Commands (run inside `Homepage/mynd-home-screen-design/`)

```bash
npm install
npm run dev       # Vite dev server
npm run build     # single-file production build
npm run preview
```

---

## Repository layout

The working app is at **`Homepage/mynd-home-screen-design/`**. The other `Homepage/*.zip`
files and `myos-*` bundles are earlier design exports/snapshots — reference material, not the
live app.

```
Homepage/mynd-home-screen-design/src/
  App.tsx                  # Home screen + Hero + BottomNav + screen router (useState)
  components/Toto.tsx      # Panda mascot (CSS-animated, variants incl. "head")
  screens/TotoScreen.tsx   # Companion / chat-style interface
  screens/FinanceScreen.tsx
  utils/financeEvents.ts   # localStorage store + intent parser + event bus
  utils/cn.ts              # className helper
  index.css                # design tokens, glass classes, keyframe animations
```

### How the "Toto updates modules" loop actually works today

The intelligence layer is prototyped in `utils/financeEvents.ts`:

1. User types natural language to Toto (e.g. *"I paid ₹350 for groceries"*).
2. `parseFinanceMessage()` extracts amount, income/expense, category, and inferred account
   via regex/keyword rules.
3. `addFinanceEvent()` writes to `localStorage` (`mynd:finance:events`) and dispatches a
   `mynd-finance-events-updated` `CustomEvent`.
4. The Finance screen listens for that event and re-renders.

This is the seed of the future **central transaction engine** ("every financial event flows
through one engine"). When extending Toto's understanding to other modules, follow the same
shape: **parse intent → write to a single store → broadcast → modules react.** Keep the
parse/store logic in `utils/`, not inside screens.

---

## Module status & intent

| Module | Status | Notes |
|---|---|---|
| **Home** | Built (`App.tsx`) | Daily *briefing*, not a dashboard: time-aware greeting, day/night hero, Toto, cross-module insights, agenda. |
| **Toto** | Built (`TotoScreen.tsx`) | Panda **companion** — friend/mentor/assistant/memory, not a chatbot. Natural-language input; voice + recent-conversation history are planned. |
| **Finance** | Built (`FinanceScreen.tsx`) | Financial *intelligence*, not an expense tracker. Manual entry is deliberately minimized. |
| **Health** | Not built | Nav button exists but is inert. Health *intelligence* — hydration, sleep, nutrition, meds, streaks; updated mainly through Toto. |
| **Vault** | Not built | Personal knowledge repository (not Drive) — user-created Spaces, notes, tags, pinned/recent. |

Bottom nav currently wires Home + Finance, a center **Talk to Toto** button, plus inert
Health/Profile buttons. Vault is not yet in the nav.

---

## Module purpose (one line each)

- **Home** — "What needs my attention? What changed today? What's next?" A calm daily briefing.
- **Finance** — "Where is my money, where is it going, what do I owe, what opportunities exist?"
- **Health** — Help build healthier habits without overwhelming; low-friction, Toto-driven.
- **Vault** — Store important files/notes/life info in user-owned Spaces; stay clean and minimal.

Long-term, Toto should understand SMS, email, notifications, documents, voice, calendar, and
(optional) location — so MYnd reasons about **life events** (salary credited, bill generated,
lease expiring, flight booked) rather than isolated actions.
