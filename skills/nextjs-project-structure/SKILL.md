---
name: nextjs-project-structure
description: >-
  Project structure and standard stack for Next.js App Router apps: folder
  layout, feature modules, kebab-case naming, env validation, Tailwind v4
  tokens, Base UI, icons, CVA, TanStack Form, Zustand, Boneyard skeletons,
  Biome, maintenance scripts and PRDs. Use whenever setting up a Next.js
  project, adding or moving a route, feature, component, form, store, style or
  loading state, deciding where a file belongs, or writing a PRD for a Next.js
  feature. Do not use for non-Next.js or backend-only projects.
---

# Next.js Project Structure & Stack

## Workflow

1. Check `package.json` and the existing folders.
2. Read every reference below that matches the task, before writing code.
3. Make the change.
4. Run `pnpm script:check:all` (it also rewrites files with Biome). If the script is missing, run the project's own lint and typecheck.

## Reference Routing

All paths are inside `references/`.

| Task                                                            | Read                     |
| :-------------------------------------------------------------- | :----------------------- |
| Creating, moving or placing files and folders                   | `project-structure.md`   |
| Writing or editing any code                                     | `code-style.md`          |
| `src/lib/`, `cn`, app config, fonts, server clients             | `lib-and-config.md`      |
| Environment variables                                           | `env-setup.md`           |
| Styling, Tailwind classes, theme tokens, dark mode              | `styling-and-tokens.md`  |
| Variants, buttons, page width                                   | `cva-and-layout.md`      |
| Dialogs, menus, selects and other primitives                    | `base-ui.md`             |
| Interface or brand icons                                        | `icons.md`               |
| Forms and validation                                            | `forms.md`               |
| Shared client state                                             | `zustand.md`             |
| Loading states, only if `boneyard-js` is installed or requested | `boneyard.md`            |
| Project setup, Biome, scripts, editor settings, Repomix         | `tooling-and-scripts.md` |

Copy setup files from `assets/` as described in `tooling-and-scripts.md`.

## Core Rules

- Pages live in `src/app/(pages)/`; route handlers in `src/app/api/`. Keep route files thin.
- Feature code lives in `src/features/<feature>/`. Move it to a shared folder when a second feature imports it.
- Files and folders use kebab-case.
- Import `cn` from `@/lib/utils` and `env` from `@env`.
- Use `pnpm`.
- Use clear names; comment only to explain why.
- Create files, folders and dependencies only when needed.

## Existing Projects

- Follow these rules for new code.
- **NEVER** migrate libraries, rename or move existing files, or overwrite config unless the user asks.
- If the project conflicts with this skill, say so and ask which to follow.
