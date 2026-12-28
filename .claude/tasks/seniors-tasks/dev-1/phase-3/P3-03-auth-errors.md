# P3-03: Handle authentication errors and invalid credentials

- **Task ID:** #31 in TaskMagix (plan reference P3-T3)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 3 – Backend Authentication Integration (`phase_3`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 75 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Turn every failed answer into one clear and safe message.

## Depends on

- P3-02 (#28) Connect the login form with the existing authentication API

## Requirements

- Never say whether an email has an account
- Cover wrong password, too many tries, unconfirmed email, account off, server down

## Implementation steps

1. Map each status and code to one message.
2. Clear the password and focus it after a refusal.

## Acceptance criteria

- [x] A wrong password and an unknown email give the same message
- [x] No raw server text is shown

## Subtasks

- [x] #32 Map each failure to a message
- [x] #33 Clear the password after a failed try

## Testing

- `pnpm test`
- `pnpm e2e e2e/refusals.spec.ts`

## Related files

- `src/features/auth/login-errors.ts`
- `src/features/auth/login-errors.test.ts`
- `src/features/auth/LoginForm.tsx`
