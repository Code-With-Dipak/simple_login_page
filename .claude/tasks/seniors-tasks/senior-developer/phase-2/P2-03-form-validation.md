# P2-03: Add form validation

- **Task ID:** #19 in TaskMagix (plan reference P2-T3)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 2 – Login Form Functionality (`phase_2`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 75 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Check the form in the browser before anything is sent.

## Depends on

- P2-01 (#13) Implement email/username input
- P2-02 (#16) Implement password input with show/hide functionality

## Requirements

- Email: required and well formed. Password: required
- Messages in plain words

## Implementation steps

1. Write the zod schema and its messages.
2. Connect it to react-hook-form.
3. Let the first wrong field take the focus.

## Acceptance criteria

- [x] An empty or wrong form sends no request
- [x] Focus moves to the first wrong field

## Subtasks

- [x] #20 Write the validation schema
- [x] #21 Show the messages and move the focus

## Testing

- `pnpm test`
- `pnpm e2e -g "never sent"`

## Related files

- `src/features/auth/login.schema.ts`
- `src/features/auth/login.schema.test.ts`
- `src/features/auth/LoginForm.tsx`
