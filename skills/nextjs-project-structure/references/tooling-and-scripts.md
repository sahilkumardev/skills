# Project Tooling, Scripts, Repomix & Editor Setup

Standardizes Biome formatting/linting, repository maintenance scripts, Repomix AI-context generation, VS Code workspace settings, and starter cleanup for Next.js App Router projects.

## Rules

- **ALWAYS** merge into existing `biome.json`, `package.json`, `repomix.config.json`, `.vscode/settings.json`, or `.vscode/extensions.json` files—never overwrite project-specific entries. Ask before changing any conflicting value.
- **ALWAYS** run `pnpm exec biome migrate --write` after creating or updating `biome.json` so the schema matches the installed Biome version.
- **ALWAYS** place maintenance scripts one level below the project root (`scripts/check-all.mts` and `scripts/clean-modules.mts`) because they resolve `ROOT_DIR` via `path.resolve(import.meta.dirname, "..")`.
- **ALWAYS** replace `<project-name>` in `repomix.config.json` with the actual project name from `package.json`, and ensure `.context/` is listed in `.gitignore`.
- **NEVER** use `ignore.patterns` in `repomix.config.json`—Repomix requires `ignore.customPatterns`.
- **NEVER** name a route or feature folder `.turbo`, `dist`, `.next`, `out`, or `coverage`—`clean-modules.mts` matches those directory names at any depth.
- **NEVER** run `pnpm script:clean:modules` unless the user explicitly asks, and **ALWAYS** run `--dry-run` first to preview matched paths.
- **ALWAYS** run `pnpm script:check:all` before finishing a task to verify formatting, linting, and TypeScript types.

## Setup Process

### 1. Install Biome

Requires Node `>= 20.11` (for `import.meta.dirname`). Install Biome if it is not already in `devDependencies`:

```bash
pnpm add -D @biomejs/biome
```

### 2. Configure `biome.json`

Create `biome.json` in the project root (or merge into an existing `biome.json` / `biome.jsonc`):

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
      "!.context",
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

Sync the schema version with the installed Biome binary:

```bash
pnpm exec biome migrate --write
```

### 3. Install Script & Repomix Dependencies and Add `package.json` Scripts

```bash
pnpm add -D tsx axis-logger cross-spawn repomix
```

Merge these entries into `scripts` in `package.json` without removing existing scripts:

```json
{
  "scripts": {
    "check": "biome check .",
    "check:fix": "biome check --write .",
    "typecheck": "tsc --noEmit",
    "g:docs": "repomix",
    "script:check:all": "tsx scripts/check-all.mts",
    "script:clean:modules": "tsx scripts/clean-modules.mts"
  }
}
```

### 4. Create `scripts/check-all.mts`

Runs Biome auto-fix and TypeScript typechecking in sequence, with an optional `--docs` flag to regenerate the Repomix bundle via `pnpm g:docs`:

```ts
// scripts/check-all.mts
import path from "node:path";
import process from "node:process";

import { createLogger } from "axis-logger";
import { formatDuration, getErrorMessage } from "axis-logger/utils";
import { spawn } from "cross-spawn";

interface MaintenanceTask {
  label: string;
  command: string;
  args: string[];
}

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const log = createLogger({ name: "check-all" });

function runCommand(command: string, args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: ROOT_DIR,
      stdio: "inherit",
    });

    child.on("error", (error) => {
      reject(error);
    });

    child.on("close", (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }

      const reason = signal
        ? `terminated by signal ${signal}`
        : `exited with code ${code ?? "unknown"}`;
      reject(new Error(`Command "${command} ${args.join(" ")}" ${reason}`));
    });
  });
}

async function main(): Promise<void> {
  const totalStart = performance.now();
  const includeDocs = process.argv.includes("--docs");

  const tasks: MaintenanceTask[] = [
    {
      label: "Biome format & lint",
      command: "pnpm",
      args: ["check:fix"],
    },
    {
      label: "TypeScript typecheck",
      command: "pnpm",
      args: ["typecheck"],
    },
  ];

  if (includeDocs) {
    tasks.push({
      label: "Repomix context sync",
      command: "pnpm",
      args: ["g:docs"],
    });
  }

  log.info({ steps: tasks.length }, "Running repository checks...");

  for (const task of tasks) {
    const stepStart = performance.now();
    log.info(`Starting: ${task.label}`);

    await runCommand(task.command, task.args);

    log.info(
      { duration: formatDuration(performance.now() - stepStart) },
      `Passed: ${task.label}`,
    );
  }

  log.info(
    { duration: formatDuration(performance.now() - totalStart) },
    "All repository checks passed",
  );
}

main().catch((error: unknown) => {
  log.error({ err: error }, `Check failed: ${getErrorMessage(error)}`);
  process.exitCode = 1;
});
```

### 5. Create `scripts/clean-modules.mts`

Recursively removes build caches (`.turbo`, `dist`, `.next`, `out`, `coverage`), `*.tsbuildinfo` files, and optionally `node_modules` (deleting nested folders first and root `node_modules` last, while preserving `.git` and `.context`):

```ts
// scripts/clean-modules.mts
import { readdir, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import { createLogger } from "axis-logger";
import {
  formatDuration,
  getErrorMessage,
  hasErrorCode,
} from "axis-logger/utils";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const MODULE_DIR = "node_modules";
const SKIP_DIRS = new Set([".git", ".context"]);
const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"]);

const log = createLogger({ name: "clean" });

function toRelativePosix(targetPath: string): string {
  return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/");
}

async function collectTargets(
  dir: string,
  includeModules: boolean,
  targets: string[],
): Promise<void> {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }

      if (
        ARTIFACT_DIRS.has(entry.name) ||
        (includeModules && entry.name === MODULE_DIR)
      ) {
        targets.push(fullPath);
        continue;
      }

      if (entry.name === MODULE_DIR) {
        continue;
      }

      await collectTargets(fullPath, includeModules, targets);
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
      targets.push(fullPath);
    }
  }
}

async function main(): Promise<void> {
  const start = performance.now();
  const dryRun = process.argv.includes("--dry-run");
  const keepModules = process.argv.includes("--keep-modules");
  const includeModules = !keepModules;

  const targets: string[] = [];
  await collectTargets(ROOT_DIR, includeModules, targets);

  if (targets.length === 0) {
    log.info("Workspace is already clean");
    return;
  }

  // Delete deeper workspace folders first and root node_modules last.
  const rootNodeModules = path.join(ROOT_DIR, MODULE_DIR);
  targets.sort((a, b) => {
    if (a === rootNodeModules) {
      return 1;
    }
    if (b === rootNodeModules) {
      return -1;
    }
    return b.length - a.length;
  });

  if (dryRun) {
    log.info({ count: targets.length }, "Dry run — paths matched for removal:");
    for (const target of targets) {
      log.info(`  - ${toRelativePosix(target)}`);
    }
    return;
  }

  log.info({ count: targets.length }, "Cleaning workspace artifacts...");

  let removed = 0;
  let failed = 0;

  for (const target of targets) {
    const relative = toRelativePosix(target);

    try {
      await rm(target, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 200,
      });
      removed += 1;
      log.info(`Removed ${relative}`);
    } catch (error: unknown) {
      failed += 1;
      const locked =
        hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM");
      const hint = locked
        ? " (file locked — close active terminals/IDEs and retry)"
        : "";
      log.warn(
        { target: relative },
        `Skipped ${relative}: ${getErrorMessage(error)}${hint}`,
      );
    }
  }

  log.info(
    {
      removed,
      failed,
      duration: formatDuration(performance.now() - start),
    },
    failed === 0
      ? "Workspace clean complete"
      : "Workspace clean finished with warnings",
  );

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`);
  process.exitCode = 1;
});
```

### 6. Configure Repomix (`repomix.config.json`)

Create `repomix.config.json` in the project root (or merge into an existing one). Replace `<project-name>` with the project's kebab-case name from `package.json`:

```json
{
  "$schema": "[https://repomix.com/schemas/latest/schema.json](https://repomix.com/schemas/latest/schema.json)",
  "output": {
    "filePath": ".context/<project-name>.md",
    "style": "markdown",
    "filePathStyle": "target-relative",
    "fileSummary": true,
    "directoryStructure": true,
    "files": true,
    "removeComments": false,
    "showLineNumbers": true
  },
  "ignore": {
    "useGitignore": true,
    "useDefaultPatterns": true,
    "customPatterns": [
      ".agents/**",
      ".claude/**",
      ".context/**",
      "dump/**",
      "docs/**",
      "todo.md",
      "skills-lock.json"
    ]
  },
  "security": {
    "enableSecurityCheck": true
  },
  "tokenCount": {
    "encoding": "o200k_base"
  }
}
```

Add `.context/` to `.gitignore` so generated codebase snapshots are never committed:

```gitignore
# AI context bundles
.context/
```

### 7. Configure VS Code (`.vscode/`)

Create or merge into `.vscode/extensions.json` and `.vscode/settings.json`:

**`.vscode/extensions.json`:**

```json
{
  "recommendations": ["biomejs.biome", "bradlc.vscode-tailwindcss"]
}
```

**`.vscode/settings.json`:**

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

### 8. Starter Cleanup & Final Verification

1. Delete unused default starter SVGs from `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
2. If `README.md` still contains default `create-next-app` boilerplate, replace it with only the project name and a short description.
3. Run a full verification pass (add `-- --docs` to verify Repomix generation at the same time):

```bash
pnpm script:check:all
```

## Script Commands

| Command                                       | Behavior                                                                      |
| :-------------------------------------------- | :---------------------------------------------------------------------------- |
| `pnpm check`                                  | Runs Biome lint and format check without modifying files                      |
| `pnpm check:fix`                              | Applies Biome formatting, lint fixes, and import sorting                      |
| `pnpm typecheck`                              | Runs TypeScript type checking (`tsc --noEmit`)                                |
| `pnpm g:docs`                                 | Packs the repository into `.context/<project-name>.md` via Repomix            |
| `pnpm exec repomix --token-count-tree`        | Inspects included files and token counts to verify ignore patterns            |
| `pnpm script:check:all`                       | Runs `check:fix`, then `typecheck`                                            |
| `pnpm script:check:all -- --docs`             | Runs `check:fix`, `typecheck`, and `pnpm g:docs`                              |
| `pnpm script:clean:modules -- --dry-run`      | Previews build caches, `.tsbuildinfo`, and `node_modules` matched for removal |
| `pnpm script:clean:modules -- --keep-modules` | Removes build artifacts and `.tsbuildinfo`, preserves `node_modules`          |
| `pnpm script:clean:modules`                   | Removes build artifacts, `.tsbuildinfo`, and `node_modules`                   |

## Common Pitfalls

- **Leaving `<project-name>` untouched in `repomix.config.json`:** Always resolve `output.filePath` from `package.json`'s `name` field (e.g., `.context/my-app.md`).
- **Using `ignore.patterns` in `repomix.config.json`:** Repomix ignores `patterns`—always use `ignore.customPatterns` and verify with `pnpm exec repomix --token-count-tree`.
- **Moving scripts into subfolders (`scripts/utils/...`):** Breaks `ROOT_DIR` resolution (`path.resolve(import.meta.dirname, "..")`), causing `clean-modules.mts` and `check-all.mts` to run against `scripts/` instead of the project root.
- **Locked files on Windows (`EBUSY` / `EPERM`):** Active dev servers (`next dev`) or IDE TypeScript language servers lock files inside `.next` and `node_modules`. Stop dev servers before running `script:clean:modules`.
- **Forgetting `biome migrate --write`:** Leaving `$schema` on `latest` can trigger schema-mismatch warnings when the installed Biome CLI differs from the latest published schema.
