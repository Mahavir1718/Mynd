# MYnd

An AI-powered Personal Operating System. Five modules — Home, Finance, Toto, Health, Vault — that are all **views over one shared memory**. You don't run five apps; you live with one companion (Toto), and telling Toto something updates every relevant module at once.

This is the **stitched scaffold**: one Zustand store, the transaction engine, the intent engine, the design tokens, the app shell, and routing — all complete. Home, Toto, and Finance are wired richly enough to demonstrate the cross-module ripple end to end; Health and Vault are real store-connected pages ready to receive the fuller UI.

## Run it

```bash
npm install
npm run dev
```

Then open Toto and say **“I paid ₹320 at Swiggy”** — watch the Finance and Home dots pulse in the nav, then check Finance. Try **“I want to drink 4L water”** (Health updates) and **“Store resume in Career”** (Vault updates). One sentence, every module reacts. That's the whole thesis.

## Architecture — the one thing that matters

```
utterance ─▶ parseIntent() ─▶ LifeEvent ─▶ store.applyLifeEvent() ─▶ one shared store
                                                                          │
                          Home / Finance / Health / Vault (views only) ◀──┘
```

Nothing outside the store mutates state. Every module *reads* via selectors and *writes* via actions. That's what keeps MYnd an operating system instead of five apps sharing a nav bar. Protect this boundary.

### The spine (`src/store/engine/`)

- **`intent.ts` — `parseIntent()`** turns natural language into a typed `LifeEvent`. It's rule-based today so the app runs offline. **This is the single seam where a real LLM slots in:** replace the body with an API call whose system prompt returns a JSON `LifeEvent`, parse it, return it. Nothing downstream changes because the contract (the `LifeEvent` union in `types.ts`) stays identical.
- **`transactions.ts` — `deriveBalances()` / `netWorth()`** is the central transaction engine. **Balances are never stored or edited** — they're replayed from each account's opening balance over the transaction log. Marking a bill paid emits a transaction and every number recomputes. Money never disappears.

### The store (`src/store/`)

- **`useMynd.ts`** — the single Zustand store (immer-backed). Holds the whole shared memory and every module's actions. `applyLifeEvent()` is where Toto's intent lands and fans out to the right slice + the activity timeline + the cross-module `pulse`.
- **`selectors.ts`** — derived read hooks (`useFinanceDerived`, `useHealthDerived`). All computed, never duplicated in state.
- **`types.ts`** — domain types + the `LifeEvent` union (the intent↔store contract).

## Structure

```
src/
  App.tsx                 router: one shell, five routes (Toto is a tab)
  index.css               tailwind layers, fonts, .glass utility, keyframes
  lib/
    tokens.ts             gradients + formatters (inr, litres, ago)
    cn.ts                 className combiner
  store/
    types.ts              domain types + LifeEvent
    useMynd.ts            the single store (state + actions + applyLifeEvent)
    selectors.ts          derived read hooks
    engine/
      transactions.ts     balance engine (derived, never stored)
      intent.ts           parseIntent — swap for an LLM here
  data/seed.ts            seed state (replace with Supabase hydration)
  components/
    AppShell.tsx          phone frame, aura, scroll region, pulse auto-clear
    BottomNav.tsx         five tabs incl. Toto, with ripple dots
    ui/primitives.tsx     Card / Eyebrow / Bar / Row (shared visual language)
    Toto/TotoPanda.tsx    the companion illustration (idle animations)
  modules/
    home/HomePage.tsx
    finance/FinancePage.tsx
    health/HealthPage.tsx
    vault/VaultPage.tsx
    toto/TotoPage.tsx
```

Design tokens live in `tailwind.config.ts` (dark-only, purple accent, glass). The `.glass` surface and font families are defined in `index.css`.

## Porting the fuller UIs

The standalone artifacts hold more depth than the scaffold pages. Bring them over screen by screen — they map 1:1 because the data layer is shared:

- **Finance drill-downs** (account detail, to-pay/to-collect/upcoming, category detail, all-transactions search, needs-review) → add as routes under `/finance/*`, each reading `useFinanceDerived()` and the store. Actions already exist (`markPaid`, `markCollected`, `moveToGoal`, `categorize`, `recurringPause/Delete`).
- **Toto's room** (time-lit hero, conversations drawer, memory sheet, context chips, voice) → expand `TotoPage.tsx`; the chat + memory + `applyLifeEvent` wiring is already here.
- **Home** (time-aware hero states, today's focus, suggestions) → expand `HomePage.tsx`.
- **Health** (nutrition notes, goals, empty state) and **Vault** (space detail, note editor, item actions, sheets, empty state) → expand their pages; store actions (`createNote`, `updateNote`, `pinItem`, `moveItem`, `addTag`, etc.) are ready.

When you paste JSX from the artifacts, swap the inline style objects for the Tailwind token classes (`text-ink`, `bg-grad-purple`, `.glass`, etc.) and turn the CSS keyframes into Framer Motion — both already set up here.

## Supabase (next)

The store is the seam. Hydrate `useMynd` from Supabase on load instead of `seed`, and mirror each action to a write. Recommended shape: an **events table as the source of truth** (append-only `LifeEvent`s + explicit actions), with module tables as materialized views — which matches the "derived, never edited" principle already baked into the engine. Auth gates the whole shell.

## Conventions

- Modules never own data. Read via selectors, write via store actions.
- New capability = new `LifeEvent` variant + one `applyLifeEvent` case. That's it.
- Keep the surface calm; put depth behind taps (per each module's spec).
```
