# Project Structure & Naming

## Layout

```text
env.ts                      # beside next.config.ts (see env-setup.md)
next.config.ts
boneyard.config.json        # only with Boneyard
.vscode/
scripts/                    # see tooling-and-scripts.md
src/
├── app/
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── global-error.tsx
│   ├── loading.tsx
│   ├── api/
│   └── (pages)/
│       ├── page.tsx
│       └── <segment>/page.tsx
├── bones/                  # only with Boneyard, generated
├── features/<feature>/
│   ├── components/
│   ├── hooks/
│   ├── actions/
│   ├── queries/
│   ├── schemas/
│   ├── stores/
│   ├── types/
│   └── constants/
├── components/
│   └── ui/
├── hooks/
├── stores/
├── types/
├── styles/global.css
└── lib/
```

Create folders and files only when needed.

## Routes

- **ALWAYS** put UI pages in `src/app/(pages)/` and route handlers in `src/app/api/`.
- **ALWAYS** keep the special files shown above at the `src/app/` root.
- **ALWAYS** keep route files thin; import from `src/features/<feature>/`.
- `error.tsx` and `global-error.tsx` need `"use client"`. `global-error.tsx` renders its own `<html>` and `<body>` and imports global styles itself.
- Import `@/styles/global.css` in `src/app/layout.tsx`.

## Features and Shared Code

Code used by one feature stays in that feature. When a second feature imports it, move it and update every import.

| Shared file                                  | Moves to             |
| :------------------------------------------- | :------------------- |
| Small UI piece (`button.tsx`, `card.tsx`)    | `src/components/ui/` |
| Larger component (`site-header.tsx`)         | `src/components/`    |
| Hook                                         | `src/hooks/`         |
| Store                                        | `src/stores/`        |
| Type                                         | `src/types/`         |
| Client, setup or helper (`db.ts`, `auth.ts`) | `src/lib/`           |

App-wide infrastructure (`db.ts`, `auth.ts`, `fonts.ts`, `config.ts`, `utils.ts`) starts in `src/lib/`.

## Naming

- **ALWAYS** use kebab-case for files and folders: `auth-panel.tsx`, `use-social-login.ts`.
- Exceptions: Next.js segments (`[id]`, `[...slug]`, `(pages)`, `@slot`), `README.md`, `SKILL.md`, `LICENSE`, `Dockerfile`, `.env*`.
- **NEVER** name a route or feature folder `.turbo`, `dist`, `.next`, `out` or `coverage`; the clean script deletes them.
