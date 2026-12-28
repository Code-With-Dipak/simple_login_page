# P3-04: Implement the existing session/token handling correctly

- **Task ID:** #34 in TaskMagix (plan reference P3-T4)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 3 – Backend Authentication Integration (`phase_3`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Rely on the TaskMagix session cookie: read it on load and end it on log out.

## Depends on

- P3-02 (#28) Connect the login form with the existing authentication API

## Requirements

- Nothing about the login is kept in browser storage
- The session is read from GET /v1/me

## Implementation steps

1. Read the session when the page opens.
2. Add Log out through the TaskMagix route.
3. Keep nothing in browser storage.

## Acceptance criteria

- [x] A reload keeps the person signed in
- [x] Log out ends the session on the server

## Subtasks

- [x] #35 Read the session on page load
- [x] #36 Add log out

## Testing

- `pnpm e2e e2e/success.spec.ts`

## Related files

- `src/features/auth/LoginScreen.tsx`
- `src/features/auth/auth.api.ts`
