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
```
skills/
  nextjs-project-structure/
    SKILL.md
.gitignore
biome.json
package.json
README.md
repomix.config.json
```

# Files

## File: repomix.config.json
```json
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
```

## File: biome.json
```json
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
```

## File: package.json
```json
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
```

## File: README.md
```markdown
1: ## Skill revamped
```

## File: .gitignore
```
1: node_modules
2: .DS_Store
3: Thumbs.db
4: *.log
5: 
6: dump
7: .context/
```

## File: skills/nextjs-project-structure/SKILL.md
```markdown
 1: ---
 2: name: nextjs-project-structure
 3: description: "Project structure and standard stack for Next.js App Router apps: folder layout, feature modules, kebab-case naming, env validation, Tailwind v4 tokens, Base UI, icons, CVA, TanStack Form, Zustand, Boneyard skeletons, Biome, and maintenance scripts. Use whenever setting up a Next.js project, adding or moving a route, feature, component, form, store, style, or loading state, or deciding where a file belongs. Do not use for non-Next.js or backend-only projects."
 4: ---
 5: 
 6: # Next.js Project Structure & Stack
 7: 
 8: ## Workflow
 9: 
10: 1. Check `package.json` and the existing folders.
11: 2. Read every reference below that matches the task, before writing code.
12: 3. Make the change.
13: 4. Run `pnpm script:check:all` (it also rewrites files with Biome). If the script is missing, run the project's own lint and typecheck.
14: 
15: ## Reference Routing
16: 
17: All paths are inside `references/`.
18: 
19: | Task                                                            | Read                     |
20: | :-------------------------------------------------------------- | :----------------------- |
21: | Creating, moving or placing files and folders                   | `project-structure.md`   |
22: | Writing or editing any code                                     | `code-style.md`          |
23: | `src/lib/`, `cn`, app config, fonts, server clients             | `lib-and-config.md`      |
24: | Environment variables                                           | `env-setup.md`           |
25: | Styling, Tailwind classes, theme tokens, dark mode              | `styling-and-tokens.md`  |
26: | Variants, buttons, page width                                   | `cva-and-layout.md`      |
27: | Dialogs, menus, selects and other primitives                    | `base-ui.md`             |
28: | Interface or brand icons                                        | `icons.md`               |
29: | Forms and validation                                            | `forms.md`               |
30: | Shared client state                                             | `zustand.md`             |
31: | Loading states, only if `boneyard-js` is installed or requested | `boneyard.md`            |
32: | Project setup, Biome, scripts, editor settings, Repomix         | `tooling-and-scripts.md` |
33: 
34: ## Core Rules
35: 
36: - Pages live in `src/app/(pages)/`; route handlers in `src/app/api/`. Keep route files thin.
37: - Feature code lives in `src/features/<feature>/`. Move it to a shared folder when a second feature imports it.
38: - Files and folders use kebab-case.
39: - Import `cn` from `@/lib/utils` and `env` from `@env`.
40: - Use `pnpm`.
41: - Use clear names; comment only to explain why.
42: - Create files, folders and dependencies only when needed.
43: 
44: ## Existing Projects
45: 
46: - Follow these rules for new code.
47: - **NEVER** migrate libraries, rename or move existing files, or overwrite config unless the user asks.
48: - If the project conflicts with this skill, say so and ask which to follow.
```
