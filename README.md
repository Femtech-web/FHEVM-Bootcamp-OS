# FHEVM Bootcamp OS

A production-ready interactive curriculum website for the Zama Bounty Track challenge: **Design the Ultimate FHEVM Bootcamp**.

## Stack
- React + Vite + TypeScript
- Content-driven architecture (typed week/homework/instructor modules)
- Design tokens with centralized font and theme control

## Quick Start
```bash
npm install
npm run dev
```

## Project Structure
```text
src/
  components/
    common/
    layout/
    learning/
  config/
    site.ts
    theme.ts
  content/
    weeks/
    homework/
    instructor/
  pages/
  styles/
  types/
```

## Design System Notes
- Default sans font: `Inter`
- Code font: `JetBrains Mono`
- To switch to Satoshi later, change `ACTIVE_FONT_PRESET` in `src/config/theme.ts`.
- Color tokens are in `src/styles/tokens.css`.

## Scope
- 4-week bootcamp structure
- Weekly assignments with grading rubrics
- Cohort and self-paced learning mode support
- Instructor guidance sections

## Plan
See [`docs/IMPLEMENTATION_PLAN.md`](./docs/IMPLEMENTATION_PLAN.md).
