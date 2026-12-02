# Software Engineering — Practice Work #14 Completion Guide (Lesson #13 Slides)

**Status:** ✅ **Completed, Merged, Deployed Live & Pushed to Public GitHub Repo — NOT SUBMITTED YET** *(draft email ready below for you to review and send to Kibo)*  
**Student (Author):** Kalenuly Bekzat (`24B031047`, `@Sdnaa2`)  
**Teammate (Reviewer):** Akzhigitov Abilkaiyr (`24B032188`, `@MidNaiT02`)  
**Topic:** Team Workflow & Collaboration — Git, Issue Tracking, Pull Request Review, Multi-Agent AI Review & Background-Agent Safeguards

---

## 1. Deliverables Checklist (Slides 30–32)

| Requirement | Ready Artifact / Live Link |
| :--- | :--- |
| **Public GitHub Repository** (source code, CI/Pages workflows, report, PlantUML, all 10 screenshots) | `https://github.com/Sdnaa2/smart-campus-se-practice-14` |
| **Live Published Demo (GitHub Pages)** | `https://sdnaa2.github.io/smart-campus-se-practice-14/` |
| **Baseline & Final Commit SHAs** | Baseline: `e391b8303ace7ad100f008b77deebfbf9e6924b7` (`e391b83`)<br>Feature commits: `a3968d3`, `722a3d0`, `5841701`<br>Final merged (`main`): `bf2b520ae8f3cefa7d56ac4369bb7722b424e8e8` (`bf2b520`) |
| **Two Linked GitHub Issues (Closed)** | Issue #1: `https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/1`<br>Issue #2: `https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/2` |
| **Feature Branch, PR #3 & Human Review** | Branch: `fix/duration-feedback` → PR #3: `https://github.com/Sdnaa2/smart-campus-se-practice-14/pull/3` (reviewed & approved by `@MidNaiT02`, no self-approval) |
| **AI Multi-Agent Review Log (Task #07)** | [`reports/AI_Review_Log.md`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/reports/AI_Review_Log.md) |
| **Background-Agent Safeguards Spec (Task #08)** | [`reports/Background_Agent_Task_Spec.md`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/reports/Background_Agent_Task_Spec.md) |
| **PlantUML Team Workflow Diagram** | [`team_workflow_architecture.puml`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/team_workflow_architecture.puml) |
| **Print-Ready Report (HTML & PDF — 10 Screenshots Embedded)** | [`P14_Kalenuly_Bekzat_24B031047_Report.html`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/P14_Kalenuly_Bekzat_24B031047_Report.html) & [`P14_Kalenuly_Bekzat_24B031047_Report.pdf`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/P14_Kalenuly_Bekzat_24B031047_Report.pdf) |
| **All 10 Verification Screenshots** | [`screenshots/`](file:///home/Bekzat/Projects/5th%20semester/Software%20Engineering/Practices/Practice_13/screenshots) (`01`–`10`) |

> **Submission Rule Reminder (Slide 32):** Attach `P14_Kalenuly_Bekzat_24B031047_Report.pdf` directly to your email. **Do NOT attach `.zip`, `.rar`, or OneDrive links!**

---

## 2. Ready-to-Send Email Draft (NOT SENT YET — Review Before Sending)

- **To:** `kibo.kz.contact.01@gmail.com` *(Jomart Aldamuratov — confirm in class if CC to `b.azimkhanov@kbtu.kz` is needed)*
- **Subject:** `AI-Driven Software Engineering Practice #14, Kalenuly Bekzat, 24B031047`
- **Attachment:** `P14_Kalenuly_Bekzat_24B031047_Report.pdf` *(all 10 screenshots, evidence matrix, test table, AI review log, and background-agent safeguards embedded)*

```text
Subject: AI-Driven Software Engineering Practice #14, Kalenuly Bekzat, 24B031047

Dear Jomart Aldamuratov,

Please find attached my completed Practice Work #14 report (from Lesson #13 slides: Team Workflow and Collaboration — Git, Issue Tracking, Code Review, Multi-Agent AI Review & Background-Agent Safeguards) with embedded verification screenshots.

1. Class, Team & Environment Metadata
- Student (Author): Kalenuly Bekzat (24B031047)
- Class Day & Time: Wednesday, 08:00–09:00
- Members of the Team (2 members):
  * 24B031047, Kalenuly Bekzat (@Sdnaa2) — Repository Owner & PR Author: baseline repo & CI setup (e391b83), Issues #1 & #2, validation fix (a3968d3), boundary tests (722a3d0), review follow-up string tests (5841701), safe merge (bf2b520).
    Commits: https://github.com/Sdnaa2/smart-campus-se-practice-14/commits/main
    Pull Request #3: https://github.com/Sdnaa2/smart-campus-se-practice-14/pull/3
  * 24B032188, Akzhigitov Abilkaiyr (@MidNaiT02) — Independent Human Code Reviewer: audited PR #3 diff against AC1–AC6, left 2 substantive technical review comments (active validator verification & string-input boundary coverage for "0" and "120"), and submitted formal APPROVED review prior to merge.
    Reviewed PR #3: https://github.com/Sdnaa2/smart-campus-se-practice-14/pull/3
- AI Tool, Version & Model: Antigravity Agentic IDE (Gemini 4 Neon, High)
- Public GitHub Repository (all source code, CI/Pages workflows, reports, PlantUML diagram & 10 screenshots):
  https://github.com/Sdnaa2/smart-campus-se-practice-14
- Live Published Demo (GitHub Pages):
  https://sdnaa2.github.io/smart-campus-se-practice-14/

2. Repository, Commits & Linked Issues (Tasks #01–#02)
- Repository: Sdnaa2/smart-campus-se-practice-14 (fictional Aurora Hall read-only data, zero PII, zero secrets tracked; .gitignore excludes .env*, keys, node_modules, dist).
- Baseline Commit (main): e391b8303ace7ad100f008b77deebfbf9e6924b7 (50/50 tests passing)
- Final Merged Commit (main): bf2b520ae8f3cefa7d56ac4369bb7722b424e8e8 (56/56 tests passing)
- Issue #1 (CLOSED — owner @Sdnaa2, labels: enhancement, validation): Improve validation feedback for invalid duration (> 120 minutes) — https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/1
- Issue #2 (CLOSED — owner @Sdnaa2, labels: testing, regression): Add regression tests for 0, 120, and 121 minute duration boundaries — https://github.com/Sdnaa2/smart-campus-se-practice-14/issues/2

3. Feature Branch, Pull Request #3 & Human Review (Tasks #03, #05, #06, #09)
- Feature Branch: fix/duration-feedback (focused diff limited to src/utils/validation.ts +1/-1 and src/utils/availability.test.ts +118; booking logic & fictional bookings unchanged).
- Validation Message Improvement (12:30, 121 min):
  * Before (e391b83): "Duration (121 min) exceeds the maximum allowed limit of 120 minutes."
  * After (bf2b520): "Invalid duration (121 min): maximum booking length is 120 minutes (2 hours). Please enter a whole number between 1 and 120 minutes."
- Human Code Review Evidence: @MidNaiT02 left 2 substantive comments (confirming active UI calls validateAvailabilityInput instead of legacy booking.ts, and requesting "0" and "120" string-input tests) and approved PR #3 (no self-approval). Author confirmed via `grep -rn "checkAvailability" src/`, pushed commit 5841701 adding both string tests, verified green GitHub Actions CI, and merged PR #3 (bf2b520), auto-closing Issues #1 and #2.

4. Test Results Summary (Task #04)
- Reproducible command: `npm test && npm run typecheck && npm run lint && npm run build`
- Observed results: 3 test files passed, 56/56 tests passed (up from 50/50 baseline), 0 TypeScript errors, 0 ESLint errors, clean Vite production build, GitHub Actions CI green.
- Verified cases: duration 0 & "0" (INVALID_DURATION, PASS), duration 120 & "120" at 12:00–14:00 (AVAILABLE, PASS), duration 121 & "121" (INVALID_DURATION with improved message, PASS), overlap 11:30/60m (OVERLAPPING_BOOKING, PASS), blocked room (ROOM_BLOCKED, PASS), adjacent 12:00/60m (AVAILABLE, PASS), booking immutability & XSS hygiene (PASS).

5. Read-Only AI Multi-Agent Review & Background-Agent Safeguards (Tasks #07–#08)
- AI Review Log (Security / Performance / Tests): Evaluated 6 findings with exact file:line evidence — 4 Confirmed (F-02, F-03, F-04, F-05), 1 Unverified (F-06 narrow 320px wrap speculation), and 1 Unsupported false positive rejected via independent verification (F-01 claimed XSS interpolation on `${parsedDuration}`, disproved by the `Number.isInteger` guard at src/utils/validation.ts:65 and security.test.ts).
- Background-Agent Safeguards Plan (Issue #2): Bounded container sandbox with strict file allowlist (write only src/utils/availability.test.ts), command allowlist, 5-min/2-vCPU/150-line caps, hard prohibitions against secrets, production access, deployment, and direct main merges, mandatory Draft PR + human approval gate, and `git revert -m 1` rollback procedure.

6. Short Reflection
Independent human review directly improved test quality and confidence: @MidNaiT02 caught that we had tested string input "121" without matching string tests for "120" and "0", leading to commit 5841701 (56/56 tests), and prompted a concrete grep audit proving legacy src/utils/booking.ts is never invoked by active UI flows. Pairing human approval with independent verification of AI findings also prevented acting on a false-positive security claim (F-01), showing why automated checks, AI review, and human merge gates complement rather than replace each other.

Best regards,
Kalenuly Bekzat (24B031047)
```

---

## 3. Quick Oral Defense / Q&A Cheat Sheet (For Class)
- **Why didn't you also edit `src/utils/booking.ts:115`?** To keep PR #3's diff strictly minimal and focused (`+1/-1` production line) per Task #03; we proved via `grep -rn "checkAvailability" src/` that `booking.ts` is only referenced in `booking.test.ts` while live UI in `App.tsx:22` calls `evaluateRoomAvailability` → `validateAvailabilityInput`.
- **What did your human reviewer catch that improved the code?** Abilkaiyr (`@MidNaiT02`) noticed HTML form values arrive as strings and we had only tested `"121"` as a string—not `"120"` or `"0"`. We added both cases in commit `5841701` (`54 → 56` tests) before merging.
- **Why did you mark AI finding F-01 as `Unsupported`?** The Security reviewer warned that `${parsedDuration}` could reflect XSS strings like `<script>alert(1)</script>`, but reading `src/utils/validation.ts:65` proves `!Number.isFinite(parsedDuration) || !Number.isInteger(parsedDuration)` intercepts any non-integer input before line 85 (verified by `security.test.ts` Case 4).
- **How do you safely roll back a background-agent PR if it breaks `main`?** Never force-push `main`; create a revert branch and run `git revert -m 1 <merge-commit-sha>`, re-run `npm test && npm run typecheck && npm run lint && npm run build`, get human approval, and merge the revert PR.
