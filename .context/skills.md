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
````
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
      env.md
      folder-strucutre.md
      jsdoc.md
      lib.md
      library.md
      tooling.md
    SKILL.md
.gitignore
biome.json
package.json
README.md
repomix.config.json
````

# Files

## File: skills/nextjs-project-structure/references/library.md
````markdown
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
````

## File: skills/nextjs-project-structure/assets/scripts/check-lint.mts
````typescript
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
````

## File: skills/nextjs-project-structure/assets/scripts/clean-modules.mts
````typescript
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
````

## File: skills/nextjs-project-structure/assets/vscode/extensions.json
````json
1: {
2:   "recommendations": ["biomejs.biome", "bradlc.vscode-tailwindcss"]
3: }
````

## File: skills/nextjs-project-structure/assets/vscode/settings.json
````json
1: {
2:   "editor.defaultFormatter": "biomejs.biome",
3:   "editor.formatOnSave": true,
4:   "editor.codeActionsOnSave": {
5:     "source.fixAll.biome": "explicit",
6:     "source.organizeImports.biome": "explicit"
7:   }
8: }
````

## File: skills/nextjs-project-structure/assets/biome.json
````json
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
````

## File: skills/nextjs-project-structure/assets/repomix.config.json
````json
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
````

## File: skills/nextjs-project-structure/references/env.md
````markdown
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
````

## File: skills/nextjs-project-structure/references/folder-strucutre.md
````markdown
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
````

## File: skills/nextjs-project-structure/references/jsdoc.md
````markdown
 1: # JSDoc Comments
 2: 
 3: Editors show `/** */` comments on hover. This project is TypeScript, so use them to add meaning, not types.
 4: 
 5: ## When to write one
 6: 
 7: - **Always:** each env variable (see `env.md`).
 8: - **When the name and types aren't enough:** exported functions, hooks, components, types, and server actions. Say what a caller can't see: units, side effects, errors, limits.
 9: - **Never:** to repeat the name, or on obvious private code.
10: 
11: ## Syntax
12: 
13: - Start with exactly `/**`. `/*` and `//` comments don't show on hover.
14: - Place it directly above the thing it documents.
15: - One line if it fits. Otherwise a short summary first, then tags.
16: - **NEVER** add types in tags (`{string}`). TypeScript already has them.
17: 
18: ## Tags
19: 
20: | Tag            | Use for                                 |
21: | :------------- | :-------------------------------------- |
22: | `@param`       | A parameter whose meaning isn't obvious |
23: | `@returns`     | What the result means, such as `null`   |
24: | `@throws`      | When it throws                          |
25: | `@example`     | A call that is easy to get wrong        |
26: | `@deprecated`  | What to use instead                     |
27: | `@see`         | A related link or symbol                |
28: | `{@link Name}` | An inline link to a symbol              |
29: 
30: Add only the tags that tell the reader something new.
31: 
32: ## Examples
33: 
34: ```ts
35: // Bad: repeats the name and the types
36: /** Formats the price. @param amount - The amount. @returns The string. */
37: 
38: // Good
39: /**
40:  * Formats a price for display in Indian rupees.
41:  *
42:  * @param paise - Amount in paise, not rupees.
43:  * @example formatPrice(49900) // "₹499.00"
44:  */
45: export function formatPrice(paise: number): string {
46:   return new Intl.NumberFormat("en-IN", {
47:     style: "currency",
48:     currency: "INR",
49:   }).format(paise / 100);
50: }
51: ```
52: 
53: Fields of a type or props interface show on hover too:
54: 
55: ```ts
56: interface UploadProps {
57:   /** Largest allowed file, in bytes. */
58:   maxSize: number;
59:   /** @deprecated Use `onComplete`. */
60:   onDone?: () => void;
61:   onComplete: (url: string) => void;
62: }
63: ```
64: 
65: ## Notes
66: 
67: - Use `//` inside a function body to explain why a line is there.
68: - Update or delete the comment when the code changes.
69: - The `jsdoc` command-line tool isn't needed here. Don't install it unless the user asks for generated docs.
````

## File: skills/nextjs-project-structure/references/lib.md
````markdown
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
````

## File: skills/nextjs-project-structure/references/tooling.md
````markdown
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
````

## File: repomix.config.json
````json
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
````

## File: biome.json
````json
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
````

## File: package.json
````json
 1: {
 2: 	"name": "skills",
 3: 	"version": "1.0.0",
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
````

## File: README.md
````markdown
1: ## Skill revamped
````

## File: .gitignore
````
1: node_modules
2: .DS_Store
3: Thumbs.db
4: *.log
5: 
6: dump
7: .context/
````

## File: skills/nextjs-project-structure/SKILL.md
````markdown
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
56: | Task                                                            | Read                  | Already applied when                               |
57: | :-------------------------------------------------------------- | :-------------------- | :------------------------------------------------- |
58: | Choose a folder structure, or decide where a file goes          | `folder-structure.md` | `src/` already follows one of the three structures |
59: | Set up env variables, or add one                                | `env.md`              | `env.ts` exists at the project root                |
60: | Set up Biome, maintenance scripts, Repomix, or VS Code settings | `tooling.md`          | `biome.json` and `scripts/check-lint.mts` exist    |
61: | Set up `cn`, app config, or a shared client in `src/lib/`       | `lib.md`              | `src/lib/utils.ts` and `src/lib/config.ts` exist   |
62: 
63: ### Conventions
64: 
65: Read these when the task involves them. Don't offer them as setup options.
66: 
67: | Task                      | Read         |
68: | :------------------------ | :----------- |
69: | Write or improve comments | `jsdoc.md`   |
70: | Choose or add a library   | `library.md` |
71: 
72: <!--
73: New reference: add one row to Setup (something installed or created once)
74: or Conventions (a rule for writing code).
75: -->
````
