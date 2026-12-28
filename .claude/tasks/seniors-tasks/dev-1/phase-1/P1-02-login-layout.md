# P1-02: Create responsive login page layout

- **Task ID:** #4 in TaskMagix (plan reference P1-T2)
- **Project:** Simple Login Page Demo (P-1, company simple-login-demo)
- **Phase:** Phase 1 – Project Setup and UI Foundation (`phase_1`)
- **Assignee:** Dev 1
- **Created by:** Demo Owner
- **Priority:** High
- **Status:** Done (read from TaskMagix on 2026-12-28; TaskMagix has the live status)
- **Estimate:** 90 minutes
- **Branch / PR:** none yet, the work is not committed

## Description

Build the page frame: a brand panel beside the form on a desktop, and a single column on a phone.

## Depends on

- P1-01 (#1) Inspect existing frontend structure and authentication flow

## Requirements

- Semantic page landmarks and one main heading
- No sideways scrolling from 320 px wide

## Implementation steps

1. Build the brand panel and the form column as a grid.
2. Hide the panel below 1024 px and show the logo above the form.

## Acceptance criteria

- [x] Two columns at 1440 px, one column at 390 px
- [x] The page has one main landmark and one h1

## Subtasks

- [x] #5 Build the brand panel and the form column
- [x] #6 Collapse to one column on small screens

## Testing

- `pnpm e2e e2e/layout.spec.ts`

## Related files

- `src/components/LoginLayout.tsx`
- `src/app/page.tsx`
