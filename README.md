# skills

Reusable agent skills by [sahilkumardev](https://github.com/sahilkumardev).

Each skill is a small set of instructions an AI coding agent loads when a task matches, so it follows your conventions instead of guessing them.

## Install

Install every skill in this repo:

```bash
npx skills add sahilkumardev/skills
```

Or install one skill:

```bash
npx skills add sahilkumardev/skills --skill nextjs-project-structure
```

## Available Skills

| Skill                                                                    | What it does                                                                                         |
| :----------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| [`nextjs-project-structure`](./skills/nextjs-project-structure/SKILL.md) | Sets up and extends Next.js App Router projects: folder layout, stack, tooling and code conventions. |

## `nextjs-project-structure`

Use it when you start a Next.js app, add a feature, page, route handler or tool, or need to decide where a file belongs.

### How it works

1. The agent reads `package.json` and the existing folders.
2. It asks which structure you want: **Feature-based**, **Simple / type-based** or **Hybrid**.
3. It asks what you want to set up, and only offers options that are not already applied.
4. It reads the references that match the task, then makes the change.
5. It runs `pnpm script:check:lint`, or your project's own lint and typecheck if that script is missing.

In an existing project it follows these rules for new code only. It never migrates libraries, renames or moves files, or overwrites config unless you ask.

### What it covers

| Area                  | Reference                | Stack                                        |
| :-------------------- | :----------------------- | :------------------------------------------- |
| Folder structure      | `folder-structure.md`    | Feature-based, type-based or hybrid layouts  |
| Environment variables | `env.md`                 | `@t3-oss/env-nextjs`, Zod                    |
| Shared code & config  | `lib.md`                 | `cn`, app config, client singletons          |
| Tooling               | `tooling.md`             | Biome, maintenance scripts, Repomix, VS Code |
| Libraries             | `library.md`             | Which library to use, and when               |
| Styling & tokens      | `styling.md`             | Tailwind v4, semantic tokens, dark mode      |
| UI primitives         | `base-ui.md`             | `@base-ui/react`                             |
| Variants & layout     | `cva-and-layout.md`      | `cva`, `MaxWidthWrapper`                     |
| Icons                 | `icons.md`               | Hugeicons, Simple Icons                      |
| Forms                 | `forms.md`               | TanStack Form, Zod, server actions           |
| Client state          | `zustand.md`             | Zustand v5                                   |
| Loading skeletons     | `boneyard.md`            | `boneyard-js`                                |
| Naming & comments     | `naming-and-comments.md` | Naming rules, JSDoc vs `//`                  |
| JSDoc                 | `jsdoc.md`               | TypeScript-friendly JSDoc                    |
| Starter cleanup       | `setup.md`               | Home page, default `public/` icons, README   |

### Conventions it assumes

- `pnpm` as the package manager.
- Biome for linting and formatting.
- Tailwind v4 with semantic tokens.
- kebab-case files and folders.

## Repository Structure

Each skill uses progressive disclosure, so the agent loads only what the task needs:

```text
skills/
└── <skill-name>/
    ├── SKILL.md       # triggers, core rules, and routing to references
    ├── references/    # detailed guides, read only when relevant
    └── assets/        # files the references tell the agent to copy
```

- **`SKILL.md`** stays short. It says when the skill applies, lists the core rules, and routes each task to a reference.
- **`references/`** holds one guide per topic. Each guide is loaded only when the task matches it.
- **`assets/`** holds ready-made files, such as tooling configs and scripts, that a reference tells the agent to copy.

## Adding a Reference

1. Write `references/<topic>.md` with a **Rules** section first, then setup and examples.
2. Add one row to the Reference Routing table in `SKILL.md`: the task, the file, and how to tell it is already applied.
3. Add it to the table in this README.
