# FHEVM Bootcamp OS Implementation Plan

## 1) Outcome
Build a production-ready interactive curriculum website for the Zama Bounty Track with:
- 4-week structured learning path
- Weekly homework and grading rubric
- Cohort + self-paced delivery support
- Instructor guidance + teaching notes
- Starter and solution integration points

## 2) Product Principles
- Simple language first, technical depth second
- Every section answers: what, why, how, and expected output
- Content-first UI: clarity over visual effects
- Modular content model so future weeks/modules can be added without refactoring UI

## 3) Information Architecture
- `Home`: program value, audience, learning modes
- `Week 1-4`: outcomes, lesson plans, official resources
- `Homework`: assignment spec + rubric per week
- `Instructor`: facilitation tips, common mistakes, office-hour plans
- `Self-paced`: checkpoints and completion sequence

## 4) Technical Architecture
- React + Vite + TypeScript
- Content-driven rendering via typed modules (`src/content/*`)
- Theme and typography tokens in one place (`src/config/theme.ts`, `src/styles/tokens.css`)
- Reusable UI primitives for cards, badges, timelines, rubric tables

## 5) Content Production Plan
- Week 1: foundations and first encrypted contract
- Week 2: ACL, secure decrypt flows, testing
- Week 3: ERC-7984 + Relayer web integration
- Week 4: production readiness and capstone

## 6) Timeline (March 9-15, 2026)
1. Mar 9: Finalize IA + visual system + baseline content skeleton
2. Mar 10-11: Complete all week modules and assignment specs
3. Mar 12: Instructor notes + self-paced checklists + starter/solution links
4. Mar 13: QA pass for clarity/readability and rubric consistency
5. Mar 14: Record demo (5 minutes), edit final walkthrough
6. Mar 15: Final review and submission packaging

## 7) Quality Gates
- Beginner comprehension review: no unexplained jargon
- Rubric consistency: each week totals 100%
- Reproducibility: every exercise has clear setup and output expectations
- Demo readiness: all flows are navigable in <= 2 clicks from landing
