# AGENTS.md — Smart Campus Room Availability Checker (Playbook v2.0)

## Project & Scope Boundary
- **Single-Room Prototype**: Client-side React + TypeScript room availability checker evaluating one selected campus room at a time against static fictional booking fixtures and a fixed current time (`CURRENT_TIME_MINUTES`).
- **Forbidden Scope Creep**: Do NOT add login, authentication, user accounts, databases, backend APIs, or booking creation/persistence.

## Security, Privacy & Environment Guardrails
- **No Secrets or Credentials**: Never read, generate, or commit API keys, tokens, `.env` secrets, or host credentials (`.env.example` documents that zero runtime secrets are required).
- **No Real Personal Data (PII)**: Fixture fields such as `bookedBy` in `src/data.ts` must strictly use fictional student/club labels (no real names, student IDs, emails, or phone numbers).
- **No External Deployments**: Agents must NOT run external deployment CLIs (`vercel`, `netlify`, `firebase deploy`), open external network tunnels, or push to remote production branches.

## Acceptance Contract (Preserve AC1–AC6)
- **AC1 (Time Order, Bounds & Finite Check)**: Reject non-finite/non-integer values (`NaN`, `Infinity`), out-of-day bounds (`start < 0` or `end > 1440`), invalid order (`start >= end`), and past/present requests (`start <= currentTime`).
- **AC2 (Maximum Duration)**: Reject intervals where `(end - start) > 120` minutes.
- **AC3 (Blocked Room)**: Reject all requests when `room.blocked === true`.
- **AC4 (Overlap vs. Touching Endpoints)**: Reject overlapping intervals (`start < b.end && end > b.start`), but allow intervals touching only at endpoints (`end === b.start` or `start === b.end`).
- **AC5 (Fixture Immutability)**: Never mutate `SAMPLE_ROOMS` or `SAMPLE_BOOKINGS`; keep fixtures deep-frozen (`Object.freeze`).
- **AC6 (Responsive UI Feedback)**: Maintain clear, accessible validation feedback across desktop and mobile viewports.

## Engineering Rules
- Prefer pure functions and minimal module boundaries (`src/utils/booking.ts` decoupled from React UI components).
- Use at most 2 justified patterns:
  1. **Pure Module Boundary & Single-Source-of-Truth Fixtures** (`src/utils/booking.ts` + `src/data.ts`).
  2. **Input Normalization Adapter** (`normalizeBookingInterval` converting `{start, end}` or `{startTime, endTime}` into validated minute intervals).
- Avoid over-engineering (`Singleton`, `Factory`, `Strategy`, or deep class hierarchies).

## Safe Verification Commands (Mandatory Gate)
Run all checks before proposing acceptance:
- **Unit & Regression Tests**: `npm test` (or `npx vitest run`)
- **Static Type Check**: `npm run typecheck` (`tsc --noEmit`)
- **Linter**: `npm run lint`
- **Production Build**: `npm run build`
- **Reporting Rule**: Never present an unexecuted test as a passed test. Record exact commands, verbatim outputs, and any checks not run.

## Background Agent Isolation & Human Approval Gate
When a coding agent runs asynchronously or in the background:
1. **Isolated Workspace**: Must run in an isolated Git branch/worktree (`git worktree`) and sandboxed environment without shared port or branch conflicts.
2. **Read-Only Audit First**: Inspect code and update the Risk Register before proposing patches.
3. **Human Approval Gate**: Present a minimal unified diff (`git diff`), changed-file summary, and real test/build logs; wait for explicit human review and approval before merging.
