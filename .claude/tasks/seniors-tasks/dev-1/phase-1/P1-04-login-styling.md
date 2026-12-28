# P1-04: Implement login page styling and responsive design

- **Task ID:** #10 in TaskMagix (plan reference P1-T4)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 1 – Project Setup and UI Foundation (`phase_1`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** Normal
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 60 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Apply the TaskMagix colours, radius and focus style to the page and the components.

## Depends on

- P1-02 (#4) Create responsive login page layout
- P1-03 (#7) Build reusable login form components

## Requirements

- Use the TaskMagix colour variables, no new palette
- Respect the "reduce motion" preference

## Implementation steps

1. Copy the TaskMagix RGB palette for light and dark mode.
2. Style the panel, the card and the focus ring from those variables.

## Acceptance criteria

- [x] Colours come only from the theme variables
- [x] Keyboard focus is always visible

## Subtasks

- [x] #11 Bring over the theme variables
- [x] #12 Style the panel, card and focus states

## Testing

- `pnpm e2e e2e/layout.spec.ts` checks light and dark and saves screenshots in `test-results/screens/`.

## Related files

- `src/app/globals.css`
- `src/components/LoginLayout.tsx`
