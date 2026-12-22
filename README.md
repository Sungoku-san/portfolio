# MD. Mujeeb Ur Rehaman — Portfolio

Personal cybersecurity, VAPT, and AI systems portfolio built with **React, TypeScript (strict mode), Tailwind CSS v4, Framer Motion, and Lucide Icons**.

## Features

- **Midnight Glass Design System:** Deep `#05060A` canvas, subtle cyan/emerald ambient lighting, `24px` dot matrix, and mouse-tracking radial spotlight glass cards.
- **Floating Pill Dock Navbar:** Sticky frosted-glass dock with smooth Framer Motion `layoutId` active section pill and `Press Ctrl+K` command trigger.
- **Interactive Recon Console:** Safe, read-only client-side terminal widget supporting `help`, `whoami`, `skills`, `certs`, `projects`, `contact`, `clear`, `open github`, and `open linkedin` with history navigation and tab autocomplete.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-first navigator to jump to sections, open project case studies, copy contact/credential details, or launch GitHub/LinkedIn.
- **Project Case-Study Drawers:** Slide-over frosted-glass drawers for **ThreatLens-IDS & threat-lens-web**, **Ultron**, **SentinelAI**, and **LinguaBridge** detailing Overview, Architecture, Security & Privacy Design, Tech Stack, and repository links.
- **Central Configuration:** All personal details, skills, credentials, and case studies live in `src/data/portfolio.ts`.

## Development

```bash
pnpm install
pnpm run dev
```

## Typecheck & Build

```bash
pnpm run typecheck
pnpm run build
pnpm run preview
```
