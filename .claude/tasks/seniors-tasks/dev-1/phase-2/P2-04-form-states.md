# P2-04: Implement loading, error, and success states

- **Task ID:** #22 in TaskMagix (plan reference P2-T4)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 2 – Login Form Functionality (`phase_2`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** Normal
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 60 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Show what is happening while the form is sent and after the answer.

## Depends on

- P2-03 (#19) Add form validation

## Requirements

- One request at a time
- States are announced to screen readers

## Implementation steps

1. Show a spinner and "Logging in…" while sending.
2. Ignore a second submit.
3. Add the error banner and the logged-in view.

## Acceptance criteria

- [x] A second click while loading sends nothing
- [x] Error uses role alert and success uses role status

## Subtasks

- [x] #23 Loading state and double-submit guard
- [x] #24 Error banner and success view

## Testing

- `pnpm e2e -g "slow answer"`

## Related files

- `src/features/auth/LoginForm.tsx`
- `src/features/auth/LoginScreen.tsx`
- `src/components/ui/Button.tsx`
