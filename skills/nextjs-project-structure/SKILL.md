---
name: nextjs-project-structure
description: >-
  Enforces a Next.js App Router project architecture and standard stack: page
  routes in `src/app/(pages)/`, feature modules in `src/features/<feature>/`,
  shared code promotion rules, `src/lib/` utilities and `config.ts`, root
  `env.ts` validated with `@t3-oss/env-nextjs`, and kebab-case naming. Also
  routes to reference guides for Tailwind v4 tokens, Base UI, Hugeicons, CVA,
  Zustand, Boneyard skeletons, Biome, and maintenance scripts. Use whenever
  scaffolding or configuring a Next.js project, creating routes, features,
  components, stores, loading skeletons, or deciding where a file belongs. Do
  NOT use for non-Next.js repos, backend-only packages, or pure copywriting.
---

# Next.js Project Structure & Stack

Enforce this layout, naming convention, and reference routing whenever creating, moving, or configuring files in a Next.js App Router project.

## Reference Routing

Read the matching reference file **before** writing code in that area:

| Task / Condition                                                                             | Read First                         |
| -------------------------------------------------------------------------------------------- | ---------------------------------- |
| Styling, theme variables, dark mode, or `src/styles/global.css`                              | `references/styling-and-tokens.md` |
| Adding UI primitives, icons, CVA variants, or `MaxWidthWrapper`                              | `references/ui-stack.md`           |
| Looking up `@base-ui/react` component or handbook docs                                       | `references/base-ui-docs.md`       |
| Setting up Biome, `.vscode/`, `package.json` scripts, or `scripts/*.mts`                     | `references/tooling-and-biome.md`  |
| Creating or debugging Zustand stores or async store actions                                  | `references/zustand-patterns.md`   |
| Adding loading states or skeletons (only if `boneyard-js` is in `package.json` or requested) | `references/boneyard-skeletons.md` |

## 1. Top-Level Layout

```text
env.ts                          # project root, next to next.config.ts
next.config.ts
biome.json
package.json
boneyard.config.json            # only with Boneyard
.vscode/
├── extensions.json
└── settings.json
scripts/
├── clean-modules.mts
└── fix-and-check.mts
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
│       └── <segment>/
│           └── page.tsx
├── bones/                      # only with Boneyard, generated
├── features/
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       ├── actions/
│       ├── queries/
│       ├── types/
│       └── constants/
├── components/
│   ├── boneyard.tsx            # only with Boneyard
│   ├── max-width-wrapper.tsx
│   └── ui/
│       └── icon.tsx
├── hooks/
├── types/
├── styles/
│   └── global.css
└── lib/
    ├── config.ts
    ├── utils.ts
    └── <file-name>.ts
```

## 2. Routes (`src/app/`)

- Put every UI page inside the `(pages)` route group: `src/app/(pages)/...`.
- Put route handlers in `src/app/api/`.
- Keep special files at the `src/app/` root: `layout.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`.
- Keep route files thin—compose and import UI/logic from `src/features/<feature>/`.
- Keep global styles in `src/styles/global.css` and import it in `src/app/layout.tsx`:

```ts
import "@/styles/global.css";
```

## 3. Features (`src/features/<feature>/`)

- Create one kebab-case folder per feature (e.g., `src/features/auth/`).
- Keep all code used only by that feature inside its folder.
- Create only the subfolders you actually need:
  - `components/` — feature UI components
  - `hooks/` — feature hooks
  - `actions/` — server actions
  - `queries/` — data fetching
  - `types/` — TypeScript types
  - `constants/` — feature constants

Example:

```text
src/features/auth/
├── components/
│   ├── login-form.tsx
│   └── auth-card.tsx
├── hooks/
│   └── use-session.ts
├── actions/
│   └── sign-in.ts
└── types/
    └── auth.ts
```

## 4. Shared Code Promotion

- Code used by **one** feature stays inside that feature.
- As soon as **two or more** features import the same file, move it to a shared folder and update all imports:

| Shared File                                                                                | Destination              |
| ------------------------------------------------------------------------------------------ | ------------------------ |
| Small reusable UI primitive (`button.tsx`, `card.tsx`, `icon.tsx`)                         | `src/components/ui/`     |
| Shared composite component (`site-header.tsx`, `site-footer.tsx`, `max-width-wrapper.tsx`) | `src/components/`        |
| Shared hook                                                                                | `src/hooks/`             |
| Shared type                                                                                | `src/types/`             |
| Shared library / client (`db.ts`, `auth.ts`, `fonts.ts`, `config.ts`)                      | `src/lib/<file-name>.ts` |

## 5. Lib & App Config (`src/lib/`)

- Place shared clients and helpers directly in `src/lib/` named after what they provide (`src/lib/db.ts`, `src/lib/auth.ts`, `src/lib/fonts.ts`).
- Keep `cn` in `src/lib/utils.ts` and always import it as:

```ts
import { cn } from "@/lib/utils";
```

- Store static app-wide metadata and constants in `src/lib/config.ts`:

```ts
export const config = {
  name: "my-project",
  description: "Project description",
} as const;
```

Import it as `import { config } from "@/lib/config";`.

## 6. Environment (`env.ts`)

- Create `env.ts` in the project root next to `next.config.ts`.
- Install `@t3-oss/env-nextjs` and `zod`:

```bash
pnpm add @t3-oss/env-nextjs zod
```

- Define and export `env` using `createEnv`:

```ts
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {},
  client: {},
  experimental__runtimeEnv: {},
});
```

- Import `./env` at the top of `next.config.ts` using a relative path so variables validate at startup:

```ts
// next.config.ts
import "./env";
```

- Map `"@env": ["./env.ts"]` in `tsconfig.json` paths and import via `@env` in app code:

```ts
import { env } from "@env";
```

## 7. Naming Rules

- Use `kebab-case` for all files and folders (`auth-panel.tsx`, `use-social-login.ts`).
- Do **not** use `PascalCase` or `camelCase` filenames.
- Allowed exceptions:
  - Next.js route conventions: `[id]`, `[...slug]`, `(pages)`, `@slot`
  - Standard root files: `README.md`, `SKILL.md`, `LICENSE`, `Dockerfile`, `.env*`
- Never name a route or feature folder `.turbo`, `dist`, `.next`, `out`, or `coverage` (reserved by `scripts/clean-modules.mts`).

## 8. File Placement Quick Lookup

| What You Are Adding                | Where It Goes                                    |
| ---------------------------------- | ------------------------------------------------ |
| New page                           | `src/app/(pages)/<segment>/page.tsx`             |
| New API endpoint                   | `src/app/api/<segment>/route.ts`                 |
| 404 or error boundary              | `src/app/` root                                  |
| Single-feature component / hook    | `src/features/<feature>/components/` or `hooks/` |
| Code shared by 2+ features         | Shared folder from Section 4                     |
| Small reusable UI piece            | `src/components/ui/`                             |
| DB client, auth, fonts, app config | `src/lib/<file-name>.ts`                         |
| `cn` helper                        | `src/lib/utils.ts`                               |
| Environment schema                 | `env.ts` (project root)                          |
| Maintenance script                 | `scripts/<file-name>.mts`                        |
| Editor settings                    | `.vscode/`                                       |

## 9. Verification

Before finishing any structural or setup task, run:

```bash
pnpm script:check:all
```

Confirm Biome formatting/linting and TypeScript typechecking pass with zero errors.
