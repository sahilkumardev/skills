This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.
The content has been processed where line numbers have been added.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: .agents/**, .claude/**, .context/**, dump/**, docs/**, todo.md, skills-lock.json
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Line numbers have been added to the beginning of each line
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
`````
skills/
  nextjs-project-structure/
    assets/
      scripts/
        check-lint.mts
        clean-modules.mts
      vscode/
        extensions.json
        settings.json
      biome.json
      repomix.config.json
    references/
      base-ui.md
      boneyard.md
      cva-and-layout.md
      env.md
      folder-structure.md
      forms.md
      icons.md
      jsdoc.md
      lib.md
      library.md
      naming-and-comments.md
      setup.md
      styling.md
      tooling.md
      zustand.md
    SKILL.md
.gitignore
biome.json
package.json
README.md
repomix.config.json
`````

# Files

## File: skills/nextjs-project-structure/references/setup.md
`````markdown
  1: # Starter Cleanup (home page, public assets, README)
  2: 
  3: Run this once on a fresh `create-next-app` project, before adding features. Skip it if the starter files are already gone.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** put the home page at `src/app/(pages)/page.tsx` and delete the default `src/app/page.tsx`. Both map to `/` and conflict.
  8: - **ALWAYS** wrap every page in `MaxWidthWrapper` once, in `src/app/(pages)/layout.tsx`. Pages don't add their own.
  9: - **ALWAYS** delete the default `public/` icons and anything that imports them.
 10: - **ALWAYS** replace the default README with the template below.
 11: - **NEVER** delete `src/app/favicon.ico` or `src/app/layout.tsx`.
 12: - **NEVER** add example content, demo components or lorem ipsum to the starter page.
 13: 
 14: ## 1. Pages Layout and Home Page
 15: 
 16: Both files use `MaxWidthWrapper` (see `cva-and-layout.md`) and the semantic tokens (see `styling.md`). If those aren't set up yet, set them up first.
 17: 
 18: The layout gives every page the same width and side padding:
 19: 
 20: ```tsx
 21: // src/app/(pages)/layout.tsx
 22: import type { ReactNode } from "react";
 23: 
 24: import { MaxWidthWrapper } from "@/components/max-width-wrapper";
 25: 
 26: export default function PagesLayout({ children }: LayoutProps<"/">) {
 27:   return <MaxWidthWrapper>{children}</MaxWidthWrapper>;
 28: }
 29: ```
 30: 
 31: The home page doesn't add a wrapper of its own:
 32: 
 33: ```tsx
 34: // src/app/(pages)/page.tsx
 35: export default function HomePage() {
 36:   return (
 37:     <main className="flex min-h-dvh flex-col justify-center items-center">
 38:       <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
 39:         Project name
 40:       </h1>
 41:       <p className="mt-4 max-w-prose text-fg-muted">
 42:         One line about what this project does.
 43:       </p>
 44:     </main>
 45:   );
 46: }
 47: ```
 48: 
 49: Then delete the default page:
 50: 
 51: ```bash
 52: rm src/app/page.tsx
 53: ```
 54: 
 55: A page that needs a full-width background or border can't sit inside this layout. Ask the user before moving it out of `(pages)/` or removing the wrapper from the layout.
 56: 
 57: ## 2. Default Public Icons
 58: 
 59: Delete the starter icons. Check that nothing still imports them first:
 60: 
 61: ```bash
 62: grep -rnE "(file|globe|next|vercel|window)\.svg" src
 63: ```
 64: 
 65: Fix any match, then delete:
 66: 
 67: ```bash
 68: rm -f public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
 69: ```
 70: 
 71: Keep any file in `public/` that the project added itself (logos, images, `robots.txt`). Don't create an empty `public/` placeholder. If the folder is empty, Git won't track it, and that is fine.
 72: 
 73: ## 3. README
 74: 
 75: Replace the default `create-next-app` README with this, then fill in the placeholders:
 76: 
 77: ````md
 78: # Project name
 79: 
 80: One line about what this project does.
 81: 
 82: ## Getting Started
 83: 
 84: ```bash
 85: pnpm install
 86: pnpm dev
 87: ```
 88: 
 89: Open [http://localhost:3000](http://localhost:3000).
 90: 
 91: ## Scripts
 92: 
 93: | Command                  | What it does                        |
 94: | :----------------------- | :---------------------------------- |
 95: | `pnpm dev`               | Start the dev server                |
 96: | `pnpm build`             | Build for production                |
 97: | `pnpm start`             | Run the production build            |
 98: | `pnpm script:check:lint` | Lint, format and typecheck the code |
 99: 
100: ## Environment
101: 
102: Copy `.env.example` to `.env` and fill in the values.
103: ````
104: 
105: Remove the Environment section if the project has no env variables yet. Add a section to the README only when it holds information a new developer needs.
106: 
107: ## 4. Verify
108: 
109: 1. `pnpm script:check:lint` passes. If the script is missing, run the project's own lint and typecheck.
110: 2. `pnpm dev` shows the starter page at `/` with no 404 or duplicate-route error.
111: 3. `public/` has none of the five default icons.
112: 4. `README.md` has no "Learn Next.js" or "Deploy on Vercel" text.
`````

## File: skills/nextjs-project-structure/assets/scripts/check-lint.mts
`````typescript
 1: import path from "node:path";
 2: import process from "node:process";
 3: 
 4: import { createLogger } from "axis-logger";
 5: import { formatDuration, getErrorMessage } from "axis-logger/utils";
 6: import { spawn } from "cross-spawn";
 7: 
 8: interface MaintenanceTask {
 9:   label: string;
10:   command: string;
11:   args: string[];
12: }
13: 
14: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
15: const log = createLogger({ name: "check-lint" });
16: 
17: function runCommand(command: string, args: string[]): Promise<void> {
18:   return new Promise((resolve, reject) => {
19:     const child = spawn(command, args, {
20:       cwd: ROOT_DIR,
21:       stdio: "inherit",
22:     });
23: 
24:     child.on("error", (error) => {
25:       reject(error);
26:     });
27: 
28:     child.on("close", (code, signal) => {
29:       if (code === 0) {
30:         resolve();
31:         return;
32:       }
33: 
34:       const reason = signal
35:         ? `terminated by signal ${signal}`
36:         : `exited with code ${code ?? "unknown"}`;
37:       reject(new Error(`Command "${command} ${args.join(" ")}" ${reason}`));
38:     });
39:   });
40: }
41: 
42: async function main(): Promise<void> {
43:   const totalStart = performance.now();
44:   const includeDocs = process.argv.includes("--docs");
45: 
46:   const tasks: MaintenanceTask[] = [
47:     {
48:       label: "Biome format & lint",
49:       command: "pnpm",
50:       args: ["lint"],
51:     },
52:     {
53:       label: "TypeScript typecheck",
54:       command: "pnpm",
55:       args: ["typecheck"],
56:     },
57:   ];
58: 
59:   if (includeDocs) {
60:     tasks.push({
61:       label: "Repomix context sync",
62:       command: "pnpm",
63:       args: ["script:generate:docs"],
64:     });
65:   }
66: 
67:   log.info({ steps: tasks.length }, "Running repository checks...");
68: 
69:   for (const task of tasks) {
70:     const stepStart = performance.now();
71:     log.info(`Starting: ${task.label}`);
72: 
73:     await runCommand(task.command, task.args);
74: 
75:     log.info(
76:       { duration: formatDuration(performance.now() - stepStart) },
77:       `Passed: ${task.label}`,
78:     );
79:   }
80: 
81:   log.info(
82:     { duration: formatDuration(performance.now() - totalStart) },
83:     "All repository checks passed",
84:   );
85: }
86: 
87: main().catch((error: unknown) => {
88:   log.error({ err: error }, `Check failed: ${getErrorMessage(error)}`);
89:   process.exitCode = 1;
90: });
`````

## File: skills/nextjs-project-structure/assets/scripts/clean-modules.mts
`````typescript
  1: import { readdir, rm } from "node:fs/promises";
  2: import path from "node:path";
  3: import process from "node:process";
  4: 
  5: import { createLogger } from "axis-logger";
  6: import {
  7:   formatDuration,
  8:   getErrorMessage,
  9:   hasErrorCode,
 10: } from "axis-logger/utils";
 11: 
 12: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
 13: const MODULE_DIR = "node_modules";
 14: const SKIP_DIRS = new Set([".git", ".context", ".agents", ".claude"]);
 15: const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"]);
 16: const FLAGS = new Set(["--dry-run", "--keep-modules"]);
 17: 
 18: const log = createLogger({ name: "clean" });
 19: 
 20: function toRelativePosix(targetPath: string): string {
 21:   return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/");
 22: }
 23: 
 24: async function collectTargets(
 25:   dir: string,
 26:   includeModules: boolean,
 27: ): Promise<string[]> {
 28:   const targets: string[] = [];
 29: 
 30:   for (const entry of await readdir(dir, { withFileTypes: true })) {
 31:     const fullPath = path.join(dir, entry.name);
 32: 
 33:     if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
 34:       targets.push(fullPath);
 35:     }
 36: 
 37:     if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) {
 38:       continue;
 39:     }
 40: 
 41:     if (entry.name === MODULE_DIR) {
 42:       if (includeModules) {
 43:         targets.push(fullPath);
 44:       }
 45:     } else if (ARTIFACT_DIRS.has(entry.name)) {
 46:       targets.push(fullPath);
 47:     } else {
 48:       targets.push(...(await collectTargets(fullPath, includeModules)));
 49:     }
 50:   }
 51: 
 52:   return targets;
 53: }
 54: 
 55: async function main(): Promise<void> {
 56:   const start = performance.now();
 57:   const args = process.argv.slice(2).filter((arg) => arg !== "--");
 58: 
 59:   // A mistyped --dry-run must not fall through to a real delete.
 60:   const unknown = args.filter((arg) => !FLAGS.has(arg));
 61:   if (unknown.length > 0) {
 62:     throw new Error(`Unknown option: ${unknown.join(", ")}`);
 63:   }
 64: 
 65:   const targets = await collectTargets(
 66:     ROOT_DIR,
 67:     !args.includes("--keep-modules"),
 68:   );
 69: 
 70:   if (targets.length === 0) {
 71:     log.info("Workspace is already clean");
 72:     return;
 73:   }
 74: 
 75:   // Deepest first, root node_modules last: this script runs from it.
 76:   const rootModules = path.join(ROOT_DIR, MODULE_DIR);
 77:   targets.sort(
 78:     (a, b) =>
 79:       Number(a === rootModules) - Number(b === rootModules) ||
 80:       b.length - a.length,
 81:   );
 82: 
 83:   if (args.includes("--dry-run")) {
 84:     log.info({ count: targets.length }, "Dry run, would remove:");
 85:     for (const target of targets) {
 86:       log.info(`  - ${toRelativePosix(target)}`);
 87:     }
 88:     return;
 89:   }
 90: 
 91:   let failed = 0;
 92: 
 93:   for (const target of targets) {
 94:     const relative = toRelativePosix(target);
 95: 
 96:     try {
 97:       await rm(target, {
 98:         recursive: true,
 99:         force: true,
100:         maxRetries: 5,
101:         retryDelay: 200,
102:       });
103:       log.info(`Removed ${relative}`);
104:     } catch (error: unknown) {
105:       failed += 1;
106:       const hint =
107:         hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM")
108:           ? " (file locked, stop dev servers and retry)"
109:           : "";
110:       log.warn(`Skipped ${relative}: ${getErrorMessage(error)}${hint}`);
111:     }
112:   }
113: 
114:   log.info(
115:     {
116:       removed: targets.length - failed,
117:       failed,
118:       duration: formatDuration(performance.now() - start),
119:     },
120:     "Clean finished",
121:   );
122: 
123:   if (failed > 0) {
124:     process.exitCode = 1;
125:   }
126: }
127: 
128: main().catch((error: unknown) => {
129:   log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`);
130:   process.exitCode = 1;
131: });
`````

## File: skills/nextjs-project-structure/assets/vscode/extensions.json
`````json
1: {
2:   "recommendations": ["biomejs.biome", "bradlc.vscode-tailwindcss"]
3: }
`````

## File: skills/nextjs-project-structure/assets/vscode/settings.json
`````json
1: {
2:   "editor.defaultFormatter": "biomejs.biome",
3:   "editor.formatOnSave": true,
4:   "editor.codeActionsOnSave": {
5:     "source.fixAll.biome": "explicit",
6:     "source.organizeImports.biome": "explicit"
7:   }
8: }
`````

## File: skills/nextjs-project-structure/assets/biome.json
`````json
 1: {
 2:   "$schema": "https://biomejs.dev/schemas/latest/schema.json",
 3:   "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
 4:   "files": {
 5:     "ignoreUnknown": true,
 6:     "includes": [
 7:       "**",
 8:       "!node_modules",
 9:       "!.next",
10:       "!dist",
11:       "!build",
12:       "!.claude",
13:       "!.agents",
14:       "!.context",
15:       "!src/generated",
16:       "!src/bones"
17:     ]
18:   },
19:   "formatter": { "enabled": true, "indentStyle": "space", "indentWidth": 2 },
20:   "css": { "parser": { "tailwindDirectives": true } },
21:   "linter": {
22:     "enabled": true,
23:     "rules": { "preset": "recommended" },
24:     "domains": { "next": "recommended", "react": "recommended" }
25:   },
26:   "assist": {
27:     "enabled": true,
28:     "actions": {
29:       "source": {
30:         "organizeImports": {
31:           "level": "on",
32:           "options": {
33:             "groups": [
34:               ":NODE:",
35:               ":BLANK_LINE:",
36:               [":PACKAGE:", "!@env"],
37:               ":BLANK_LINE:",
38:               [":ALIAS:", "@env"],
39:               ":BLANK_LINE:",
40:               ":PATH:"
41:             ]
42:           }
43:         }
44:       }
45:     }
46:   }
47: }
`````

## File: skills/nextjs-project-structure/assets/repomix.config.json
`````json
 1: {
 2:   "$schema": "https://repomix.com/schemas/latest/schema.json",
 3:   "output": {
 4:     "filePath": ".context/<project-name>.md",
 5:     "style": "markdown",
 6:     "filePathStyle": "target-relative",
 7:     "fileSummary": true,
 8:     "directoryStructure": true,
 9:     "files": true,
10:     "removeComments": false,
11:     "showLineNumbers": true
12:   },
13:   "ignore": {
14:     "useGitignore": true,
15:     "useDefaultPatterns": true,
16:     "customPatterns": [
17:       ".agents/**",
18:       ".claude/**",
19:       ".context/**",
20:       "dump/**",
21:       "docs/**",
22:       "todo.md",
23:       "skills-lock.json"
24:     ]
25:   },
26:   "security": { "enableSecurityCheck": true },
27:   "tokenCount": { "encoding": "o200k_base" }
28: }
`````

## File: skills/nextjs-project-structure/references/folder-structure.md
`````markdown
  1: # Folder Structure
  2: 
  3: Ask the user to pick one before creating anything: `Feature-based`, `Simple / type-based`, or `Hybrid`.
  4: Create a folder only when it gets its first file. The trees show where things go, not what to scaffold.
  5: 
  6: ## Common to all three
  7: 
  8: ```text
  9: .
 10: ├── env.ts                  # env variables, imported as `@env`
 11: ├── next.config.ts          # imports ./env so it is checked at build
 12: ├── public/
 13: └── src/
 14:     └── app/
 15:         ├── layout.tsx
 16:         ├── error.tsx
 17:         ├── not-found.tsx
 18:         ├── globals.css
 19:         ├── (pages)/        # every page
 20:         │   ├── layout.tsx  # for pages only and add that code which only applies to pages
 21:         │   ├── page.tsx    # "/"
 22:         │   └── <route>/page.tsx
 23:         └── api/
 24:             └── <route>/route.ts
 25: ```
 26: 
 27: `tsconfig.json` paths: `"@/*": ["./src/*"]` and `"@env": ["./env.ts"]`.
 28: 
 29: ## Feature-based
 30: 
 31: Best for apps with several separate domains (auth, billing, dashboard).
 32: 
 33: ```text
 34: src/
 35: ├── app/
 36: ├── features/
 37: │   └── <feature>/
 38: │       ├── components/     # small pieces of this feature
 39: │       ├── hooks/
 40: │       ├── actions/        # server actions
 41: │       ├── schemas/        # Zod schemas
 42: │       └── types.ts
 43: ├── components/             # shared only
 44: │   └── ui/
 45: ├── hooks/                  # shared only
 46: └── lib/                    # <file-name>.ts
 47: ```
 48: 
 49: - Code used by one feature stays inside that feature.
 50: - When a second feature needs it, move it to the shared folder. Features don't import from each other.
 51: 
 52: ## Simple / type-based
 53: 
 54: Best for small sites, landing pages, and apps with one domain.
 55: 
 56: ```text
 57: src/
 58: ├── app/
 59: ├── components/
 60: │   ├── ui/
 61: │   └── <page-or-section>/  # group once a page has several pieces
 62: ├── hooks/
 63: ├── actions/
 64: ├── schemas/
 65: ├── types/
 66: └── lib/
 67: ```
 68: 
 69: - Group files by what they are. There is no `features/` folder.
 70: 
 71: ## Hybrid
 72: 
 73: Best for apps that start small and have one or two large domains.
 74: 
 75: ```text
 76: src/
 77: ├── app/
 78: ├── features/
 79: │   └── <large-feature>/    # same inside as Feature-based
 80: ├── components/
 81: ├── hooks/
 82: ├── actions/
 83: ├── schemas/
 84: ├── types/
 85: └── lib/
 86: ```
 87: 
 88: - Start in the type folders.
 89: - Move a domain into `features/<feature>/` once it has its own components plus hooks, actions, or schemas.
 90: 
 91: ## Where does a new file go?
 92: 
 93: | File          | Feature-based (one feature) | Simple / type-based | Hybrid                                    |
 94: | :------------ | :-------------------------- | :------------------ | :---------------------------------------- |
 95: | Component     | `features/<f>/components/`  | `components/`       | Feature if it has one, else `components/` |
 96: | Hook          | `features/<f>/hooks/`       | `hooks/`            | Feature if it has one, else `hooks/`      |
 97: | Server action | `features/<f>/actions/`     | `actions/`          | Feature if it has one, else `actions/`    |
 98: | Zod schema    | `features/<f>/schemas/`     | `schemas/`          | Feature if it has one, else `schemas/`    |
 99: | Library setup | `lib/`                      | `lib/`              | `lib/`                                    |
100: 
101: All paths in this table are inside `src/`.
102: 
103: ## Naming
104: 
105: - Files and folders: kebab-case (`login-form.tsx`).
106: - Hooks: `use-<name>.ts`.
107: 
108: ## Existing projects
109: 
110: Identify the current structure and follow it:
111: 
112: - No `features/` folder: Simple / type-based.
113: - `features/` holds domain code and the top-level folders hold only shared code: Feature-based.
114: - `features/` exists and top-level folders also hold single-domain code: Hybrid.
115: 
116: Don't move existing files unless the user asks. If it is unclear, ask.
`````

## File: skills/nextjs-project-structure/references/env.md
`````markdown
  1: # Environment Variables (`env.ts`)
  2: 
  3: Type-safe, validated env variables with `@t3-oss/env-nextjs` and `zod`.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** give each variable a JSDoc comment (`/** */`) saying what it is for, plus its format or how to get it. Use `//` for notes about the config itself. See `jsdoc.md`.
  8: - **ALWAYS** use `createEnv`. Never write manual parsers or `requireEnv()` helpers.
  9: - **ALWAYS** keep `env.ts` at the project root, beside `next.config.ts`.
 10: - **NEVER** read `process.env` inside `src/`. Use `import { env } from "@env"`.
 11: - **NEVER** import app code, database clients, or heavy modules into `env.ts`.
 12: - **ALWAYS** keep `.env.example` in sync. Every value is `add_your_credentials`.
 13: - **ALWAYS** put real credentials in `.env` only. It is never committed.
 14: - **NEVER** overwrite an existing `.env`, or write real credentials into any file yourself.
 15: - If the project already validates env another way, ask before replacing it.
 16: 
 17: ## Setup
 18: 
 19: Add only the variables the project actually uses. The ones below are examples.
 20: 
 21: ### 1. Install
 22: 
 23: ```bash
 24: pnpm add @t3-oss/env-nextjs zod
 25: ```
 26: 
 27: ### 2. Add the alias in `tsconfig.json`
 28: 
 29: Merge into the existing `paths`:
 30: 
 31: ```json
 32: {
 33:   "compilerOptions": {
 34:     "paths": {
 35:       "@/*": ["./src/*"],
 36:       "@env": ["./env.ts"]
 37:     }
 38:   }
 39: }
 40: ```
 41: 
 42: ### 3. Create `env.ts`
 43: 
 44: ```ts
 45: import { createEnv } from "@t3-oss/env-nextjs";
 46: import { z } from "zod";
 47: 
 48: /** Validated env variables. Use this instead of `process.env`. */
 49: export const env = createEnv({
 50:   server: {
 51:     /**
 52:      * Postgres connection string.
 53:      * Format: `postgresql://user:password@host:5432/db`
 54:      */
 55:     DATABASE_URL: z.string().min(1),
 56:     /**
 57:      * Secret that signs auth sessions. At least 32 characters.
 58:      * Generate one with `openssl rand -base64 32`.
 59:      */
 60:     AUTH_SECRET: z.string().min(32),
 61:   },
 62:   client: {
 63:     /**
 64:      * Public origin of the app, used to build absolute links.
 65:      * Visible in the browser and fixed at build time.
 66:      *
 67:      * @example "https://example.com"
 68:      */
 69:     NEXT_PUBLIC_APP_URL: z.url(),
 70:   },
 71:   shared: {
 72:     /** Runtime mode. Next.js sets it, so don't add it to `.env`. */
 73:     NODE_ENV: z
 74:       .enum(["development", "test", "production"])
 75:       .default("development"),
 76:   },
 77:   // List only `client` and `shared` keys. Next.js inlines `process.env.X`
 78:   // into the browser bundle only when it is written out in full.
 79:   experimental__runtimeEnv: {
 80:     NODE_ENV: process.env.NODE_ENV,
 81:     NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
 82:   },
 83:   // Treat `KEY=""` as missing, so `.min()` and `.default()` apply.
 84:   emptyStringAsUndefined: true,
 85:   // Lets Docker/CI build without secrets. Don't set it where the app runs.
 86:   skipValidation:
 87:     process.env.SKIP_ENV_VALIDATION === "true" ||
 88:     process.env.SKIP_ENV_VALIDATION === "1",
 89: });
 90: ```
 91: 
 92: ### 4. Validate at startup in `next.config.ts`
 93: 
 94: ```ts
 95: import type { NextConfig } from "next";
 96: import "./env"; // relative path, not `@env`
 97: 
 98: const nextConfig: NextConfig = {};
 99: 
100: export default nextConfig;
101: ```
102: 
103: With `output: "standalone"`, also add `transpilePackages: ["@t3-oss/env-nextjs", "@t3-oss/env-core"]`.
104: 
105: ### 5. Create `.env.example`
106: 
107: This file is tracked by git. It holds keys only, with a placeholder for each value:
108: 
109: ```dotenv
110: # Server
111: DATABASE_URL="add_your_credentials"
112: AUTH_SECRET="add_your_credentials"
113: 
114: # Client
115: NEXT_PUBLIC_APP_URL="add_your_credentials"
116: ```
117: 
118: ### 6. Update `.gitignore`
119: 
120: Ignore every env file except the example:
121: 
122: ```gitignore
123: .env*
124: !.env.example
125: ```
126: 
127: ### 7. Create `.env`
128: 
129: Copy the example without replacing an existing file:
130: 
131: ```bash
132: cp -n .env.example .env
133: ```
134: 
135: Then ask the user to replace each `add_your_credentials` in `.env` with the real value.
136: Validation can fail until they do.
137: 
138: ## Buckets
139: 
140: | Bucket   | Prefix                  | Available on      | In `experimental__runtimeEnv` | Examples                      |
141: | :------- | :---------------------- | :---------------- | :---------------------------- | :---------------------------- |
142: | `server` | No `NEXT_PUBLIC_`       | Server only       | No                            | `DATABASE_URL`, `AUTH_SECRET` |
143: | `client` | `NEXT_PUBLIC_` required | Server and client | Yes                           | `NEXT_PUBLIC_APP_URL`         |
144: | `shared` | No `NEXT_PUBLIC_`       | Server and client | Yes                           | `NODE_ENV`                    |
145: 
146: ## Usage
147: 
148: ```ts
149: import { env } from "@env";
150: 
151: connect(env.DATABASE_URL); // server code only
152: ```
153: 
154: In `"use client"` files, use only `client` and `shared` keys. Reading a `server` key throws.
155: 
156: ## Adding a variable
157: 
158: 1. Add its Zod schema to `server`, `client`, or `shared`, with a JSDoc comment above it.
159: 2. For `client` or `shared`, also add it to `experimental__runtimeEnv`.
160: 3. Add `KEY="add_your_credentials"` to `.env.example` and `.env`, then ask the user to fill in `.env`.
161: 
162: ## Pitfalls
163: 
164: - `.env.local` overrides `.env`. If one exists, check it when a value looks wrong.
165: - `.gitignore` doesn't untrack a committed file. Run `git rm --cached .env` and rotate the exposed credentials.
166: - `NEXT_PUBLIC_` values are inlined at build time, so they must be set when building.
167: - Skipping validation also skips `.default()` values and transforms.
168: - Don't use `Boolean(process.env.SKIP_ENV_VALIDATION)`: the string `"false"` is truthy.
169: - `z.url()` is Zod 4. On Zod 3, use `z.string().url()`.
`````

## File: skills/nextjs-project-structure/references/lib.md
`````markdown
  1: # Lib & App Config (`src/lib/`)
  2: 
  3: Shared helpers, client singletons, and static app config.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** put shared clients and helpers directly in `src/lib/`, named after what they provide.
  8: - **ALWAYS** keep `cn` in `src/lib/utils.ts` and import it from `@/lib/utils`.
  9: - **ALWAYS** keep static, non-secret app data in `src/lib/config.ts` with `as const`.
 10: - **NEVER** create `src/lib/index.ts`. A barrel mixes server and client code.
 11: - **NEVER** put secrets or `process.env` reads in `config.ts`. Use `@env` (see `env.md`).
 12: - **NEVER** create a file for a tool the project doesn't use yet.
 13: - **NEVER** put feature logic in `src/lib/`.
 14: - If the project already uses `clsx` with `tailwind-merge`, keep it unless the user asks to switch.
 15: 
 16: ## File Map
 17: 
 18: | File             | Runs on           | Holds                             |
 19: | :--------------- | :---------------- | :-------------------------------- |
 20: | `utils.ts`       | Server and client | `cn` and small pure helpers       |
 21: | `config.ts`      | Server and client | App name, SEO defaults, constants |
 22: | `fonts.ts`       | Server (layout)   | `next/font` declarations          |
 23: | `db.ts`          | Server only       | Database client                   |
 24: | `auth.ts`        | Server only       | Auth instance and session config  |
 25: | `auth-client.ts` | Client only       | Browser auth client               |
 26: 
 27: ## Setup
 28: 
 29: ### 1. Install
 30: 
 31: ```bash
 32: pnpm add cn
 33: ```
 34: 
 35: `cn` is shadcn's replacement for `clsx` plus `tailwind-merge`.
 36: 
 37: ### 2. Create `src/lib/utils.ts`
 38: 
 39: ```ts
 40: export { cn } from "cn";
 41: ```
 42: 
 43: ### 3. Create `src/lib/config.ts`
 44: 
 45: ```ts
 46: /** Static app data. Safe to import anywhere, so never put secrets here. */
 47: export const config = {
 48:   /** Also used as the title suffix on every page. */
 49:   name: "my-project",
 50:   /** Meta description for pages that don't set their own. */
 51:   description: "Project description",
 52: } as const;
 53: ```
 54: 
 55: ### 4. Use the config in `src/app/layout.tsx`
 56: 
 57: Merge this into the existing layout:
 58: 
 59: ```tsx
 60: import type { Metadata } from "next";
 61: import { config } from "@/lib/config";
 62: 
 63: export const metadata: Metadata = {
 64:   title: { default: config.name, template: `%s | ${config.name}` },
 65:   description: config.description,
 66: };
 67: ```
 68: 
 69: ## Add only when needed
 70: 
 71: ### `src/lib/fonts.ts`
 72: 
 73: ```ts
 74: import { Geist, Geist_Mono } from "next/font/google";
 75: 
 76: export const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" });
 77: export const fontMono = Geist_Mono({
 78:   subsets: ["latin"],
 79:   variable: "--font-mono",
 80: });
 81: ```
 82: 
 83: Then set the variables on `<html>` in the layout:
 84: 
 85: ```tsx
 86: <html lang="en" className={cn(fontSans.variable, fontMono.variable)}>
 87: ```
 88: 
 89: ### Server-only files (`db.ts`, `auth.ts`)
 90: 
 91: ```bash
 92: pnpm add server-only
 93: ```
 94: 
 95: Start the file with this, so importing it from a client component fails the build:
 96: 
 97: ```ts
 98: import "server-only";
 99: ```
100: 
101: Keep browser auth in `auth-client.ts`, never in `auth.ts`.
102: 
103: ## Usage
104: 
105: ```tsx
106: import { cn } from "@/lib/utils";
107: 
108: export function Card({ className, ...props }: React.ComponentProps<"div">) {
109:   return <div className={cn("rounded-lg border p-4", className)} {...props} />;
110: }
111: ```
`````

## File: skills/nextjs-project-structure/references/library.md
`````markdown
 1: # Libraries
 2: 
 3: Which library to use, and when.
 4: 
 5: ## Rules
 6: 
 7: - **ALWAYS** check `package.json` first. If the project already has a library for the job, use it.
 8: - **ALWAYS** install a library only when a feature needs it, with `pnpm add`.
 9: - **NEVER** swap one library for another unless the user asks.
10: - If the job isn't listed here, ask before adding a dependency.
11: 
12: ## App
13: 
14: | Library                    | Use when                                             | Don't use it for                     | Details  |
15: | :------------------------- | :--------------------------------------------------- | :----------------------------------- | :------- |
16: | `zod`                      | Validating forms, server actions, env, external data | Types that never need runtime checks |          |
17: | `@t3-oss/env-nextjs`       | Any env variable                                     |                                      | `env.md` |
18: | `cn`                       | Joining or overriding Tailwind classes               | A fixed class string                 | `lib.md` |
19: | `class-variance-authority` | A component with several variants or sizes           | A single on/off class                |          |
20: | `@base-ui/react`           | Accessible dialogs, menus, selects, popovers         | Plain buttons and inputs             |          |
21: | `@tanstack/react-form`     | Forms with validation or several fields              | A single input                       |          |
22: | `zustand`                  | Client state shared by distant components            | Local state, server data             |          |
23: | `motion`                   | Enter, exit, layout, and scroll animations           | A simple CSS hover transition        |          |
24: | `lenis`                    | Smooth scrolling, together with `motion`             | Ordinary pages and dashboards        |          |
25: | `boneyard-js`              | Loading skeletons                                    | A small spinner                      |          |
26: | `server-only`              | Files that must never reach the browser              | Client or shared helpers             | `lib.md` |
27: 
28: ## Tooling
29: 
30: | Library          | Use when                              | Details      |
31: | :--------------- | :------------------------------------ | :----------- |
32: | `@biomejs/biome` | Linting and formatting                | `tooling.md` |
33: | `tsx`            | Running TypeScript scripts            | `tooling.md` |
34: | `axis-logger`    | Logging in scripts                    | `tooling.md` |
35: | `cross-spawn`    | Running commands from a script        | `tooling.md` |
36: | `repomix`        | Packing the repo into one file for AI | `tooling.md` |
37: 
38: ## Notes
39: 
40: - `motion`: import from `motion/react`.
41: - Forms: pass the Zod schema to TanStack Form's `validators`, and validate again in the server action. If a project already uses `react-hook-form`, keep it.
42: - Skeletons: wrap `boneyard-js` once in `src/components/boneyard.tsx` and import that wrapper.
`````

## File: skills/nextjs-project-structure/references/naming-and-comments.md
`````markdown
 1: # Naming & Comments
 2: 
 3: ## Naming
 4: 
 5: Names should explain the code without a comment.
 6: 
 7: | Item                   | Convention                      | Example                    |
 8: | :--------------------- | :------------------------------ | :------------------------- |
 9: | Files and folders      | kebab-case                      | `invoice-table.tsx`        |
10: | Components and types   | PascalCase                      | `InvoiceTable`             |
11: | Variables              | camelCase noun                  | `unpaidInvoices`           |
12: | Functions              | verb + noun                     | `calculateInvoiceTotal`    |
13: | Booleans               | `is`, `has`, `can`, `should`    | `hasAccess`                |
14: | Event handlers         | `handle*`; callback props `on*` | `handleSubmit`, `onSelect` |
15: | Hooks                  | `use*`                          | `useInvoiceFilters`        |
16: | Fixed module constants | UPPER_SNAKE_CASE                | `MAX_UPLOAD_BYTES`         |
17: 
18: - **NEVER** use vague names (`data`, `temp`, `item2`, `doStuff`) when a specific one exists.
19: - **NEVER** abbreviate, except common terms (`id`, `url`, `db`, `props`, `ref`).
20: - Include units where they matter: `timeoutMs`, `priceInPaise`.
21: 
22: ## Comments
23: 
24: Write no comment unless it is important. First try a better name or a small, well-named function.
25: 
26: ### Choosing JSDoc or `//`
27: 
28: Decide by who needs the comment and where they will see it.
29: 
30: | Situation                                                                                       | Use                             |
31: | :---------------------------------------------------------------------------------------------- | :------------------------------ |
32: | A caller needs it: exports, hooks, components, server actions, type/props fields, env variables | JSDoc `/** */` (see `jsdoc.md`) |
33: | A maintainer needs it: why a line or block inside a function is written this way                | `//`                            |
34: | The name and types already say it                                                               | No comment                      |
35: 
36: - JSDoc says **what a caller can't see** (units, side effects, errors, limits). `//` says **why**.
37: - Never use `//` above an export to document it. It won't show on hover.
38: - Never use JSDoc on private or obvious code, or to repeat the name.
39: 
40: Use `//` only for a **why** that is not obvious:
41: 
42: - a non-obvious business rule
43: - a workaround for a library or browser bug, with a link
44: - a security or ordering constraint that someone could break by "cleaning up"
45: 
46: **NEVER** leave comments that restate the code, section banners, commented-out code, or file path headers. Path comments in these references only label the examples; don't copy them.
47: 
48: ```ts
49: // Avoid
50: const d = 7; // trial days
51: 
52: // Prefer
53: const TRIAL_PERIOD_DAYS = 7;
54: ```
`````

## File: skills/nextjs-project-structure/references/styling.md
`````markdown
 1: # Styling & Tokens (Tailwind v4)
 2: 
 3: ## Rules
 4: 
 5: - **ALWAYS** keep primitives, radii and shadows in `@theme` in `src/styles/global.css`.
 6: - **ALWAYS** put themed colors in two steps: define the values in `:root` and `.dark` as plain variables (`--canvas`), then map them in `@theme inline` (`--color-canvas: var(--canvas);`).
 7: - **NEVER** put a themed color directly in `@theme inline` or `@theme` as a primitive reference (`--color-canvas: var(--color-sand-50)`). Tailwind inlines the value, so `.dark` can't swap it at runtime.
 8: - **ALWAYS** declare the dark variant in `global.css` so dark mode follows the `.dark` class: `@custom-variant dark (&:where(.dark, .dark *));`
 9: - **ALWAYS** use semantic utilities in components: `bg-surface`, `text-fg-muted`, `border-line`, `rounded-card`, `shadow-card`.
10: - **NEVER** use primitives (`sand-100`, `sage-500`) outside `global.css`.
11: - **NEVER** put hex or oklch values in components, use `style={{}}` for colors, shadows or radii, or write `bg-[var(--color-x)]`.
12: - **NEVER** write `dark:` color utilities. Override the variables under `.dark`. Use `dark:` only for non-color changes the tokens can't express.
13: 
14: ## How the Pieces Fit
15: 
16: | Block           | Holds                                         | Example                            |
17: | :-------------- | :-------------------------------------------- | :--------------------------------- |
18: | `@theme`        | Fixed tokens that never change with the theme | `--color-sand-50`, `--radius-card` |
19: | `:root`         | Light-mode values of themed colors            | `--canvas: var(--color-sand-50);`  |
20: | `.dark`         | Dark-mode overrides of the same variables     | `--canvas: var(--color-sand-900);` |
21: | `@theme inline` | Maps each variable to a Tailwind utility      | `--color-canvas: var(--canvas);`   |
22: 
23: Adding a themed color: add it to `:root`, override it in `.dark` if it differs, then map it in `@theme inline`.
24: 
25: ## Naming
26: 
27: - Runtime variables in `:root` and `.dark`: `--<role>[-<variant>]` in kebab-case, for example `--canvas`, `--fg-muted`.
28: - Theme tokens in `@theme` and `@theme inline`: `--color-<role>[-<variant>]`, the same name with the `--color-` prefix.
29: - Don't repeat the utility prefix: `--color-canvas`, not `--color-bg-canvas`.
30: - Suffixes: `-subtle` (tinted background), `-line` (border), `-solid` (strong fill), `-fg` (text).
31: - Don't reuse Tailwind palette names (`stone`, `amber`, `rose`, `slate`) for custom primitives.
32: - Number primitives from 50 (lightest) to 950 (darkest).
33: - Custom classes use `@utility`, kebab-case, with no project prefix.
34: 
35: ## Starter `src/styles/global.css`
36: 
37: The values are placeholders. Keep the project's own palette.
38: 
39: ```css
40: @import "tailwindcss";
41: 
42: @custom-variant dark (&:where(.dark, .dark *));
43: 
44: @theme {
45:   --color-sand-50: oklch(0.98 0.006 85);
46:   --color-sand-200: oklch(0.91 0.015 85);
47:   --color-sand-900: oklch(0.23 0.012 85);
48:   --color-sage-500: oklch(0.62 0.07 150);
49: 
50:   --radius-card: 0.75rem;
51:   --shadow-card: 0 1px 3px rgb(0 0 0 / 0.08);
52: }
53: 
54: :root {
55:   --canvas: var(--color-sand-50);
56:   --surface: white;
57:   --fg: var(--color-sand-900);
58:   --fg-muted: oklch(0.5 0.012 85);
59:   --line: var(--color-sand-200);
60:   --accent-solid: var(--color-sage-500);
61: }
62: 
63: .dark {
64:   --canvas: var(--color-sand-900);
65:   --surface: oklch(0.28 0.012 85);
66:   --fg: var(--color-sand-50);
67:   --fg-muted: oklch(0.72 0.012 85);
68:   --line: oklch(0.38 0.012 85);
69: }
70: 
71: @theme inline {
72:   --color-canvas: var(--canvas);
73:   --color-surface: var(--surface);
74:   --color-fg: var(--fg);
75:   --color-fg-muted: var(--fg-muted);
76:   --color-line: var(--line);
77:   --color-accent-solid: var(--accent-solid);
78: }
79: 
80: body {
81:   position: relative;
82:   background-color: var(--canvas);
83:   color: var(--fg);
84: }
85: ```
86: 
87: ## Class Best Practices
88: 
89: - **ALWAYS** write complete class names. Map variants to full strings; never build them like `` `bg-${tone}-solid` ``.
90: - **ALWAYS** merge conditional classes with `cn()`, and use `cva` for variants (see `cva-and-layout.md`).
91: - **ALWAYS** design mobile first, then add `sm:`, `md:`, `lg:`.
92: - Prefer scale values (`p-4`) over arbitrary ones (`p-[17px]`).
93: - Prefer `gap-*` over `space-*`, and `size-*` when width equals height.
94: - Keep visible keyboard focus with `focus-visible:` styles.
95: - Add `motion-reduce:` variants to noticeable animation.
96: - Avoid `!important` and `@apply`. Extract a component before extracting a class.
`````

## File: skills/nextjs-project-structure/references/tooling.md
`````markdown
 1: # Tooling: Biome, Scripts, Repomix, VS Code
 2: 
 3: The files to copy are in this skill's `assets/` folder. Copy them, don't retype them.
 4: 
 5: ## Rules
 6: 
 7: - **ALWAYS** merge into existing config. Never overwrite it, and ask before changing a conflicting value (including an existing `lint` or `format` script).
 8: - **ALWAYS** keep both scripts directly in `scripts/`. They treat the parent folder as the project root.
 9: - **NEVER** run `pnpm script:clean:modules` unless the user asks. Run it with `--dry-run` first.
10: - **NEVER** name a source folder `dist`, `out`, `coverage`, `.next`, or `.turbo`. The clean script deletes them at any depth.
11: 
12: ## Setup
13: 
14: Needs Node 20.11 or newer.
15: 
16: ### 1. Install
17: 
18: ```bash
19: pnpm add -D @biomejs/biome tsx axis-logger cross-spawn repomix
20: ```
21: 
22: - If pnpm reports an ignored build script for `esbuild`, run `pnpm approve-builds` and allow it.
23: - `cross-spawn` 8 includes types. On version 7, also add `@types/cross-spawn`.
24: 
25: ### 2. Copy the files
26: 
27: | From `assets/`              | To                          |
28: | :-------------------------- | :-------------------------- |
29: | `biome.json`                | `biome.json`                |
30: | `scripts/check-lint.mts`    | `scripts/check-lint.mts`    |
31: | `scripts/clean-modules.mts` | `scripts/clean-modules.mts` |
32: | `repomix.config.json`       | `repomix.config.json`       |
33: | `vscode/extensions.json`    | `.vscode/extensions.json`   |
34: | `vscode/settings.json`      | `.vscode/settings.json`     |
35: 
36: In `repomix.config.json`, replace `<project-name>` with the `name` from `package.json`.
37: 
38: ### 3. Add the scripts to `package.json`
39: 
40: ```json
41: {
42:   "scripts": {
43:     "dev": "next dev",
44:     "build": "next build",
45:     "start": "next start",
46:     "lint": "biome check --write .",
47:     "format": "biome format --write .",
48:     "typecheck": "tsc --noEmit",
49:     "script:generate:docs": "repomix",
50:     "script:check:lint": "tsx scripts/check-lint.mts",
51:     "script:clean:modules": "tsx scripts/clean-modules.mts"
52:   }
53: }
54: ```
55: 
56: ### 4. Finish
57: 
58: ```bash
59: echo ".context/" >> .gitignore   # skip if already listed
60: pnpm exec biome migrate --write  # pins the schema to the installed version
61: pnpm script:check:lint
62: ```
63: 
64: ### 5. Starter cleanup (new projects only)
65: 
66: Ask first, then:
67: 
68: - Delete the default SVGs in `public/` and remove their uses from `page.tsx`.
69: - Replace the `create-next-app` README with the project name and a short description.
70: 
71: ## Commands
72: 
73: | Command                                    | Does                                    |
74: | :----------------------------------------- | :-------------------------------------- |
75: | `pnpm lint`                                | Formats, fixes lint, sorts imports      |
76: | `pnpm format`                              | Formats only                            |
77: | `pnpm typecheck`                           | Checks types                            |
78: | `pnpm script:check:lint`                   | `lint`, then `typecheck`                |
79: | `pnpm script:check:lint --docs`            | Same, then regenerates the docs         |
80: | `pnpm script:generate:docs`                | Packs the repo into `.context/`         |
81: | `pnpm script:clean:modules --dry-run`      | Lists what would be deleted             |
82: | `pnpm script:clean:modules --keep-modules` | Deletes build output only               |
83: | `pnpm script:clean:modules`                | Deletes build output and `node_modules` |
84: 
85: ## Pitfalls
86: 
87: - `lint` and `script:check:lint` rewrite files.
88: - Repomix needs `ignore.customPatterns`, not `ignore.patterns`.
89: - On Windows, stop dev servers before cleaning, or files stay locked.
90: - After a full clean, run `pnpm install`.
`````

## File: repomix.config.json
`````json
 1: {
 2: 	"$schema": "https://repomix.com/schemas/1.19.0/schema.json",
 3: 	"output": {
 4: 		"filePath": ".context/skills.md",
 5: 		"style": "markdown",
 6: 		"filePathStyle": "target-relative",
 7: 		"fileSummary": true,
 8: 		"directoryStructure": true,
 9: 		"files": true,
10: 		"removeComments": false,
11: 		"showLineNumbers": true
12: 	},
13: 	"ignore": {
14: 		"useGitignore": true,
15: 		"useDefaultPatterns": true,
16: 		"customPatterns": [
17: 			".agents/**",
18: 			".claude/**",
19: 			".context/**",
20: 			"dump/**",
21: 			"docs/**",
22: 			"todo.md",
23: 			"skills-lock.json"
24: 		]
25: 	},
26: 	"security": {
27: 		"enableSecurityCheck": true
28: 	},
29: 	"tokenCount": {
30: 		"encoding": "o200k_base"
31: 	}
32: }
`````

## File: skills/nextjs-project-structure/references/jsdoc.md
`````markdown
 1: # JSDoc Comments
 2: 
 3: Editors show `/** */` comments on hover. This project is TypeScript, so use them to add meaning, not types.
 4: 
 5: For when to use JSDoc and when to use `//`, see `naming-and-comments.md`.
 6: 
 7: ## When to write one
 8: 
 9: - **Always:** each env variable (see `env.md`).
10: - **When the name and types aren't enough:** exported functions, hooks, components, types, and server actions. Say what a caller can't see: units, side effects, errors, limits.
11: - **Never:** to repeat the name, or on obvious private code.
12: 
13: ## Syntax
14: 
15: - Start with exactly `/**`. `/*` and `//` comments don't show on hover.
16: - Place it directly above the thing it documents.
17: - One line if it fits. Otherwise a short summary first, then tags.
18: - **NEVER** add types in tags (`{string}`). TypeScript already has them.
19: 
20: ## Tags
21: 
22: | Tag            | Use for                                 |
23: | :------------- | :-------------------------------------- |
24: | `@param`       | A parameter whose meaning isn't obvious |
25: | `@returns`     | What the result means, such as `null`   |
26: | `@throws`      | When it throws                          |
27: | `@example`     | A call that is easy to get wrong        |
28: | `@deprecated`  | What to use instead                     |
29: | `@see`         | A related link or symbol                |
30: | `{@link Name}` | An inline link to a symbol              |
31: 
32: Add only the tags that tell the reader something new.
33: 
34: ## Examples
35: 
36: ```ts
37: // Bad: repeats the name and the types
38: /** Formats the price. @param amount - The amount. @returns The string. */
39: 
40: // Good
41: /**
42:  * Formats a price for display in Indian rupees.
43:  *
44:  * @param paise - Amount in paise, not rupees.
45:  * @example formatPrice(49900) // "₹499.00"
46:  */
47: export function formatPrice(paise: number): string {
48:   return new Intl.NumberFormat("en-IN", {
49:     style: "currency",
50:     currency: "INR",
51:   }).format(paise / 100);
52: }
53: ```
54: 
55: Fields of a type or props interface show on hover too:
56: 
57: ```ts
58: interface UploadProps {
59:   /** Largest allowed file, in bytes. */
60:   maxSize: number;
61:   /** @deprecated Use `onComplete`. */
62:   onDone?: () => void;
63:   onComplete: (url: string) => void;
64: }
65: ```
66: 
67: ## Notes
68: 
69: - Use `//` inside a function body to explain why a line is there.
70: - Update or delete the comment when the code changes.
71: - The `jsdoc` command-line tool isn't needed here. Don't install it unless the user asks for generated docs.
`````

## File: biome.json
`````json
 1: {
 2: 	"$schema": "https://biomejs.dev/schemas/2.6.10/schema.json",
 3: 	"vcs": {
 4: 		"enabled": true,
 5: 		"clientKind": "git",
 6: 		"useIgnoreFile": true
 7: 	},
 8: 	"files": {
 9: 		"ignoreUnknown": false,
10: 		"includes": ["**", "!**/SKILL.md"]
11: 	},
12: 	"markdown": {
13: 		"parser": {
14: 			"frontmatter": true
15: 		}
16: 	},
17: 	"formatter": {
18: 		"enabled": true,
19: 		"indentStyle": "tab"
20: 	},
21: 	"linter": {
22: 		"enabled": true,
23: 		"rules": {
24: 			"preset": "recommended"
25: 		}
26: 	},
27: 	"javascript": {
28: 		"formatter": {
29: 			"quoteStyle": "double"
30: 		}
31: 	},
32: 	"assist": {
33: 		"enabled": true,
34: 		"actions": {
35: 			"source": {
36: 				"organizeImports": "on"
37: 			}
38: 		}
39: 	}
40: }
`````

## File: package.json
`````json
 1: {
 2: 	"name": "skills",
 3: 	"version": "2.0.0",
 4: 	"description": "",
 5: 	"main": "index.js",
 6: 	"scripts": {
 7: 		"g:docs": "repomix"
 8: 	},
 9: 	"keywords": [],
10: 	"author": "",
11: 	"license": "ISC",
12: 	"devEngines": {
13: 		"packageManager": {
14: 			"name": "pnpm",
15: 			"version": "12.26.0",
16: 			"onFail": "download"
17: 		}
18: 	},
19: 	"packageManager": "pnpm@12.26.0",
20: 	"type": "module",
21: 	"devDependencies": {
22: 		"@biomejs/biome": "2.6.10"
23: 	},
24: 	"dependencies": {
25: 		"repomix": "^1.19.0"
26: 	}
27: }
`````

## File: skills/nextjs-project-structure/references/boneyard.md
`````markdown
  1: # Loading Skeletons (`boneyard-js`)
  2: 
  3: Setup and placement rules for skeletons generated from the real UI. Checked against `boneyard-js@1.10.0`.
  4: 
  5: > Use this only if `boneyard-js` is in `package.json` or the user asks for it.
  6: 
  7: ## Rules
  8: 
  9: - **ALWAYS** import `BoneyardSkeleton` / `BoneyardSuspense` from `@/components/boneyard`.
 10: - **NEVER** import `boneyard-js/react` or `@/bones/registry` outside that wrapper (the generated registry is the only exception).
 11: - **NEVER** hand-write skeleton components, `*-skeleton.tsx` files or `skeletons/` folders.
 12: - **NEVER** edit `src/bones/` after the one-time stub below. Commit the whole folder.
 13: - **ALWAYS** give each skeleton a unique kebab-case `name`, matching its component filename.
 14: - **ALWAYS** use `pnpm`, not `npm` or `npx`.
 15: 
 16: ## Placement
 17: 
 18: | File                                 | Purpose                                |
 19: | :----------------------------------- | :------------------------------------- |
 20: | `boneyard.config.json`               | Project root: build and color settings |
 21: | `src/components/boneyard.tsx`        | Client wrapper                         |
 22: | `src/bones/registry.ts`              | Generated registry                     |
 23: | `src/bones/<name>.bones.json`        | Generated bones                        |
 24: | `src/features/<feature>/components/` | Skeleton wraps the real component here |
 25: 
 26: ## Setup
 27: 
 28: ### 1. Install
 29: 
 30: ```bash
 31: pnpm add boneyard-js
 32: ```
 33: 
 34: ### 2. Create `boneyard.config.json`
 35: 
 36: Match the colors to the theme tokens in `src/styles/global.css`. Hex values are allowed here.
 37: 
 38: ```json
 39: {
 40:   "out": "./src/bones",
 41:   "breakpoints": [375, 768, 1280],
 42:   "wait": 800,
 43:   "color": "#e5e5e5",
 44:   "darkColor": "#2a2a2a",
 45:   "animate": "shimmer",
 46:   "shimmerColor": "#ebebeb",
 47:   "darkShimmerColor": "#333333"
 48: }
 49: ```
 50: 
 51: ### 3. Create the registry stub (once)
 52: 
 53: The wrapper imports this file, so it must exist before the first build. The build overwrites it.
 54: 
 55: ```ts
 56: // src/bones/registry.ts
 57: "use client";
 58: 
 59: import { registerBones } from "boneyard-js";
 60: 
 61: registerBones({});
 62: ```
 63: 
 64: ### 4. Create the wrapper
 65: 
 66: ```tsx
 67: // src/components/boneyard.tsx
 68: "use client";
 69: 
 70: import { BoneSuspense, Skeleton } from "boneyard-js/react";
 71: import type { ComponentProps } from "react";
 72: 
 73: import "@/bones/registry";
 74: 
 75: type BoneyardSkeletonProps = ComponentProps<typeof Skeleton> & {
 76:   name: string;
 77: };
 78: 
 79: export function BoneyardSkeleton(props: BoneyardSkeletonProps) {
 80:   return <Skeleton {...props} />;
 81: }
 82: 
 83: type BoneyardSuspenseProps = ComponentProps<typeof BoneSuspense> & {
 84:   name: string;
 85: };
 86: 
 87: export function BoneyardSuspense(props: BoneyardSuspenseProps) {
 88:   return <BoneSuspense {...props} />;
 89: }
 90: ```
 91: 
 92: ## Usage
 93: 
 94: Use `fixture` when the real content needs auth or data. It renders during capture.
 95: 
 96: ```tsx
 97: <BoneyardSkeleton
 98:   name="profile-card"
 99:   loading={isLoading}
100:   fixture={<ProfileCardView user={mockUser} />}
101: >
102:   {user && <ProfileCardView user={user} />}
103: </BoneyardSkeleton>
104: ```
105: 
106: Use `BoneyardSuspense` where the content suspends:
107: 
108: ```tsx
109: <BoneyardSuspense name="recent-orders">
110:   <RecentOrders />
111: </BoneyardSuspense>
112: ```
113: 
114: ## Generate Bones
115: 
116: Start `pnpm dev`, then run in a second terminal:
117: 
118: ```bash
119: pnpm exec boneyard-js build
120: ```
121: 
122: - Rebuild after adding or renaming a skeleton, or changing a wrapped layout.
123: - After a rename or removal, delete the old `<name>.bones.json` and rebuild. A normal build keeps old bones in the registry.
124: - `--force` recaptures everything. Use it only when every skeleton route is reachable.
125: - For routes the crawler can't find, add `"routes": ["/dashboard"]` to the config.
126: - For protected routes without a `fixture`, use `auth` in the config with `env[NAME]` values and `--env-file .env.local`. Set `"resolveEnvVars": true`. Never commit real tokens.
127: 
128: ## Verify
129: 
130: 1. `src/bones/<name>.bones.json` exists.
131: 2. The loading state looks right on mobile and desktop, in light and dark mode.
132: 3. Typecheck passes.
133: 
134: ## Common Pitfalls
135: 
136: - **Empty `registerBones({})`:** the build hasn't run or captured nothing.
137: - **"Nothing captured":** the route wasn't visited, or the skeleton had no content or `fixture` to render.
138: - **Dark colors not applied:** boneyard reads the `.dark` class, not `prefers-color-scheme`.
139: - **Stale shapes:** rebuild; don't edit the JSON.
140: - **Color changes not showing:** rebuild, because runtime options are written into the registry.
`````

## File: skills/nextjs-project-structure/references/forms.md
`````markdown
  1: # Forms & Validation (TanStack Form + Zod)
  2: 
  3: ## Rules
  4: 
  5: - **ALWAYS** use `@tanstack/react-form` with a Zod schema. Don't mirror field values in `useState`.
  6: - **ALWAYS** share one schema between the form and the server action, in `src/features/<feature>/schemas/<name>-schema.ts`.
  7: - **ALWAYS** validate again on the server. Client validation is only for the user's convenience.
  8: - **ALWAYS** check authentication and permissions inside protected server actions.
  9: - **ALWAYS** build fields with Base UI `Field` for labels and errors.
 10: - **ALWAYS** give every field a default value, and disable submit while submitting.
 11: - Validate on submit first, then on change (`revalidateLogic`).
 12: 
 13: ## Setup
 14: 
 15: ```bash
 16: pnpm add @tanstack/react-form zod @base-ui/react
 17: ```
 18: 
 19: ## Schema
 20: 
 21: ```ts
 22: // src/features/contact/schemas/contact-schema.ts
 23: import { z } from "zod";
 24: 
 25: export const contactSchema = z.object({
 26:   email: z.email("Enter a valid email"),
 27: });
 28: 
 29: export type ContactValues = z.infer<typeof contactSchema>;
 30: ```
 31: 
 32: ## Server Action
 33: 
 34: ```ts
 35: // src/features/contact/actions/send-contact.ts
 36: "use server";
 37: 
 38: import { createContact } from "../queries/create-contact";
 39: import { contactSchema } from "../schemas/contact-schema";
 40: 
 41: export async function sendContact(input: unknown) {
 42:   const parsed = contactSchema.safeParse(input);
 43:   if (!parsed.success) {
 44:     return { ok: false as const, message: "Check the form and try again." };
 45:   }
 46: 
 47:   await createContact(parsed.data);
 48:   return { ok: true as const };
 49: }
 50: ```
 51: 
 52: ## Form
 53: 
 54: ```tsx
 55: // src/features/contact/components/contact-form.tsx
 56: "use client";
 57: 
 58: import { Field } from "@base-ui/react/field";
 59: import { revalidateLogic, useForm } from "@tanstack/react-form";
 60: import { useState } from "react";
 61: 
 62: import { sendContact } from "../actions/send-contact";
 63: import { type ContactValues, contactSchema } from "../schemas/contact-schema";
 64: 
 65: const defaultValues: ContactValues = { email: "" };
 66: 
 67: export function ContactForm() {
 68:   const [serverError, setServerError] = useState<string | null>(null);
 69:   const form = useForm({
 70:     defaultValues,
 71:     validationLogic: revalidateLogic(),
 72:     validators: { onDynamic: contactSchema },
 73:     onSubmit: async ({ value }) => {
 74:       setServerError(null);
 75:       try {
 76:         const result = await sendContact(value);
 77:         if (!result.ok) {
 78:           setServerError(result.message);
 79:           return;
 80:         }
 81:         form.reset();
 82:       } catch {
 83:         setServerError("Something went wrong. Try again.");
 84:       }
 85:     },
 86:   });
 87: 
 88:   return (
 89:     <form
 90:       noValidate
 91:       onSubmit={(event) => {
 92:         event.preventDefault();
 93:         form.handleSubmit();
 94:       }}
 95:     >
 96:       <form.Field name="email">
 97:         {(field) => (
 98:           <Field.Root name={field.name} invalid={!field.state.meta.isValid}>
 99:             <Field.Label>Email</Field.Label>
100:             <Field.Control
101:               type="email"
102:               value={field.state.value}
103:               onValueChange={field.handleChange}
104:               onBlur={field.handleBlur}
105:             />
106:             <Field.Error match={!field.state.meta.isValid}>
107:               {field.state.meta.errors[0]?.message}
108:             </Field.Error>
109:           </Field.Root>
110:         )}
111:       </form.Field>
112: 
113:       {serverError && <p role="alert">{serverError}</p>}
114: 
115:       <form.Subscribe selector={(state) => state.isSubmitting}>
116:         {(isSubmitting) => (
117:           <button type="submit" disabled={isSubmitting}>
118:             Send
119:           </button>
120:         )}
121:       </form.Subscribe>
122:     </form>
123:   );
124: }
125: ```
126: 
127: For other controls (select, checkbox, slider), read `node_modules/@base-ui/react/docs/react/handbook/forms.md`.
`````

## File: README.md
`````markdown
 1: # skills
 2: 
 3: Reusable agent skills by [sahilkumardev](https://github.com/sahilkumardev).
 4: 
 5: Each skill is a small set of instructions an AI coding agent loads when a task matches, so it follows your conventions instead of guessing them.
 6: 
 7: ## Install
 8: 
 9: Install every skill in this repo:
10: 
11: ```bash
12: npx skills add sahilkumardev/skills
13: ```
14: 
15: Or install one skill:
16: 
17: ```bash
18: npx skills add sahilkumardev/skills --skill nextjs-project-structure
19: ```
20: 
21: ## Available Skills
22: 
23: | Skill                                                                    | What it does                                                                                         |
24: | :----------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
25: | [`nextjs-project-structure`](./skills/nextjs-project-structure/SKILL.md) | Sets up and extends Next.js App Router projects: folder layout, stack, tooling and code conventions. |
26: 
27: ## `nextjs-project-structure`
28: 
29: Use it when you start a Next.js app, add a feature, page, route handler or tool, or need to decide where a file belongs.
30: 
31: ### How it works
32: 
33: 1. The agent reads `package.json` and the existing folders.
34: 2. It asks which structure you want: **Feature-based**, **Simple / type-based** or **Hybrid**.
35: 3. It asks what you want to set up, and only offers options that are not already applied.
36: 4. It reads the references that match the task, then makes the change.
37: 5. It runs `pnpm script:check:lint`, or your project's own lint and typecheck if that script is missing.
38: 
39: In an existing project it follows these rules for new code only. It never migrates libraries, renames or moves files, or overwrites config unless you ask.
40: 
41: ### What it covers
42: 
43: | Area                  | Reference                | Stack                                        |
44: | :-------------------- | :----------------------- | :------------------------------------------- |
45: | Folder structure      | `folder-structure.md`    | Feature-based, type-based or hybrid layouts  |
46: | Environment variables | `env.md`                 | `@t3-oss/env-nextjs`, Zod                    |
47: | Shared code & config  | `lib.md`                 | `cn`, app config, client singletons          |
48: | Tooling               | `tooling.md`             | Biome, maintenance scripts, Repomix, VS Code |
49: | Libraries             | `library.md`             | Which library to use, and when               |
50: | Styling & tokens      | `styling.md`             | Tailwind v4, semantic tokens, dark mode      |
51: | UI primitives         | `base-ui.md`             | `@base-ui/react`                             |
52: | Variants & layout     | `cva-and-layout.md`      | `cva`, `MaxWidthWrapper`                     |
53: | Icons                 | `icons.md`               | Hugeicons, Simple Icons                      |
54: | Forms                 | `forms.md`               | TanStack Form, Zod, server actions           |
55: | Client state          | `zustand.md`             | Zustand v5                                   |
56: | Loading skeletons     | `boneyard.md`            | `boneyard-js`                                |
57: | Naming & comments     | `naming-and-comments.md` | Naming rules, JSDoc vs `//`                  |
58: | JSDoc                 | `jsdoc.md`               | TypeScript-friendly JSDoc                    |
59: | Starter cleanup       | `setup.md`               | Home page, default `public/` icons, README   |
60: 
61: ### Conventions it assumes
62: 
63: - `pnpm` as the package manager.
64: - Biome for linting and formatting.
65: - Tailwind v4 with semantic tokens.
66: - kebab-case files and folders.
67: 
68: ## Repository Structure
69: 
70: Each skill uses progressive disclosure, so the agent loads only what the task needs:
71: 
72: ```text
73: skills/
74: └── <skill-name>/
75:     ├── SKILL.md       # triggers, core rules, and routing to references
76:     ├── references/    # detailed guides, read only when relevant
77:     └── assets/        # files the references tell the agent to copy
78: ```
79: 
80: - **`SKILL.md`** stays short. It says when the skill applies, lists the core rules, and routes each task to a reference.
81: - **`references/`** holds one guide per topic. Each guide is loaded only when the task matches it.
82: - **`assets/`** holds ready-made files, such as tooling configs and scripts, that a reference tells the agent to copy.
83: 
84: ## Adding a Reference
85: 
86: 1. Write `references/<topic>.md` with a **Rules** section first, then setup and examples.
87: 2. Add one row to the Reference Routing table in `SKILL.md`: the task, the file, and how to tell it is already applied.
88: 3. Add it to the table in this README.
`````

## File: skills/nextjs-project-structure/references/base-ui.md
`````markdown
 1: # UI Primitives (`@base-ui/react`)
 2: 
 3: Setup and placement rules. Base UI is unstyled; style it with Tailwind.
 4: 
 5: ## Rules
 6: 
 7: - **ALWAYS** build interactive primitives (dialog, menu, select, tooltip) on `@base-ui/react`.
 8: - **ALWAYS** put styled wrappers in `src/components/ui/<name>.tsx`; features import those.
 9: - **ALWAYS** import by subpath: `@base-ui/react/dialog`.
10: - **ALWAYS** compose with the `render` prop. Base UI has no `asChild`.
11: - **NEVER** render a link through `Button` (see `cva-and-layout.md`).
12: - **ALWAYS** read the component's docs before using it. Don't guess part or prop names.
13: - Examples assume Tailwind v4. On v3, convert unsupported classes.
14: 
15: ## Setup
16: 
17: ```bash
18: pnpm add @base-ui/react
19: ```
20: 
21: Popups render in portals. Isolate the app root so they stack above the page:
22: 
23: ```tsx
24: // src/app/layout.tsx (inside <body>)
25: <div className="isolate">{children}</div>
26: ```
27: 
28: For backdrops on iOS 26+ Safari, add to `src/styles/global.css`:
29: 
30: ```css
31: body {
32:   position: relative;
33: }
34: ```
35: 
36: ## Composition
37: 
38: ```tsx
39: <Menu.Trigger render={<Button variant="outline" />}>Options</Menu.Trigger>
40: ```
41: 
42: A custom component passed to `render` must forward all props and `ref` to its DOM node.
43: 
44: ## Styling and Forms
45: 
46: - Style states with data attributes, for example `data-disabled:opacity-50`. Each component's docs list its attributes.
47: - With `@tanstack/react-form`, connect Base UI controls via `<form.Field>` and `Field.Root` (see `forms.md`).
48: 
49: ## Docs Lookup
50: 
51: Read the copy shipped with the installed version first:
52: 
53: ```text
54: node_modules/@base-ui/react/docs/react/
55: ├── components/<name>.md   # dialog.md, select.md, ...
56: ├── handbook/<topic>.md    # styling, animation, composition, customization, forms, typescript
57: └── utils/<name>.md        # use-render, merge-props, ...
58: ```
59: 
60: If it is missing, use `https://base-ui.com/react/components/<name>.md` (same pattern for `handbook` and `utils`).
`````

## File: skills/nextjs-project-structure/references/icons.md
`````markdown
  1: # Icons (`@hugeicons/react` & `simple-icons`)
  2: 
  3: Standardized UI and brand icon setup for Next.js App Router projects using `@hugeicons/core-free-icons` for interface icons and `simple-icons` for third-party brand logos.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** use `@hugeicons/core-free-icons` rendered through `<Icon />` from `@/components/ui/icon` for all UI icons.
  8: - **ALWAYS** use `simple-icons` rendered through `<BrandIcon />` from `@/components/ui/brand-icon` for third-party brand and social logos (GitHub, X, Google, Discord, etc.).
  9: - **NEVER** install or import `lucide-react` or other icon packs (`react-icons`, `heroicons`, `@tabler/icons-react`). If `shadcn` adds `lucide-react` imports inside generated components, replace them with `<Icon />` and remove `lucide-react`.
 10: - **NEVER** import `HugeiconsIcon` directly inside pages or feature components—always go through `@/components/ui/icon` so default sizing, stroke width, and accessibility stay consistent.
 11: - **NEVER** use namespace imports with `simple-icons` (`import * as si from "simple-icons"`). Always use named imports (`import { siGithub } from "simple-icons"`) to preserve tree-shaking.
 12: - **ALWAYS** provide an `aria-label` on the parent `<button>` / `<a>` for icon-only controls, or pass `aria-label` to `<Icon />` / `<BrandIcon />` when an icon conveys standalone meaning without visible text.
 13: 
 14: ## Library Selection
 15: 
 16: | Use Case                                 | Library                      | Wrapper                      | Default Rendering                                                                          |
 17: | :--------------------------------------- | :--------------------------- | :--------------------------- | :----------------------------------------------------------------------------------------- |
 18: | UI actions, navigation, status, forms    | `@hugeicons/core-free-icons` | `@/components/ui/icon`       | Stroke-based, `size={18}`, `strokeWidth={1.5}`, `currentColor`                             |
 19: | Brand & social logos (GitHub, X, Stripe) | `simple-icons`               | `@/components/ui/brand-icon` | Fill-based (`24x24`), `size={18}`, `currentColor` (or official brand hex via `brandColor`) |
 20: | Product logo / custom brand mark         | Project SVG component        | `src/components/ui/logo.tsx` | Custom SVG owned by the project                                                            |
 21: 
 22: ## Setup Process
 23: 
 24: ### 1. Install Hugeicons
 25: 
 26: ```bash
 27: pnpm add @hugeicons/react @hugeicons/core-free-icons
 28: ```
 29: 
 30: ### 2. Create `src/components/ui/icon.tsx`
 31: 
 32: Wraps `HugeiconsIcon` with consistent defaults (`size = 18`, `strokeWidth = 1.5`, `absoluteStrokeWidth = true`) and automatic `aria-hidden` / `role="img"` handling:
 33: 
 34: ```tsx
 35: // src/components/ui/icon.tsx
 36: import { HugeiconsIcon } from "@hugeicons/react";
 37: import type * as React from "react";
 38: 
 39: export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"];
 40: 
 41: type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
 42: 	icon: IconType;
 43: };
 44: 
 45: export function Icon({
 46: 	size = 18,
 47: 	strokeWidth = 1.5,
 48: 	absoluteStrokeWidth = true,
 49: 	"aria-hidden": ariaHidden,
 50: 	role,
 51: 	...props
 52: }: IconProps) {
 53: 	const hasAccessibleName = Boolean(
 54: 		props["aria-label"] || props["aria-labelledby"],
 55: 	);
 56: 
 57: 	return (
 58: 		<HugeiconsIcon
 59: 			size={size}
 60: 			strokeWidth={strokeWidth}
 61: 			absoluteStrokeWidth={absoluteStrokeWidth}
 62: 			color="currentColor"
 63: 			aria-hidden={ariaHidden ?? (hasAccessibleName ? undefined : true)}
 64: 			role={role ?? (hasAccessibleName ? "img" : undefined)}
 65: 			{...props}
 66: 		/>
 67: 	);
 68: }
 69: ```
 70: 
 71: ### 3. Install Simple Icons (When Brand Logos Are Needed)
 72: 
 73: ```bash
 74: pnpm add simple-icons
 75: ```
 76: 
 77: ### 4. Create `src/components/ui/brand-icon.tsx`
 78: 
 79: Mirrors `Icon` ergonomics for `simple-icons`, defaulting to `currentColor` with an optional `brandColor` flag to apply the brand's official hex color. Uses separate decorative and accessible branches so Biome's `noSvgWithoutTitle` lint rule passes without suppressions:
 80: 
 81: ```tsx
 82: // src/components/ui/brand-icon.tsx
 83: import type * as React from "react";
 84: import type { SimpleIcon } from "simple-icons";
 85: 
 86: export type { SimpleIcon };
 87: 
 88: type BrandIconProps = Omit<
 89: 	React.SVGProps<SVGSVGElement>,
 90: 	"children" | "fill" | "viewBox"
 91: > & {
 92: 	icon: SimpleIcon;
 93: 	size?: number | string;
 94: 	/** Apply the official Simple Icons brand hex instead of `currentColor`. */
 95: 	brandColor?: boolean;
 96: };
 97: 
 98: export function BrandIcon({
 99: 	icon,
100: 	size = 18,
101: 	brandColor = false,
102: 	color,
103: 	"aria-label": ariaLabel,
104: 	"aria-labelledby": ariaLabelledBy,
105: 	"aria-hidden": ariaHidden,
106: 	role,
107: 	...props
108: }: BrandIconProps) {
109: 	const fillColor = color ?? (brandColor ? `#${icon.hex}` : "currentColor");
110: 	const hasAccessibleName = Boolean(ariaLabel || ariaLabelledBy);
111: 
112: 	if (!hasAccessibleName && ariaHidden !== false) {
113: 		return (
114: 			<svg
115: 				width={size}
116: 				height={size}
117: 				viewBox="0 0 24 24"
118: 				fill={fillColor}
119: 				aria-hidden="true"
120: 				{...props}
121: 			>
122: 				<path d={icon.path} />
123: 			</svg>
124: 		);
125: 	}
126: 
127: 	return (
128: 		<svg
129: 			width={size}
130: 			height={size}
131: 			viewBox="0 0 24 24"
132: 			fill={fillColor}
133: 			role={role ?? "img"}
134: 			aria-label={ariaLabel}
135: 			aria-labelledby={ariaLabelledBy}
136: 			aria-hidden={ariaHidden}
137: 			{...props}
138: 		>
139: 			<title>{ariaLabel ?? icon.title}</title>
140: 			<path d={icon.path} />
141: 		</svg>
142: 	);
143: }
144: ```
145: 
146: ## Usage Examples
147: 
148: ### UI Icons (`@/components/ui/icon`)
149: 
150: ```tsx
151: import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons";
152: 
153: import { Icon } from "@/components/ui/icon";
154: 
155: export function Actions() {
156: 	return (
157: 		<div className="flex items-center gap-2">
158: 			{/* Decorative icon paired with visible text (automatically aria-hidden) */}
159: 			<button type="button" className="inline-flex items-center gap-1.5">
160: 				Continue
161: 				<Icon icon={ArrowRight01Icon} size={16} />
162: 			</button>
163: 
164: 			{/* Icon-only button: label goes on the button */}
165: 			<button type="button" aria-label="Search">
166: 				<Icon icon={Search01Icon} />
167: 			</button>
168: 		</div>
169: 	);
170: }
171: ```
172: 
173: ### Brand Icons (`@/components/ui/brand-icon`)
174: 
175: ```tsx
176: import { siGithub, siX } from "simple-icons";
177: 
178: import { BrandIcon } from "@/components/ui/brand-icon";
179: 
180: export function SocialLinks() {
181: 	return (
182: 		<div className="flex items-center gap-3">
183: 			{/* Inherits parent text color */}
184: 			<a href="https://github.com/example" aria-label="GitHub">
185: 				<BrandIcon icon={siGithub} />
186: 			</a>
187: 
188: 			{/* Uses official brand hex color */}
189: 			<a href="https://x.com/example" aria-label="X">
190: 				<BrandIcon brandColor icon={siX} size={16} />
191: 			</a>
192: 		</div>
193: 	);
194: }
195: ```
196: 
197: ### Typing Icon Props in Reusable Components
198: 
199: Exported `IconType` and `SimpleIcon` let navigation configs and reusable components stay strictly typed:
200: 
201: ```tsx
202: import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
203: import { siDiscord, siGithub } from "simple-icons";
204: 
205: import type { SimpleIcon } from "@/components/ui/brand-icon";
206: import type { IconType } from "@/components/ui/icon";
207: 
208: interface NavItem {
209: 	label: string;
210: 	href: string;
211: 	icon: IconType;
212: }
213: 
214: interface SocialItem {
215: 	label: string;
216: 	href: string;
217: 	icon: SimpleIcon;
218: }
219: 
220: const navItems: NavItem[] = [
221: 	{ label: "Home", href: "/", icon: Home01Icon },
222: 	{ label: "Settings", href: "/settings", icon: Settings01Icon },
223: ];
224: 
225: const socialItems: SocialItem[] = [
226: 	{ label: "GitHub", href: "https://github.com", icon: siGithub },
227: 	{ label: "Discord", href: "https://discord.com", icon: siDiscord },
228: ];
229: ```
230: 
231: ## Common Pitfalls
232: 
233: - **Rendering Hugeicons as JSX tags (`<Search01Icon />`):** `@hugeicons/core-free-icons` exports icon data objects, not React components. Always pass them via `<Icon icon={Search01Icon} />`.
234: - **Letting `shadcn` pull in `lucide-react`:** Newly added shadcn/ui primitives often import `ChevronDown`, `Check`, or `X` from `lucide-react`. Replace those imports with `@/components/ui/icon` and uninstall `lucide-react` if it was added to `package.json`.
235: - **Importing all of `simple-icons` (`import * as icons from "simple-icons"`):** Bundles thousands of SVG paths and inflates client JavaScript. Always import individual icons (`import { siGithub } from "simple-icons"`).
236: - **Biome `noSvgWithoutTitle` errors on custom SVGs:** `BrandIcon` avoids this by returning static `aria-hidden="true"` for decorative icons and rendering `<title>` only for accessible icons.
237: - **Using `brandColor` on dark surfaces with dark brands:** Brands like GitHub (`#181717`) or X (`#000000`) disappear on dark backgrounds when `brandColor` is enabled. Leave `brandColor={false}` (the default `currentColor`) unless contrast is verified.
`````

## File: skills/nextjs-project-structure/references/zustand.md
`````markdown
  1: # Client State (`zustand`)
  2: 
  3: Placement and setup rules for Zustand v5, plus the patterns that prevent bugs.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** use Zustand for shared, frequently changing client state.
  8: - **NEVER** copy server data or URL filters (search, page, tab) into a store.
  9: - **ALWAYS** keep a single-feature store in `src/features/<feature>/stores/`. Move it to `src/stores/` when a second feature imports it.
 10: - **ALWAYS** name files `<domain>-store.ts` and type them with `create<Store>()(...)`.
 11: - **NEVER** read or write a store in a Server Component.
 12: - **ALWAYS** select single fields, or use `useShallow` for object selectors.
 13: - **NEVER** store values you can derive.
 14: 
 15: ## Setup
 16: 
 17: ```bash
 18: pnpm add zustand
 19: ```
 20: 
 21: ## Selectors
 22: 
 23: ```tsx
 24: const name = useUserStore((state) => state.name);
 25: 
 26: const profile = useUserStore(
 27:   useShallow((state) => ({ name: state.name, role: state.role })),
 28: );
 29: ```
 30: 
 31: `useShallow` comes from `zustand/react/shallow`. Without it, a new object on each call causes a render loop.
 32: 
 33: ## Async Actions
 34: 
 35: Read with `get()` after `await`, and ignore superseded responses. `reset` must advance the request id, never rewind it.
 36: 
 37: ```ts
 38: // src/stores/item-store.ts
 39: import { create } from "zustand";
 40: 
 41: interface Item {
 42:   id: string;
 43:   title: string;
 44: }
 45: 
 46: interface ItemStore {
 47:   item: Item | null;
 48:   loading: boolean;
 49:   error: string | null;
 50:   requestId: number;
 51:   fetchItem: (id: string) => Promise<void>;
 52:   reset: () => void;
 53: }
 54: 
 55: const initialState = { item: null, loading: false, error: null };
 56: 
 57: export const useItemStore = create<ItemStore>()((set, get) => ({
 58:   ...initialState,
 59:   requestId: 0,
 60: 
 61:   fetchItem: async (id) => {
 62:     const requestId = get().requestId + 1;
 63:     set({ loading: true, error: null, requestId });
 64: 
 65:     try {
 66:       const response = await fetch(`/api/items/${id}`);
 67:       if (!response.ok) {
 68:         throw new Error(`Request failed: ${response.status}`);
 69:       }
 70:       const item = (await response.json()) as Item;
 71:       if (get().requestId === requestId) {
 72:         set({ item, loading: false });
 73:       }
 74:     } catch (error: unknown) {
 75:       if (get().requestId === requestId) {
 76:         const message = error instanceof Error ? error.message : "Load failed";
 77:         set({ error: message, loading: false });
 78:       }
 79:     }
 80:   },
 81: 
 82:   reset: () =>
 83:     set((state) => ({ ...initialState, requestId: state.requestId + 1 })),
 84: }));
 85: ```
 86: 
 87: ## Persisted State
 88: 
 89: Persist only what is needed, and render it only after hydration.
 90: 
 91: ```ts
 92: // src/stores/preferences-store.ts
 93: import { env } from "@env";
 94: import { useSyncExternalStore } from "react";
 95: import { create } from "zustand";
 96: import { devtools, persist } from "zustand/middleware";
 97: 
 98: interface PreferencesStore {
 99:   collapsed: boolean;
100:   setCollapsed: (collapsed: boolean) => void;
101: }
102: 
103: export const usePreferencesStore = create<PreferencesStore>()(
104:   devtools(
105:     persist(
106:       (set) => ({
107:         collapsed: false,
108:         setCollapsed: (collapsed) => set({ collapsed }),
109:       }),
110:       {
111:         name: "app-preferences",
112:         partialize: (state) => ({ collapsed: state.collapsed }),
113:       },
114:     ),
115:     { enabled: env.NODE_ENV === "development" },
116:   ),
117: );
118: 
119: export function usePreferencesHydrated() {
120:   return useSyncExternalStore(
121:     (onChange) => usePreferencesStore.persist.onFinishHydration(onChange),
122:     () => usePreferencesStore.persist.hasHydrated(),
123:     () => false,
124:   );
125: }
126: ```
127: 
128: ## Stores Seeded With Server Data
129: 
130: A module-level store is shared across server renders. When initial values come from the server, create one store per provider instead.
131: 
132: ```tsx
133: // src/stores/cart-store-provider.tsx
134: "use client";
135: 
136: import { createContext, type ReactNode, useContext, useState } from "react";
137: import { createStore, useStore } from "zustand";
138: 
139: interface CartStore {
140:   ids: string[];
141:   add: (id: string) => void;
142: }
143: 
144: function createCartStore(ids: string[]) {
145:   return createStore<CartStore>()((set) => ({
146:     ids,
147:     add: (id) => set((state) => ({ ids: [...state.ids, id] })),
148:   }));
149: }
150: 
151: const CartContext = createContext<ReturnType<typeof createCartStore> | null>(
152:   null,
153: );
154: 
155: export function CartStoreProvider({
156:   initialIds,
157:   children,
158: }: {
159:   initialIds: string[];
160:   children: ReactNode;
161: }) {
162:   const [store] = useState(() => createCartStore(initialIds));
163:   return <CartContext value={store}>{children}</CartContext>;
164: }
165: 
166: export function useCartStore<T>(selector: (state: CartStore) => T) {
167:   const store = useContext(CartContext);
168:   if (!store) {
169:     throw new Error("useCartStore must be used inside CartStoreProvider");
170:   }
171:   return useStore(store, selector);
172: }
173: ```
`````

## File: .gitignore
`````
1: node_modules
2: .DS_Store
3: Thumbs.db
4: *.log
5: 
6: dump
7: .context/
`````

## File: skills/nextjs-project-structure/references/cva-and-layout.md
`````markdown
 1: # Variants (`cva`) & Layout Wrapper
 2: 
 3: ## Rules
 4: 
 5: - **ALWAYS** use `cva` for components with several variants or sizes. For a one-off condition, use `cn()` alone.
 6: - **ALWAYS** pass `cva` output through `cn()` with the caller's `className` last, so Tailwind conflicts resolve.
 7: - **ALWAYS** export the `*Variants` function so links can share the style.
 8: - **ALWAYS** use `MaxWidthWrapper` for page-width containment, once per horizontal band.
 9: - **ALWAYS** build interactive parts on `@base-ui/react` (see `base-ui.md`).
10: - Document exports with JSDoc only where the name and types don't say enough (see `naming-and-comments.md`).
11: 
12: ## Setup
13: 
14: ```bash
15: pnpm add class-variance-authority @base-ui/react
16: ```
17: 
18: `cn` is not a package. It is exported from `@/lib/utils` (see `lib.md`).
19: 
20: ## Button
21: 
22: ```tsx
23: // src/components/ui/button.tsx
24: import { Button as BaseButton } from "@base-ui/react/button";
25: import { cva, type VariantProps } from "class-variance-authority";
26: import type { ComponentProps } from "react";
27: 
28: import { cn } from "@/lib/utils";
29: 
30: /** Button styles. Also apply them to a `<Link>` that should look like a button. */
31: export const buttonVariants = cva(
32:   "inline-flex items-center justify-center gap-2 font-medium transition-colors data-disabled:pointer-events-none data-disabled:opacity-50",
33:   {
34:     variants: {
35:       variant: {
36:         primary: "bg-fg text-canvas hover:bg-fg/90",
37:         outline: "border border-line bg-surface text-fg hover:bg-canvas",
38:       },
39:       size: {
40:         sm: "h-8 px-3 text-xs",
41:         md: "h-9 px-4 text-sm",
42:       },
43:     },
44:     defaultVariants: { variant: "primary", size: "md" },
45:   },
46: );
47: 
48: type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> &
49:   VariantProps<typeof buttonVariants> & { className?: string };
50: 
51: export function Button({ className, variant, size, ...props }: ButtonProps) {
52:   return (
53:     <BaseButton
54:       className={cn(buttonVariants({ variant, size }), className)}
55:       {...props}
56:     />
57:   );
58: }
59: ```
60: 
61: ## Link Styled as a Button
62: 
63: Keep link semantics. Style `<Link>` directly instead of rendering it through `Button`.
64: 
65: ```tsx
66: <Link
67:   href="/docs"
68:   className={buttonVariants({ variant: "outline", size: "sm" })}
69: >
70:   Read Docs
71: </Link>
72: ```
73: 
74: ## Max Width Wrapper
75: 
76: ```tsx
77: // src/components/max-width-wrapper.tsx
78: import type { ComponentProps } from "react";
79: 
80: import { cn } from "@/lib/utils";
81: 
82: /** Centers content and limits its width. Use it once per horizontal band. */
83: export function MaxWidthWrapper({
84:   className,
85:   ...props
86: }: ComponentProps<"div">) {
87:   return (
88:     <div
89:       className={cn("mx-auto w-full max-w-screen-2xl px-4 sm:px-6", className)}
90:       {...props}
91:     />
92:   );
93: }
94: ```
95: 
96: Put full-width backgrounds and borders on the outer `<section>`, and the wrapper inside it.
`````

## File: skills/nextjs-project-structure/SKILL.md
`````markdown
 1: ---
 2: name: nextjs-project-structure
 3: description: "Folder structure and stack setup for Next.js projects. Use when starting a Next.js app, adding a feature, page, route handler, env variable, or tool to one, writing code comments, or deciding where a file should live."
 4: ---
 5: 
 6: # Next.js Project Structure & Stack
 7: 
 8: ## Workflow
 9: 
10: 1. **Inspect.** Read `package.json` and the existing folders. Note the structure in use and what is already set up.
11: 2. **Pick the structure.** Before creating anything, ask the user which one they want:
12:    - `Feature-based`
13:    - `Simple / type-based`
14:    - `Hybrid`
15: 
16:    Skip this if the task adds no files or folders. Don't ask again once it is chosen. If the project already follows one clearly, say which and confirm it.
17: 
18: 3. **Pick the setup.** Ask what they want to set up, offering only **Setup** references that are **not already applied**. If the request already names the task, skip this question.
19: 4. **Read.** Read every reference that matches the task before writing code.
20: 5. **Change.** Make only the requested change.
21: 6. **Verify.** Run `pnpm script:check:lint` (it rewrites files with Biome). If the script is missing, run the project's own lint and typecheck.
22: 
23: When the user asks to set up something else later, repeat from step 3. Check the project again, so finished options stay off the list.
24: 
25: ## Structures
26: 
27: | Structure           | Where code goes                                                                                            |
28: | :------------------ | :--------------------------------------------------------------------------------------------------------- |
29: | Feature-based       | `src/features/<feature>/`. Move code to a shared folder when a second feature imports it.                  |
30: | Simple / type-based | Grouped by kind: `src/components/`, `src/hooks/`, `src/lib/`. No `features/` folder.                       |
31: | Hybrid              | Type-based by default. Create `src/features/<feature>/` once a domain needs its own components plus logic. |
32: 
33: ## Core Rules
34: 
35: These apply to every structure.
36: 
37: - Pages live in `src/app/(pages)/` and route handlers in `src/app/api/`. Keep route files thin.
38: - Use kebab-case for files and folders.
39: - Import `cn` from `@/lib/utils` and `env` from `@env`.
40: - Use `pnpm`.
41: - Use clear names. Comment only to explain why. Use JSDoc for env variables, and for exports whose name and types don't say enough (see `jsdoc.md`).
42: - Create files, folders, and dependencies only when needed.
43: 
44: ## Existing Projects
45: 
46: - Follow these rules for new code.
47: - **NEVER** migrate libraries, rename or move existing files, or overwrite config unless the user asks.
48: - If the project conflicts with this skill, say so and ask which to follow.
49: 
50: ## Reference Routing
51: 
52: All paths are inside `references/`. If no row matches the task, follow the Core Rules and don't guess a reference file.
53: 
54: ### Setup
55: 
56: | Task                                                            | Read                     | Already applied when                                            |
57: | :-------------------------------------------------------------- | :----------------------- | :-------------------------------------------------------------- |
58: | Choose a folder structure, or decide where a file goes          | `folder-structure.md`    | `src/` already follows one of the three structures              |
59: | Set up env variables, or add one                                | `env.md`                 | `env.ts` exists at the project root                             |
60: | Set up Biome, maintenance scripts, Repomix, or VS Code settings | `tooling.md`             | `biome.json` and `scripts/check-lint.mts` exist                 |
61: | Set up `cn`, app config, or a shared client in `src/lib/`       | `lib.md`                 | `src/lib/utils.ts` and `src/lib/config.ts` exist                |
62: | Set up loading skeletons (`boneyard-js`)                        | `boneyard.md`            | `src/components/boneyard.tsx` exists                            |
63: | Add a form or validate input (TanStack Form + Zod)              | `forms.md`               | `@tanstack/react-form` is in `package.json`                     |
64: | Add icons or brand logos                                        | `icons.md`               | `src/components/ui/icon.tsx` exists                             |
65: | Add a dialog, menu, select, tooltip or other primitive          | `base-ui.md`             | `@base-ui/react` is in `package.json`                           |
66: | Add shared client state (Zustand)                               | `zustand.md`             | `zustand` is in `package.json`                                  |
67: | Name things or decide whether to comment                        | `naming-and-comments.md` | Always applies; read it before writing code                     |
68: | Add a variant component or a layout wrapper                     | `cva-and-layout.md`      | `src/components/ui/button.tsx` exists                           |
69: | Set up theme tokens, dark mode, or Tailwind styling rules       | `styling.md`             | `src/styles/global.css` has an `@theme` block                   |
70: | Clean up the starter (home page, default icons, README)         | `setup.md`               | `public/next.svg` is gone and `src/app/(pages)/page.tsx` exists |
71: 
72: ### Conventions
73: 
74: Read these when the task involves them. Don't offer them as setup options.
75: 
76: | Task                                     | Read                     |
77: | :--------------------------------------- | :----------------------- |
78: | Write or improve comments                | `jsdoc.md`               |
79: | Choose or add a library                  | `library.md`             |
80: | Name things or decide whether to comment | `naming-and-comments.md` |
81: 
82: <!--
83: New reference: add one row to Setup (something installed or created once)
84: or Conventions (a rule for writing code).
85: -->
`````
