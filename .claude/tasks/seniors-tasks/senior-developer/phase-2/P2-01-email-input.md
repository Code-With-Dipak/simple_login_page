# P2-01: Implement email/username input

- **Task ID:** #13 in TaskMagix (plan reference P2-T1)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 2 – Login Form Functionality (`phase_2`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 45 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Add the email field. TaskMagix signs people in by email only, so there is no separate username.

## Depends on

- P1-03 (#7) Build reusable login form components

## Requirements

- Email keyboard on phones and browser autofill
- Spaces around the email are removed

## Implementation steps

1. Add the email field to the form.
2. Turn on browser autofill and the phone email keyboard.
3. Trim the value in the schema.

## Acceptance criteria

- [x] The field has type email and autocomplete email
- [x] " a@b.com " is sent as "a@b.com"

## Subtasks

- [x] #14 Add the field and register it with the form
- [x] #15 Trim the value before it is checked

## Testing

- `pnpm test` (email is trimmed)

## Related files

- `src/features/auth/LoginForm.tsx`
- `src/features/auth/login.schema.ts`
