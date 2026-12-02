# Smart Campus Room Availability Checker — Team Workflow & Collaboration

**Course:** Software Engineering (`CSCI 202609`, KBTU) — Lesson #13 / Practice #14  
**Author:** Kalenuly Bekzat (`24B031047`, GitHub: `@Sdnaa2`)  
**Stack:** React 18, TypeScript, Vite, Tailwind CSS, Vitest, ESLint

## Overview

A read-only, fictional-data room availability checker for **Aurora Hall** (reference clock `09:00`, three deep-frozen fictional bookings, zero PII, zero database, zero credentials). This repository demonstrates a disciplined team workflow:

- Reproducible Git baseline with secret/artifact exclusions (`.gitignore`)
- Issue tracking with acceptance criteria, labels, owners, and cross-links
- Isolated feature branch development (`fix/duration-feedback`) — no direct pushes to `main`
- Automated CI verification (Vitest unit/regression tests, TypeScript check, ESLint, Vite build)
- Pull Request review gate combining **independent human review** (no self-approval) and **read-only multi-agent AI review** (security, performance, tests)

## Shared Acceptance Criteria (`AC1–AC6`)

- **AC1:** Start time must be strictly in the future (after reference time `09:00`).
- **AC2:** Duration must be a whole number `> 0` and `<= 120` minutes.
- **AC3:** Overlapping intervals are unavailable; adjacent touching intervals (e.g., `12:00` after `11:00–12:00`) are available.
- **AC4:** Blocked rooms are always unavailable.
- **AC5:** Availability decision is clear and never mutates existing bookings.
- **AC6:** Invalid inputs produce clear, understandable feedback without reflecting raw malicious strings.

## Local Setup & Reproducible Verification

**Prerequisites:** Node.js `>= 20` and `npm`.

```bash
# 1. Install exact locked dependencies
npm ci

# 2. Run all unit, contract, boundary, and security tests
npm test

# 3. Type-check TypeScript without emitting
npm run typecheck

# 4. Run ESLint
npm run lint

# 5. Build production bundle
npm run build

# 6. Preview locally (optional)
npm run preview
```

## Development & Collaboration Workflow

1. Create or claim a tracked GitHub Issue describing current behavior, expected behavior, and acceptance criteria.
2. Branch off `main` (e.g., `git checkout -b fix/duration-feedback`). Never push feature work directly to `main`.
3. Keep diffs focused and commit with clear messages referencing the issue (`Refs #1`, `Refs #2`).
4. Run `npm test && npm run typecheck && npm run lint && npm run build` locally before opening a Pull Request.
5. Open a PR linking issues (`Closes #1`, `Closes #2`), attach before/after evidence, wait for green CI checks, and request review from a teammate (**never self-approve**).
6. Merge only after all review comments are resolved and human approval is recorded.

## Practice #14 Submission Artifacts & Live Links

- **Live Demo (GitHub Pages):** https://sdnaa2.github.io/smart-campus-se-practice-14/
- **Issues (Closed via PR #3):** [#1](https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/1) (duration > 120 feedback), [#2](https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/2) (0/120/121 regression tests)
- **Merged Pull Request:** [PR #3](https://github.com/Sdnaa2/smart-campus-se-practice-14/pull/3) (reviewed & approved by `@MidNaiT02`, Akzhigitov Abilkaiyr `24B032188`)
- **Commit Traceability:** Baseline `e391b83` → Feature commits `a3968d3`, `722a3d0`, `5841701` → Merge `bf2b520`
- **Full Report:** [`submission/P14_Kalenuly_Bekzat_24B031047_Report.pdf`](submission/P14_Kalenuly_Bekzat_24B031047_Report.pdf) | [`submission/P14_Kalenuly_Bekzat_24B031047_Report.html`](submission/P14_Kalenuly_Bekzat_24B031047_Report.html)
- **AI Multi-Agent Review Log (Task #07):** [`submission/reports/AI_Review_Log.md`](submission/reports/AI_Review_Log.md)
- **Background-Agent Safeguards Plan (Task #08):** [`submission/reports/Background_Agent_Task_Spec.md`](submission/reports/Background_Agent_Task_Spec.md)
- **PlantUML Workflow Diagram:** [`submission/team_workflow_architecture.puml`](submission/team_workflow_architecture.puml)
- **Verification Screenshots (10 captures):** [`submission/screenshots/`](submission/screenshots/)
