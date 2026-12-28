# P4-01: Test successful login

- **Task ID:** #37 in TaskMagix (plan reference P4-T1)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 4 – Testing and Finalization (`phase_4`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Browser tests against the real TaskMagix server for the happy path.

## Depends on

- P3-04 (#34) Implement the existing session/token handling correctly

## Requirements

- No mocked sign-in
- Demo passwords stay out of the repository

## Implementation steps

1. Sign in with a real account.
2. Reload, log out, and try the old cookie again.
3. Check that browser storage is empty of login data.

## Acceptance criteria

- [x] Sign-in, reload and log out pass in a real browser
- [x] Browser storage holds no password or token

## Subtasks

- [x] #38 Write the sign-in and reload tests
- [x] #39 Write the log out and storage tests

## Testing

- `pnpm e2e e2e/success.spec.ts`

## Related files

- `e2e/success.spec.ts`
- `e2e/login-page.ts`
- `playwright.config.ts`
