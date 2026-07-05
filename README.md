# THE SYSTEM — Player HUD

A Solo Leveling–style gamification dashboard for a personal self-improvement system:
Core Stats, Daily/Weekly/Hidden Quests, Main Quest Chains (Arcs), Rank progression (E→S),
a penalty/debuff/freeze system, a reward vault, and a daily reflection log.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**.
Verified with a clean production build (`next build` — 0 type errors).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it — no environment variables, no backend required.

## Project structure

```
system-app/
├─ app/
│  ├─ layout.tsx        # root layout, font + background
│  ├─ globals.css       # Tailwind + .panel/.glow-* HUD chrome classes
│  └─ page.tsx           # renders <SystemHUD/>
├─ components/
│  ├─ SystemHUD.tsx      # root client component — wires everything together
│  ├─ layout/            # Header, TabNav, LoadingScreen, ResetFooter
│  ├─ banners/            # DebuffBanner, FrozenBanner
│  ├─ notifications/      # SystemToast (typewriter), ToastStack (Framer Motion)
│  ├─ tabs/                # StatusTab, QuestsTab, ChronicleTab, VaultTab, LogTab
│  └─ ui/                   # Panel, ProgressBar, Badge, RewardRow
├─ lib/
│  ├─ types.ts            # SystemState, Action, and all domain types
│  ├─ questData.ts         # Daily/Weekly/Hidden quest + Arc content (edit this to retune quests)
│  ├─ rankData.ts           # Rank thresholds + trial quests (edit this to retune ranks)
│  ├─ engine.ts              # pure helpers + the reducer (all game logic lives here)
│  └─ storage.ts              # localStorage read/write/clear — swap for a real backend if you want sync
└─ hooks/
   └─ useSystemState.ts     # wraps the reducer with persistence, day-rollover, toast lifecycle
```

## How the mechanics map to the source design

- **Trial vs. Full quests**: the first 14 days since your first launch use the "Awakening Trial"
  text/XP; day 15+ switches to Full Protocol. Tracked via `startDate` in `lib/engine.ts`.
- **Rank progression**: numeric gates (level, stat minimums, streak) are computed live from
  state. Real-world criteria your app can't verify on its own (income streams, healthy weight,
  the rank's "Trial Quest") are self-reported with a `MARK DONE` / `MARK CLEARED` button.
- **Penalty Zone**: a day-rollover check (on load + every 60s while the tab is open) finalizes
  the previous day. Miss a quest → Debuff (-5 XP, cleared via Body Forge + 10 bonus reps). Miss
  3 days running → Rank Progress Freeze, lifted by a 3-day Redemption Trial.
- **Stat growth**: completing a quest nudges its related stats up slightly (scaled down in
  Trial mode) — this is the one addition beyond the original doc, so stats have something to
  visibly grow from.

## Extending it

- **Retune quests, XP, or arcs**: edit `lib/questData.ts` — nothing else needs to change.
- **Retune rank thresholds**: edit `lib/rankData.ts`.
- **Add cross-device sync**: replace the three functions in `lib/storage.ts` with calls to your
  backend of choice (Supabase, a small REST API, etc.) — the rest of the app is unaffected
  since it only talks to `loadSave` / `writeSave` / `clearSave`.
- **Add more animation**: `SystemToast.tsx` already uses Framer Motion for enter/exit; the same
  `motion.div` pattern can be dropped onto quest cards, the rank hex badge, or a level-up modal.

## Reset

There's a two-click "Reset System" button at the bottom of the page (click once to arm it,
again within 4 seconds to confirm) that wipes the saved game state from `localStorage`.
