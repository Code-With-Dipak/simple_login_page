# P3-02: Connect the login form with the existing authentication API

- **Task ID:** #28 in TaskMagix (plan reference P3-T2)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 3 – Backend Authentication Integration (`phase_3`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 75 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Send the form to the TaskMagix sign-in route and act on the answer.

## Depends on

- P3-01 (#25) Inspect and identify the existing authentication API

## Requirements

- POST /v1/auth/sign-in/email
- Accounts with 2-step login are sent to TaskMagix to finish

## Implementation steps

1. Call sign-in on submit.
2. Read the session again to prove the login.
3. Show the 2-step note when TaskMagix asks for a code.

## Acceptance criteria

- [x] A real account signs in from the page
- [x] A 2-step answer is never shown as signed in

## Subtasks

- [x] #29 Call the sign-in route on submit
- [x] #30 Handle the 2-step answer

## Testing

- `pnpm e2e e2e/success.spec.ts`
- `pnpm e2e -g "2-step"`

## Related files

- `src/features/auth/LoginScreen.tsx`
- `src/features/auth/auth.api.ts`
