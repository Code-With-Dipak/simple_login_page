# P4-02: Test invalid credentials and validation errors

- **Task ID:** #40 in TaskMagix (plan reference P4-T2)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 4 – Testing and Finalization (`phase_4`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Browser and unit tests for everything that must be refused.

## Depends on

- P3-03 (#31) Handle authentication errors and invalid credentials

## Requirements

- Real wrong-password answer from the server
- Unit tests for the rules and the messages

## Implementation steps

1. Test a wrong password and an unknown email on the real server.
2. Simulate the answers a healthy server cannot give.
3. Unit test the rules and messages.

## Acceptance criteria

- [x] Wrong password, unknown email and bad form are all tested
- [x] The server-down message is tested

## Subtasks

- [x] #41 Write the unit tests
- [x] #42 Write the browser tests for refusals

## Testing

- `pnpm test`
- `pnpm e2e e2e/refusals.spec.ts`

## Related files

- `e2e/refusals.spec.ts`
- `src/features/auth/login.schema.test.ts`
- `src/features/auth/login-errors.test.ts`
