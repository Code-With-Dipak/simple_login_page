# simple_login_page

A simple, responsive login page that signs people in with the existing TaskMagix authentication API.
It has no login system of its own: TaskMagix checks the password and keeps the session in an
HttpOnly cookie. Nothing about the login is saved in browser storage.

Built with Next.js, React, Tailwind, react-hook-form and zod, the same stack as TaskMagix.

## Run it

You need Node 22 or newer, pnpm, and a running TaskMagix backend.

1. `pnpm install`
2. Copy `.env.example` to `.env.local` and set the address of the TaskMagix backend.
3. Let TaskMagix accept this page: add `http://localhost:3200` to `CORS_ORIGIN` in TaskMagix's
   `backend/.env`, after the address that is already there, and restart that backend:
   `CORS_ORIGIN=http://localhost:3100,http://localhost:3200`
4. `pnpm dev`, then open http://localhost:3200

Without step 3 TaskMagix refuses the page and it says "TaskMagix cannot be reached right now".

## Test it

| Command | What it checks |
|---|---|
| `pnpm typecheck` | Types |
| `pnpm test` | Form rules and error messages |
| `pnpm e2e` | The page in Chromium, against the real TaskMagix backend |
| `pnpm build` | The production build |

`pnpm e2e` needs a TaskMagix account without 2-step login. Set `E2E_EMAIL` and `E2E_PASSWORD`, or
keep a git-ignored `demo-accounts.local.json`. Tests named "simulated" fake the server's answer
(too many tries, account off, server down, 2-step login); the others use the real server.

## Where things are

- `src/features/auth/`: the form, its rules, the API client and the error messages
- `src/components/`: the page layout and the form components
- `src/lib/config.ts`: the only file that reads environment variables

## Limits

- An account with 2-step login is sent to the TaskMagix website to enter its code.
- An account whose email is not confirmed is told so; confirming happens in TaskMagix.
