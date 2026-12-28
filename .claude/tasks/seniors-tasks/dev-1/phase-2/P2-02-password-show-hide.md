# P2-02: Implement Password Show/Hide Functionality

- **Task ID:** #16 in TaskMagix (plan reference P2-T2)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 2 – Login Form Functionality (`phase_2`)
- **Assignee:** Dev 1
- **Assigned by:** Demo Owner
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 60 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Add the password field with a button that shows or hides what was typed.

## Depends on

- P1-03 (#7) Build reusable login form components

## Requirements

- The button never submits the form
- The button says what it does to a screen reader

## Implementation steps

1. Wrap `Input` in `PasswordInput`.
2. Add a `type="button"` toggle with a clear label.

## Acceptance criteria

- [x] The password is hidden at first and toggles both ways
- [x] The button works with the keyboard

## Subtasks

- [x] #17 Build the PasswordInput component
- [x] #18 Add the accessible show/hide button

## Testing

- `pnpm e2e e2e/layout.spec.ts` (keyboard test)

## Related files

- `src/components/ui/PasswordInput.tsx`
- `src/features/auth/LoginForm.tsx`
