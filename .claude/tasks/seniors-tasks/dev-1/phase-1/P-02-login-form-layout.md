# P-02: Create Login Form Layout

- **Task ID:** #50 in TaskMagix (P-02)
- **Project:** Simple Login Page Demo - Workflow Test (P-2)
- **Phase:** Phase 1 – Login UI (`phase_1`)
- **Task title:** Create Login Form Layout
- **Created By:** Senior Developer
- **Assigned Developer:** Dev 1
- **Status:** Done in the repository on 2026-12-28 (TaskMagix has the live status and was not changed from here)
- **Branch / PR:** `feature/p-02-login-form-layout`, PR not opened yet
- **Technology Stack:** Next.js 16.5.1, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.3, react-hook-form ^7.93.0, zod ^4.6.7. Source: [package.json](../../../../../package.json) and [README.md](../../../../../README.md). TaskMagix has no Technology Stack field.

## Description

Create the login form layout and arrange the input fields properly.

## Implementation details

The layout was already in the repository from the earlier demo project (P-1), so it did not need rebuilding: [src/components/LoginLayout.tsx](../../../../../src/components/LoginLayout.tsx) is the page frame and [src/features/auth/LoginForm.tsx](../../../../../src/features/auth/LoginForm.tsx) arranges the fields.

Added for this task: [e2e/layout.spec.ts](../../../../../e2e/layout.spec.ts) now checks that the email field, password field and login button are stacked in that order and lined up, at 1440, 768, 390 and 320 px.

## Acceptance Criteria

- [x] The email field, password field and login button are in a clear order
- [x] The form fits on desktop and phone screens

## Testing

- `pnpm e2e e2e/layout.spec.ts` (5 passed on 2026-12-28)
