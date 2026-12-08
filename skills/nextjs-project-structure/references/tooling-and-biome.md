# Project Tooling, Scripts & Biome

## 1. Biome Setup

Install Biome if it is not already in `devDependencies`:

```bash
pnpm add -D @biomejs/biome
```

- If `biome.json` or `biome.jsonc` already exists, merge these settings, keep the project's existing entries, and ask before changing any conflicting value.
- Otherwise, create `biome.json` in the project root:

```json
{
  "$schema": "[https://biomejs.dev/schemas/latest/schema.json](https://biomejs.dev/schemas/latest/schema.json)",
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true
  },
  "files": {
    "ignoreUnknown": true,
    "includes": [
      "**",
      "!node_modules",
      "!.next",
      "!dist",
      "!build",
      "!.claude",
      "!.agents",
      "!.grok",
      "!src/generated",
      "!src/bones"
    ]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2
  },
  "css": {
    "parser": {
      "tailwindDirectives": true
    }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "preset": "recommended"
    },
    "domains": {
      "next": "recommended",
      "react": "recommended"
    }
  },
  "assist": {
    "enabled": true,
    "actions": {
      "source": {
        "organizeImports": {
          "level": "on",
          "options": {
            "groups": [
              ":NODE:",
              ":BLANK_LINE:",
              ":PACKAGE:",
              ":BLANK_LINE:",
              ":ALIAS:",
              ":BLANK_LINE:",
              ":PATH:"
            ]
          }
        }
      }
    }
  }
}
```

Sync the schema and config with the installed Biome version:

```bash
pnpm exec biome migrate --write
```

## 2. Maintenance Scripts & Dependencies

Install the script dev dependencies (requires Node `>= 20.11`):

```bash
pnpm add -D tsx axis-logger cross-spawn
```

Merge these entries into `scripts` in `package.json` (never replace the whole file; keep existing scripts and ask before changing conflicts):

```json
{
  "check": "biome check .",
  "check:fix": "biome check --write .",
  "typecheck": "tsc --noEmit",
  "script:check:all": "tsx scripts/fix-and-check.mts",
  "script:clean:modules": "tsx scripts/clean-modules.mts"
}
```

### Script Commands

| Command | Behavior |
| --- | --- |
| `pnpm script:check:all` | Runs `check:fix`, then `typecheck` |
| `pnpm script:clean:modules --dry-run` | Lists folders that would be removed |
| `pnpm script:clean:modules --keep-modules` | Removes build output, keeps `node_modules` |
| `pnpm script:clean:modules` | Removes build output and `node_modules` |

### Rules for `scripts/`

- Keep scripts one level below the project root in `scripts/fix-and-check.mts` and `scripts/clean-modules.mts`.
- `clean-modules.mts` matches `.turbo`, `dist`, `.next`, `out`, and `coverage` at any depth—never name a route or feature folder after them.
- Always run `--dry-run` first, and never run `pnpm script:clean:modules` without the user asking.

## 3. Editor Settings (`.vscode/`)

If `.vscode/extensions.json` or `.vscode/settings.json` already exists, merge into it without overwriting project-specific entries.

### `.vscode/extensions.json`

```json
{
  "recommendations": ["biomejs.biome", "bradlc.vscode-tailwindcss"]
}
```

### `.vscode/settings.json`

```json
{
  "editor.defaultFormatter": "biomejs.biome",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.biome": "explicit",
    "source.organizeImports.biome": "explicit"
  }
}
```

## 4. Starter Cleanup

- Delete default starter SVGs from `public/`.
- If `README.md` still has default framework starter boilerplate, replace it with only the project name and description.