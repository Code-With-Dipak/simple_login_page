# P1-03: Build reusable login form components

- **Task ID:** #7 in TaskMagix (plan reference P1-T3)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 1 – Project Setup and UI Foundation (`phase_1`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 90 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Write the Button, Input and FormField components the form is made from.

## Depends on

- P1-01 (#1) Inspect existing frontend structure and authentication flow

## Requirements

- FormField ties its label, hint and error to the control
- Button has a loading state that keeps keyboard focus

## Implementation steps

1. Write `FormField`: label, control and linked error.
2. Write `Input`.
3. Write `Button` with a loading state that keeps the focus.

## Acceptance criteria

- [x] Every input has a label a screen reader can read
- [x] An error message is linked to its input

## Subtasks

- [x] #8 Write FormField and Input
- [x] #9 Write Button with a loading state

## Testing

- `pnpm typecheck`
- `pnpm e2e` (the form tests use every component)

## Related files

- `src/components/ui/FormField.tsx`
- `src/components/ui/Input.tsx`
- `src/components/ui/Button.tsx`
