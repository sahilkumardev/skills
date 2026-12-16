# Libraries

Which library to use, and when.

## Rules

- **ALWAYS** check `package.json` first. If the project already has a library for the job, use it.
- **ALWAYS** install a library only when a feature needs it, with `pnpm add`.
- **NEVER** swap one library for another unless the user asks.
- If the job isn't listed here, ask before adding a dependency.

## App

| Library                    | Use when                                             | Don't use it for                     | Details  |
| :------------------------- | :--------------------------------------------------- | :----------------------------------- | :------- |
| `zod`                      | Validating forms, server actions, env, external data | Types that never need runtime checks |          |
| `@t3-oss/env-nextjs`       | Any env variable                                     |                                      | `env.md` |
| `cn`                       | Joining or overriding Tailwind classes               | A fixed class string                 | `lib.md` |
| `class-variance-authority` | A component with several variants or sizes           | A single on/off class                |          |
| `@base-ui/react`           | Accessible dialogs, menus, selects, popovers         | Plain buttons and inputs             |          |
| `@tanstack/react-form`     | Forms with validation or several fields              | A single input                       |          |
| `zustand`                  | Client state shared by distant components            | Local state, server data             |          |
| `motion`                   | Enter, exit, layout, and scroll animations           | A simple CSS hover transition        |          |
| `lenis`                    | Smooth scrolling, together with `motion`             | Ordinary pages and dashboards        |          |
| `boneyard-js`              | Loading skeletons                                    | A small spinner                      |          |
| `server-only`              | Files that must never reach the browser              | Client or shared helpers             | `lib.md` |

## Tooling

| Library          | Use when                              | Details      |
| :--------------- | :------------------------------------ | :----------- |
| `@biomejs/biome` | Linting and formatting                | `tooling.md` |
| `tsx`            | Running TypeScript scripts            | `tooling.md` |
| `axis-logger`    | Logging in scripts                    | `tooling.md` |
| `cross-spawn`    | Running commands from a script        | `tooling.md` |
| `repomix`        | Packing the repo into one file for AI | `tooling.md` |

## Notes

- `motion`: import from `motion/react`.
- Forms: pass the Zod schema to TanStack Form's `validators`, and validate again in the server action. If a project already uses `react-hook-form`, keep it.
- Skeletons: wrap `boneyard-js` once in `src/components/boneyard.tsx` and import that wrapper.
