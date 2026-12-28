# P4-03: Test responsive design on desktop and mobile

- **Task ID:** #43 in TaskMagix (plan reference P4-T3)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 4 – Testing and Finalization (`phase_4`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** Normal
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Check the page at desktop, tablet and phone sizes, and with the keyboard only.

## Depends on

- P3-03 (#31) Handle authentication errors and invalid credentials
- P3-04 (#34) Implement the existing session/token handling correctly

## Requirements

- 1440, 768, 390 and 320 px wide

## Implementation steps

1. Check 1440, 768, 390 and 320 px.
2. Go through the form with the keyboard only.

## Acceptance criteria

- [x] No sideways scrolling at any size
- [x] The whole form works with the keyboard

## Subtasks

- [x] #44 Write the size tests and look at screenshots
- [x] #45 Write the keyboard test

## Testing

- `pnpm e2e e2e/layout.spec.ts`

## Related files

- `e2e/layout.spec.ts`
