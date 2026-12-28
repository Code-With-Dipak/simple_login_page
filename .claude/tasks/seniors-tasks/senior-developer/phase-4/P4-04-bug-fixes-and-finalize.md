# P4-04: Fix identified bugs and finalize the login page

- **Task ID:** #46 in TaskMagix (plan reference P4-T4)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 4 – Testing and Finalization (`phase_4`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Fix what the tests found, run everything again and write the README.

## Depends on

- P4-01 (#37) Test successful login
- P4-02 (#40) Test invalid credentials and validation errors
- P4-03 (#43) Test responsive design on desktop and mobile

## Requirements

- Every bug found is fixed or written down
- README says how to run and test the page

## Implementation steps

1. Fix what the tests found.
2. Run every check, with the browser tests on the production build.
3. Write the README.

## Acceptance criteria

- [x] Type check, unit tests, browser tests and build all pass
- [x] The README steps match the real commands

## Subtasks

- [x] #47 Fix the bugs that were found
- [x] #48 Final full run and README

## Testing

- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm e2e`

## Related files

- `README.md`
- `src/components/ui/Button.tsx`
- `vitest.config.mts`
