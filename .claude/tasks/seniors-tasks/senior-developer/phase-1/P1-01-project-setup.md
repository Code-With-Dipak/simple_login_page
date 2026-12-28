# P1-01: Inspect existing frontend structure and authentication flow

- **Task ID:** #1 in TaskMagix (plan reference P1-T1)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 1 – Project Setup and UI Foundation (`phase_1`)
- **Assignee:** Senior Developer
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 60 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Read how the TaskMagix frontend is built and how its login works, then set up the demo app with the same stack.

## Depends on

Nothing.

## Requirements

- Same stack as TaskMagix: Next.js, React, TypeScript, Tailwind, react-hook-form, zod
- No change to the TaskMagix code

## Implementation steps

1. Read the TaskMagix login form, API client and theme.
2. Create the Next.js app with the same main libraries.
3. Read the API address from the environment in one file.

## Acceptance criteria

- [x] The app installs, type-checks and starts
- [x] The API address comes from configuration, not from code

## Subtasks

- [x] #2 Map the existing login form, API client and theme
- [x] #3 Create the app skeleton with the same stack

## Testing

- `pnpm typecheck` passes.
- `pnpm dev` serves the page on http://localhost:3200.

## Related files

- `package.json`
- `next.config.ts`
- `tsconfig.json`
- `src/lib/config.ts`
- `.env.example`
