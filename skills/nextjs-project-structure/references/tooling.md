# Tooling: Biome, Scripts, Repomix, VS Code

The files to copy are in this skill's `assets/` folder. Copy them, don't retype them.

## Rules

- **ALWAYS** merge into existing config. Never overwrite it, and ask before changing a conflicting value (including an existing `lint` or `format` script).
- **ALWAYS** keep both scripts directly in `scripts/`. They treat the parent folder as the project root.
- **NEVER** run `pnpm script:clean:modules` unless the user asks. Run it with `--dry-run` first.
- **NEVER** name a source folder `dist`, `out`, `coverage`, `.next`, or `.turbo`. The clean script deletes them at any depth.

## Setup

Needs Node 20.11 or newer.

### 1. Install

```bash
pnpm add -D @biomejs/biome tsx axis-logger cross-spawn repomix
```

- If pnpm reports an ignored build script for `esbuild`, run `pnpm approve-builds` and allow it.
- `cross-spawn` 8 includes types. On version 7, also add `@types/cross-spawn`.

### 2. Copy the files

| From `assets/`              | To                          |
| :-------------------------- | :-------------------------- |
| `biome.json`                | `biome.json`                |
| `scripts/check-lint.mts`    | `scripts/check-lint.mts`    |
| `scripts/clean-modules.mts` | `scripts/clean-modules.mts` |
| `repomix.config.json`       | `repomix.config.json`       |
| `vscode/extensions.json`    | `.vscode/extensions.json`   |
| `vscode/settings.json`      | `.vscode/settings.json`     |

In `repomix.config.json`, replace `<project-name>` with the `name` from `package.json`.

### 3. Add the scripts to `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "biome check --write .",
    "format": "biome format --write .",
    "typecheck": "tsc --noEmit",
    "script:generate:docs": "repomix",
    "script:check:lint": "tsx scripts/check-lint.mts",
    "script:clean:modules": "tsx scripts/clean-modules.mts"
  }
}
```

### 4. Finish

```bash
echo ".context/" >> .gitignore   # skip if already listed
pnpm exec biome migrate --write  # pins the schema to the installed version
pnpm script:check:lint
```

### 5. Starter cleanup (new projects only)

Ask first, then:

- Delete the default SVGs in `public/` and remove their uses from `page.tsx`.
- Replace the `create-next-app` README with the project name and a short description.

## Commands

| Command                                    | Does                                    |
| :----------------------------------------- | :-------------------------------------- |
| `pnpm lint`                                | Formats, fixes lint, sorts imports      |
| `pnpm format`                              | Formats only                            |
| `pnpm typecheck`                           | Checks types                            |
| `pnpm script:check:lint`                   | `lint`, then `typecheck`                |
| `pnpm script:check:lint --docs`            | Same, then regenerates the docs         |
| `pnpm script:generate:docs`                | Packs the repo into `.context/`         |
| `pnpm script:clean:modules --dry-run`      | Lists what would be deleted             |
| `pnpm script:clean:modules --keep-modules` | Deletes build output only               |
| `pnpm script:clean:modules`                | Deletes build output and `node_modules` |

## Pitfalls

- `lint` and `script:check:lint` rewrite files.
- Repomix needs `ignore.customPatterns`, not `ignore.patterns`.
- On Windows, stop dev servers before cleaning, or files stay locked.
- After a full clean, run `pnpm install`.
