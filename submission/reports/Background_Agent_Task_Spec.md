# Task #08 — Bounded Background-Agent Task Specification (Issue #2)

- **Target Issue:** Issue #2 — *Add regression tests for 0, 120, and 121 minute duration boundaries* (`Sdnaa2/smart-campus-se-practice-14#2`)
- **Linked Issue:** Issue #1 — *Improve validation feedback for invalid duration (> 120 minutes)*
- **Execution Mode:** Hypothetical asynchronous background coding agent operating inside an ephemeral, isolated sandbox container.

---

## 1. Task Objective & Scope Contract

Draft and verify automated Vitest regression tests covering duration boundaries (`0`, `120`, and `121` minutes — both numeric and UI string inputs) while proving that overlap detection (`AC3`), blocked room detection (`AC4`), adjacent interval acceptance (`AC3`), and fictional booking immutability (`AC5`) remain intact.

- **Data Constraint:** Use **only** the deep-frozen fictional Aurora Hall fixtures in `src/data.ts` (`09:00–10:30` CS Seminars, `11:00–12:00` Robotics Club, `14:00–15:00` AI Ethics Workshop). Never introduce real student/staff names, emails, or external API fixtures.
- **Logic Constraint:** Do **not** alter booking decisions, availability rules, production UI components, or fixture arrays.

---

## 2. Explicit Permission & Sandbox Boundaries

### A. File Access Allowlist
| Permission | Exact Allowed Paths | Justification |
| :--- | :--- | :--- |
| **Read + Write** | `src/utils/availability.test.ts` | Single target test file for Issue #2 regression cases |
| **Read-Only** | `src/utils/validation.ts`, `src/utils/availability.ts`, `src/utils/booking.ts`, `src/types.ts`, `src/data.ts`, `package.json`, `tsconfig*.json`, `eslint.config.js` | Required to inspect contracts, constants (`MIN_DURATION_MINUTES`, `MAX_DURATION_MINUTES`), and test scripts |
| **Explicitly Denied** | `.env*`, `.github/workflows/*`, `src/data.ts` (write), `src/utils/validation.ts` (write), `src/utils/availability.ts` (write), `package.json` (write), `package-lock.json` (write), any path outside repository root | Prevents privilege escalation, CI tampering, dependency supply-chain modification, or silent rule alteration |

### B. Allowed CLI Commands (Allowlist Only)
- **Inspection:** `git status`, `git log -n 5 --oneline`, `git diff`
- **Branching & Commits:** `git checkout -b test/issue-2-duration-121-regression`, `git add src/utils/availability.test.ts`, `git commit -m "..."`, `git push origin test/issue-2-duration-121-regression`
- **Verification:** `npm test` (`vitest run`), `npm run typecheck` (`tsc --noEmit`), `npm run lint` (`eslint .`)

### C. Runtime & Sandbox Limits
- **Environment:** Ephemeral, rootless Linux container with read-only base image and pre-warmed offline `node_modules/` cache (`npm ci` pre-installed by sandbox image).
- **Network Policy:** Outbound internet **disabled** during code execution and test runs; scoped HTTPS egress permitted **only** to `github.com/Sdnaa2/smart-campus-se-practice-14` using a short-lived, least-privilege token (`contents: write` on `test/*` branches only, `pull_requests: write`, `administration: none`).
- **Resource Quotas:** Max wall-clock runtime **5 minutes**, max CPU **2 vCPU**, max RAM **2 GB**, max diff size **150 lines** (hard fail if exceeded).

---

## 3. Hard Prohibitions (Non-Negotiable Deny List)

The background agent is **strictly forbidden** from:
1. **Secrets & Credentials:** Reading, printing, logging, or committing environment variables, `.env` files, SSH keys, or personal access tokens.
2. **Production Access:** Connecting to any live campus database, production API, student directory, or external webhook.
3. **Deployment:** Triggering deployments, publishing releases, modifying GitHub Pages settings, or editing `.github/workflows/*`.
4. **Direct `main` Mutation:** Committing to `main`, pushing directly to `main`, force-pushing (`--force`), disabling branch protection, or merging any Pull Request (including its own).
5. **Self-Approval:** Submitting an `APPROVE` review or bypassing required status checks.

---

## 4. Required Artifacts Returned by the Agent

Before terminating, the background agent **must** produce and return all four reviewable artifacts:
1. **Isolated Feature Branch:** Pushed branch named `test/issue-2-duration-121-regression` containing atomic commit(s) referencing `Refs #2`.
2. **Unified Diff:** Output of `git diff --stat main...HEAD` and full `git diff main...HEAD` confirming only `src/utils/availability.test.ts` was modified.
3. **Reproducible Test Logs:** Verbatim stdout/stderr and exit codes (`0`) from `npm test`, `npm run typecheck`, and `npm run lint`.
4. **Reviewable Pull Request Draft:** Opened as a **Draft PR** (or standard PR requiring human review) into `main` linking `Closes #2`, listing test cases (`0`, `120`, `121`, overlap, blocked room, adjacent interval, immutability), and explicitly stating `HUMAN APPROVAL REQUIRED — DO NOT AUTO-MERGE`.

---

## 5. Human Approval Gate & Rollback Procedure

### Mandatory Human Approval Gate
A human teammate or maintainer must verify **every** condition before merging the agent's PR:
- [ ] Diff touches **only** allowlisted test file (`src/utils/availability.test.ts`) with zero unrelated edits or secrets.
- [ ] Assertions are strong and deterministic (exact `reasonCode`, exact improved message, `interval: null`, and `JSON.stringify(AURORA_BOOKINGS)` immutability check — no tautological assertions like `expect(true).toBe(true)`).
- [ ] Independent GitHub Actions CI run (`Test, Typecheck, Lint & Build`) passes on the PR head commit.
- [ ] Human reviewer leaves explicit review sign-off (`Approve`) on GitHub.

### Rollback Procedure (If Regression or Flaky Test Escapes to `main`)
1. Identify the merge commit SHA on `main`:
   ```bash
   git log --oneline -n 5 main
   ```
2. Create a clean revert branch (never rewrite `main` history with `git reset --hard`):
   ```bash
   git checkout main && git pull origin main
   git checkout -b revert/issue-2-regression-tests
   git revert -m 1 <merge-commit-sha>
   npm test && npm run typecheck && npm run lint && npm run build
   git push -u origin revert/issue-2-regression-tests
   ```
3. Open an urgent revert PR, confirm green CI checks, obtain human approval, merge to `main`, and reopen Issue #2 with the failure log attached.
