# P3-01: Inspect and identify the existing authentication API

- **Task ID:** #25 in TaskMagix (plan reference P3-T1)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 3 – Backend Authentication Integration (`phase_3`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Find the TaskMagix routes for sign-in, session and sign-out, and write a typed client for them.

## Depends on

- P2-04 (#22) Implement loading, error, and success states

## Requirements

- Use the existing routes only
- No new backend code

## Implementation steps

1. Find the sign-in, session and sign-out routes.
2. Call each one on the running server.
3. Write the typed client with cookies and a time limit.

## Acceptance criteria

- [x] Each route is confirmed against the running server
- [x] The client sends the session cookie

## Subtasks

- [x] #26 Confirm the routes and their answers
- [x] #27 Write the typed API client

## Testing

- `pnpm e2e e2e/success.spec.ts` uses all three routes.

## Related files

- `src/features/auth/auth.api.ts`
