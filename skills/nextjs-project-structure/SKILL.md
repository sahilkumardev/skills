---
name: nextjs-project-structure
description: "Folder structure and stack setup for Next.js projects. Use when starting a Next.js app, adding a feature, page, route handler, env variable, or tool to one, writing code comments, or deciding where a file should live."
---

# Next.js Project Structure & Stack

## Workflow

1. **Inspect.** Read `package.json` and the existing folders. Note the structure in use and what is already set up.
2. **Pick the structure.** Before creating anything, ask the user which one they want:
   - `Feature-based`
   - `Simple / type-based`
   - `Hybrid`

   Skip this if the task adds no files or folders. Don't ask again once it is chosen. If the project already follows one clearly, say which and confirm it.

3. **Pick the setup.** Ask what they want to set up, offering only **Setup** references that are **not already applied**. If the request already names the task, skip this question.
4. **Read.** Read every reference that matches the task before writing code.
5. **Change.** Make only the requested change.
6. **Verify.** Run `pnpm script:check:lint` (it rewrites files with Biome). If the script is missing, run the project's own lint and typecheck.

When the user asks to set up something else later, repeat from step 3. Check the project again, so finished options stay off the list.

## Structures

| Structure           | Where code goes                                                                                            |
| :------------------ | :--------------------------------------------------------------------------------------------------------- |
| Feature-based       | `src/features/<feature>/`. Move code to a shared folder when a second feature imports it.                  |
| Simple / type-based | Grouped by kind: `src/components/`, `src/hooks/`, `src/lib/`. No `features/` folder.                       |
| Hybrid              | Type-based by default. Create `src/features/<feature>/` once a domain needs its own components plus logic. |

## Core Rules

These apply to every structure.

- Pages live in `src/app/(pages)/` and route handlers in `src/app/api/`. Keep route files thin.
- Use kebab-case for files and folders.
- Import `cn` from `@/lib/utils` and `env` from `@env`.
- Use `pnpm`.
- Use clear names. Comment only to explain why. Use JSDoc for env variables, and for exports whose name and types don't say enough (see `jsdoc.md`).
- Create files, folders, and dependencies only when needed.

## Existing Projects

- Follow these rules for new code.
- **NEVER** migrate libraries, rename or move existing files, or overwrite config unless the user asks.
- If the project conflicts with this skill, say so and ask which to follow.

## Reference Routing

All paths are inside `references/`. If no row matches the task, follow the Core Rules and don't guess a reference file.

### Setup

| Task                                                            | Read                     | Already applied when                                            |
| :-------------------------------------------------------------- | :----------------------- | :-------------------------------------------------------------- |
| Choose a folder structure, or decide where a file goes          | `folder-structure.md`    | `src/` already follows one of the three structures              |
| Set up env variables, or add one                                | `env.md`                 | `env.ts` exists at the project root                             |
| Set up Biome, maintenance scripts, Repomix, or VS Code settings | `tooling.md`             | `biome.json` and `scripts/check-lint.mts` exist                 |
| Set up `cn`, app config, or a shared client in `src/lib/`       | `lib.md`                 | `src/lib/utils.ts` and `src/lib/config.ts` exist                |
| Set up loading skeletons (`boneyard-js`)                        | `boneyard.md`            | `src/components/boneyard.tsx` exists                            |
| Add a form or validate input (TanStack Form + Zod)              | `forms.md`               | `@tanstack/react-form` is in `package.json`                     |
| Add icons or brand logos                                        | `icons.md`               | `src/components/ui/icon.tsx` exists                             |
| Add a dialog, menu, select, tooltip or other primitive          | `base-ui.md`             | `@base-ui/react` is in `package.json`                           |
| Add shared client state (Zustand)                               | `zustand.md`             | `zustand` is in `package.json`                                  |
| Name things or decide whether to comment                        | `naming-and-comments.md` | Always applies; read it before writing code                     |
| Add a variant component or a layout wrapper                     | `cva-and-layout.md`      | `src/components/ui/button.tsx` exists                           |
| Set up theme tokens, dark mode, or Tailwind styling rules       | `styling.md`             | `src/styles/global.css` has an `@theme` block                   |
| Clean up the starter (home page, default icons, README)         | `setup.md`               | `public/next.svg` is gone and `src/app/(pages)/page.tsx` exists |

### Conventions

Read these when the task involves them. Don't offer them as setup options.

| Task                                     | Read                     |
| :--------------------------------------- | :----------------------- |
| Write or improve comments                | `jsdoc.md`               |
| Choose or add a library                  | `library.md`             |
| Name things or decide whether to comment | `naming-and-comments.md` |

<!--
New reference: add one row to Setup (something installed or created once)
or Conventions (a rule for writing code).
-->
