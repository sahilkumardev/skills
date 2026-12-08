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
    references/
      cva-and-layout.md
      env-setup.md
      icons.md
      lib-and-config.md
      tooling-and-scripts.md
      zustand.md
    SKILL.md
.gitignore
biome.json
package.json
README.md
repomix.config.json
````

# Files

## File: repomix.config.json
````json
 1: {
 2:   "$schema": "https://repomix.com/schemas/1.19.0/schema.json",
 3:   "output": {
 4:     "filePath": ".context/skills.md",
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
26:   "security": {
27:     "enableSecurityCheck": true
28:   },
29:   "tokenCount": {
30:     "encoding": "o200k_base"
31:   }
32: }
````

## File: skills/nextjs-project-structure/references/cva-and-layout.md
````markdown
  1: # Component Variants (`cva`) & Layout Wrapper
  2: 
  3: Standardizes prop-driven Tailwind variants with `class-variance-authority` and consistent page-width containment with `MaxWidthWrapper`.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** use `class-variance-authority` (`cva`) for components with multiple visual variants or sizes (`Button`, `Badge`, `Alert`, `Card`, `Input`).
  8: - **ALWAYS** wrap the `cva` output with `cn()` from `@/lib/utils` (`cn(buttonVariants({ variant, size }), className)`) so caller-supplied classes resolve Tailwind conflicts cleanly.
  9: - **ALWAYS** export both the component and its `*Variants` function (plus `VariantProps`) so sibling elements like Next.js `<Link>` can reuse the exact same styles.
 10: - **NEVER** use `cva` for simple one-off conditional classes—use `cn("base", isActive && "bg-muted", className)` directly.
 11: - **ALWAYS** use `MaxWidthWrapper` from `@/components/max-width-wrapper` to constrain top-level page sections, headers, and footers instead of repeating `mx-auto max-w-... px-...` across files.
 12: 
 13: ## Setup Process
 14: 
 15: ### 1. Install `class-variance-authority`
 16: 
 17: ```bash
 18: pnpm add class-variance-authority
 19: ```
 20: 
 21: ### 2. Create `src/components/max-width-wrapper.tsx`
 22: 
 23: Uses `React.ComponentProps<"div">` so standard HTML attributes (`id`, `role`, `data-*`, `aria-*`) type-check cleanly under strict TypeScript, and includes `w-full` so it never collapses inside flex containers:
 24: 
 25: ```tsx
 26: // src/components/max-width-wrapper.tsx
 27: import type * as React from "react";
 28: 
 29: import { cn } from "@/lib/utils";
 30: 
 31: type MaxWidthWrapperProps = React.ComponentProps<"div">;
 32: 
 33: export function MaxWidthWrapper({
 34:   children,
 35:   className,
 36:   ...props
 37: }: MaxWidthWrapperProps) {
 38:   return (
 39:     <div
 40:       className={cn("mx-auto w-full max-w-screen-2xl px-4 sm:px-6", className)}
 41:       {...props}
 42:     >
 43:       {children}
 44:     </div>
 45:   );
 46: }
 47: ```
 48: 
 49: ## Usage Examples
 50: 
 51: ### Variant Component with `cva` + `cn`
 52: 
 53: ```tsx
 54: // src/components/ui/button.tsx
 55: import { cva, type VariantProps } from "class-variance-authority";
 56: import type * as React from "react";
 57: 
 58: import { cn } from "@/lib/utils";
 59: 
 60: export const buttonVariants = cva(
 61:   "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
 62:   {
 63:     variants: {
 64:       variant: {
 65:         primary: "bg-foreground text-background hover:bg-foreground/90",
 66:         secondary: "bg-muted text-foreground hover:bg-muted/80",
 67:         outline: "border bg-background hover:bg-muted",
 68:         ghost: "hover:bg-muted",
 69:       },
 70:       size: {
 71:         sm: "h-8 px-3 text-xs",
 72:         md: "h-9 px-4 text-sm",
 73:         lg: "h-10 px-5 text-sm",
 74:         icon: "size-9",
 75:       },
 76:     },
 77:     defaultVariants: {
 78:       variant: "primary",
 79:       size: "md",
 80:     },
 81:   },
 82: );
 83: 
 84: type ButtonProps = React.ComponentProps<"button"> &
 85:   VariantProps<typeof buttonVariants>;
 86: 
 87: export function Button({
 88:   className,
 89:   variant,
 90:   size,
 91:   type = "button",
 92:   ...props
 93: }: ButtonProps) {
 94:   return (
 95:     <button
 96:       type={type}
 97:       className={cn(buttonVariants({ variant, size }), className)}
 98:       {...props}
 99:     />
100:   );
101: }
102: ```
103: 
104: ### Reusing Variants on `<Link>`
105: 
106: ```tsx
107: import Link from "next/link";
108: 
109: import { buttonVariants } from "@/components/ui/button";
110: 
111: export function DocsLink() {
112:   return (
113:     <Link href="/docs" variant="outline" size="sm" className={buttonVariants({ variant: "outline", size: "sm" })}>
114:       Read Docs
115:     </Link>
116:   );
117: }
118: ```
119: 
120: ### Page Section with `MaxWidthWrapper`
121: 
122: Keep full-bleed backgrounds or borders on the outer `<section>` and place `MaxWidthWrapper` inside to constrain content width:
123: 
124: ```tsx
125: import { MaxWidthWrapper } from "@/components/max-width-wrapper";
126: 
127: export function HeroSection() {
128:   return (
129:     <section className="border-b bg-background py-16">
130:       <MaxWidthWrapper className="flex flex-col gap-6">
131:         <h1 className="text-3xl font-semibold">Build faster</h1>
132:       </MaxWidthWrapper>
133:     </section>
134:   );
135: }
136: ```
137: 
138: ## Common Pitfalls
139: 
140: - **Passing `className` only inside `cva` without `cn()`:** `cva` concatenates strings without Tailwind conflict resolution—`buttonVariants({ size: "lg", className: "px-2" })` keeps both `px-5` and `px-2`. Always pass through `cn(buttonVariants({ variant, size }), className)`.
141: - **Nesting `MaxWidthWrapper` inside `MaxWidthWrapper`:** Doubles horizontal padding (`px-4` + `px-4`) and misaligns grids. Apply it once per horizontal band.
142: - **Omitting `w-full` on `MaxWidthWrapper`:** Inside a `flex flex-col items-center` parent, a container without `w-full` shrinks to fit its content instead of spanning up to `max-w-screen-2xl`.
143: - **Typing `...rest` with a narrow prop object:** Always extend `React.ComponentProps<"div">` (or `"button"`) so forwarding `...props` does not fail strict TypeScript checks.
````

## File: skills/nextjs-project-structure/references/env-setup.md
````markdown
  1: # Environment Variables (`env.ts`)
  2: 
  3: Type-safe, runtime-validated environment configuration for Next.js App Router using `@t3-oss/env-nextjs` and `zod`.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** use `createEnv` from `@t3-oss/env-nextjs` with `zod`. Never write manual `process.env` parsers or custom `requireEnv()` helpers.
  8: - **ALWAYS** place `env.ts` in the project root, directly beside `next.config.ts`.
  9: - **NEVER** read `process.env.*` directly inside `src/` or `app/`. Import `{ env } from "@env"` instead.
 10: - **NEVER** import application code, database clients, or heavy modules inside `env.ts` (prevents circular startup errors).
 11: - **ALWAYS** keep `.env.example` synced with every variable declared in `env.ts` (keys only, no real secrets).
 12: 
 13: ## Setup Process
 14: 
 15: ### 1. Install Dependencies
 16: 
 17: ```bash
 18: pnpm add @t3-oss/env-nextjs zod
 19: ```
 20: 
 21: ### 2. Add the Path Alias
 22: 
 23: Map `@env` in `tsconfig.json` so app code never uses fragile relative paths like `../../../env`:
 24: 
 25: ```json
 26: {
 27:   "compilerOptions": {
 28:     "paths": {
 29:       "@/*": ["./src/*"],
 30:       "@env": ["./env.ts"]
 31:     }
 32:   }
 33: }
 34: ```
 35: 
 36: ### 3. Create Root `env.ts`
 37: 
 38: Define variables in the appropriate bucket (`server`, `client`, or `shared`) and map all `client` and `shared` keys inside `experimental__runtimeEnv`:
 39: 
 40: ```ts
 41: // env.ts
 42: import { createEnv } from "@t3-oss/env-nextjs";
 43: import { z } from "zod";
 44: 
 45: export const env = createEnv({
 46:   server: {
 47:     DATABASE_URL: z.string().min(1),
 48:     AUTH_SECRET: z.string().min(32),
 49:   },
 50: 
 51:   client: {
 52:     NEXT_PUBLIC_APP_URL: z.url(),
 53:   },
 54: 
 55:   shared: {
 56:     NODE_ENV: z
 57:       .enum(["development", "test", "production"])
 58:       .default("development"),
 59:   },
 60: 
 61:   // Map ONLY `client` and `shared` variables here.
 62:   // Next.js requires static `process.env.*` references to inline values in client bundles.
 63:   // Server variables are read automatically.
 64:   experimental__runtimeEnv: {
 65:     NODE_ENV: process.env.NODE_ENV,
 66:     NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
 67:   },
 68: 
 69:   // Treats empty strings (`KEY=""`) as `undefined` so `.default()` and `.min()` work reliably.
 70:   emptyStringAsUndefined: true,
 71: 
 72:   // Allows Docker/CI builds without runtime secrets by setting `SKIP_ENV_VALIDATION=true`.
 73:   skipValidation:
 74:     process.env.SKIP_ENV_VALIDATION === "true" ||
 75:     process.env.SKIP_ENV_VALIDATION === "1",
 76: });
 77: ```
 78: 
 79: ### 4. Validate at Startup in `next.config.ts`
 80: 
 81: Import `./env` with a **relative path** at the top of `next.config.ts` so missing or invalid variables fail fast during `next dev` and `next build`:
 82: 
 83: ```ts
 84: // next.config.ts
 85: import type { NextConfig } from "next";
 86: import "./env";
 87: 
 88: const nextConfig: NextConfig = {};
 89: 
 90: export default nextConfig;
 91: ```
 92: 
 93: ### 5. Document Variables in `.env.example`
 94: 
 95: Commit `.env.example` and keep `.env*` (except `.env.example`) ignored in `.gitignore`:
 96: 
 97: ```dotenv
 98: # Server
 99: DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
100: AUTH_SECRET="replace-with-at-least-32-character-secret"
101: 
102: # Client
103: NEXT_PUBLIC_APP_URL="http://localhost:3000"
104: ```
105: 
106: ## Choosing the Right Bucket
107: 
108: | Bucket   | Prefix Required                        | Accessible On                  | Add to `experimental__runtimeEnv`? | Examples                                         |
109: | :------- | :------------------------------------- | :----------------------------- | :--------------------------------- | :----------------------------------------------- |
110: | `server` | Must **not** start with `NEXT_PUBLIC_` | Server only (throws on client) | No                                 | `DATABASE_URL`, `AUTH_SECRET`, `RESEND_API_KEY`  |
111: | `client` | **Must** start with `NEXT_PUBLIC_`     | Server and Client              | Yes                                | `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_POSTHOG_KEY` |
112: | `shared` | None                                   | Server and Client              | Yes                                | `NODE_ENV`                                       |
113: 
114: ## Usage Examples
115: 
116: ### Server Code (Server Components, Route Handlers, Server Actions)
117: 
118: ```ts
119: import { env } from "@env";
120: 
121: export async function getDbConnection() {
122:   return connect(env.DATABASE_URL);
123: }
124: ```
125: 
126: ### Client Components (`"use client"`)
127: 
128: Only `client` and `shared` keys are safe here. Accessing a `server` key throws an error at runtime.
129: 
130: ```tsx
131: "use client";
132: 
133: import { env } from "@env";
134: 
135: export function ShareLink({ slug }: { slug: string }) {
136:   return <span>{`${env.NEXT_PUBLIC_APP_URL}/${slug}`}</span>;
137: }
138: ```
139: 
140: ### Adding a New Variable
141: 
142: 1. Add the Zod schema to `server`, `client`, or `shared` in `env.ts`.
143: 2. If added to `client` or `shared`, mirror it in `experimental__runtimeEnv`.
144: 3. Add a placeholder entry to `.env.example` and the real value to `.env.local`.
145: 
146: ## Common Pitfalls
147: 
148: - **Forgetting `experimental__runtimeEnv`:** Every `client` and `shared` key must be explicitly referenced as `process.env.KEY_NAME` so Next.js can statically inline it.
149: - **Using `@env` inside `next.config.ts`:** Always use `import "./env"` in `next.config.ts`; path aliases may not resolve before Next.js initializes.
150: - **Skipping validation with `Boolean(process.env.SKIP_ENV_VALIDATION)`:** In Node, `"false"` is truthy. Stick to explicit `"true"` / `"1"` checks.
151: - **Using Zod v3 syntax in Zod v4:** `z.url()` is standard in Zod v4; use `z.string().url()` only if pinned to Zod v3.
````

## File: skills/nextjs-project-structure/references/icons.md
````markdown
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
 42:   icon: IconType;
 43: };
 44: 
 45: export function Icon({
 46:   size = 18,
 47:   strokeWidth = 1.5,
 48:   absoluteStrokeWidth = true,
 49:   "aria-hidden": ariaHidden,
 50:   role,
 51:   ...props
 52: }: IconProps) {
 53:   const hasAccessibleName = Boolean(
 54:     props["aria-label"] || props["aria-labelledby"],
 55:   );
 56: 
 57:   return (
 58:     <HugeiconsIcon
 59:       size={size}
 60:       strokeWidth={strokeWidth}
 61:       absoluteStrokeWidth={absoluteStrokeWidth}
 62:       color="currentColor"
 63:       aria-hidden={ariaHidden ?? (hasAccessibleName ? undefined : true)}
 64:       role={role ?? (hasAccessibleName ? "img" : undefined)}
 65:       {...props}
 66:     />
 67:   );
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
 89:   React.SVGProps<SVGSVGElement>,
 90:   "children" | "fill" | "viewBox"
 91: > & {
 92:   icon: SimpleIcon;
 93:   size?: number | string;
 94:   /** Apply the official Simple Icons brand hex instead of `currentColor`. */
 95:   brandColor?: boolean;
 96: };
 97: 
 98: export function BrandIcon({
 99:   icon,
100:   size = 18,
101:   brandColor = false,
102:   color,
103:   "aria-label": ariaLabel,
104:   "aria-labelledby": ariaLabelledBy,
105:   "aria-hidden": ariaHidden,
106:   role,
107:   ...props
108: }: BrandIconProps) {
109:   const fillColor = color ?? (brandColor ? `#${icon.hex}` : "currentColor");
110:   const hasAccessibleName = Boolean(ariaLabel || ariaLabelledBy);
111: 
112:   if (!hasAccessibleName && ariaHidden !== false) {
113:     return (
114:       <svg
115:         width={size}
116:         height={size}
117:         viewBox="0 0 24 24"
118:         fill={fillColor}
119:         aria-hidden="true"
120:         {...props}
121:       >
122:         <path d={icon.path} />
123:       </svg>
124:     );
125:   }
126: 
127:   return (
128:     <svg
129:       width={size}
130:       height={size}
131:       viewBox="0 0 24 24"
132:       fill={fillColor}
133:       role={role ?? "img"}
134:       aria-label={ariaLabel}
135:       aria-labelledby={ariaLabelledBy}
136:       aria-hidden={ariaHidden}
137:       {...props}
138:     >
139:       <title>{ariaLabel ?? icon.title}</title>
140:       <path d={icon.path} />
141:     </svg>
142:   );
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
156:   return (
157:     <div className="flex items-center gap-2">
158:       {/* Decorative icon paired with visible text (automatically aria-hidden) */}
159:       <button type="button" className="inline-flex items-center gap-1.5">
160:         Continue
161:         <Icon icon={ArrowRight01Icon} size={16} />
162:       </button>
163: 
164:       {/* Icon-only button: label goes on the button */}
165:       <button type="button" aria-label="Search">
166:         <Icon icon={Search01Icon} />
167:       </button>
168:     </div>
169:   );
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
181:   return (
182:     <div className="flex items-center gap-3">
183:       {/* Inherits parent text color */}
184:       <a
185:         href="[https://github.com/example](https://github.com/example)"
186:         aria-label="GitHub"
187:       >
188:         <BrandIcon icon={siGithub} />
189:       </a>
190: 
191:       {/* Uses official brand hex color */}
192:       <a href="[https://x.com/example](https://x.com/example)" aria-label="X">
193:         <BrandIcon brandColor icon={siX} size={16} />
194:       </a>
195:     </div>
196:   );
197: }
198: ```
199: 
200: ### Typing Icon Props in Reusable Components
201: 
202: Exported `IconType` and `SimpleIcon` let navigation configs and reusable components stay strictly typed:
203: 
204: ```tsx
205: import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
206: import { siDiscord, siGithub } from "simple-icons";
207: 
208: import { BrandIcon, type SimpleIcon } from "@/components/ui/brand-icon";
209: import { Icon, type IconType } from "@/components/ui/icon";
210: 
211: interface NavItem {
212:   label: string;
213:   href: string;
214:   icon: IconType;
215: }
216: 
217: interface SocialItem {
218:   label: string;
219:   href: string;
220:   icon: SimpleIcon;
221: }
222: 
223: const navItems: NavItem[] = [
224:   { label: "Home", href: "/", icon: Home01Icon },
225:   { label: "Settings", href: "/settings", icon: Settings01Icon },
226: ];
227: 
228: const socialItems: SocialItem[] = [
229:   {
230:     label: "GitHub",
231:     href: "[https://github.com](https://github.com)",
232:     icon: siGithub,
233:   },
234:   {
235:     label: "Discord",
236:     href: "[https://discord.com](https://discord.com)",
237:     icon: siDiscord,
238:   },
239: ];
240: ```
241: 
242: ## Common Pitfalls
243: 
244: - **Rendering Hugeicons as JSX tags (`<Search01Icon />`):** `@hugeicons/core-free-icons` exports icon data objects, not React components. Always pass them via `<Icon icon={Search01Icon} />`.
245: - **Letting `shadcn` pull in `lucide-react`:** Newly added shadcn/ui primitives often import `ChevronDown`, `Check`, or `X` from `lucide-react`. Replace those imports with `@/components/ui/icon` and uninstall `lucide-react` if it was added to `package.json`.
246: - **Importing all of `simple-icons` (`import * as icons from "simple-icons"`):** Bundles thousands of SVG paths and inflates client JavaScript. Always import individual icons (`import { siGithub } from "simple-icons"`).
247: - **Biome `noSvgWithoutTitle` errors on custom SVGs:** `BrandIcon` avoids this by returning static `aria-hidden="true"` for decorative icons and rendering `<title>` only for accessible icons.
248: - **Using `brandColor` on dark surfaces with dark brands:** Brands like GitHub (`#181717`) or X (`#000000`) disappear on dark backgrounds when `brandColor` is enabled. Leave `brandColor={false}` (the default `currentColor`) unless contrast is verified.
````

## File: skills/nextjs-project-structure/references/lib-and-config.md
````markdown
  1: # Lib & App Config (`src/lib/`)
  2: 
  3: Shared infrastructure, client singletons, Tailwind class merging (`cn`), and static app-wide configuration for Next.js App Router projects.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** place shared clients and utilities directly in `src/lib/`, named after what they provide (`db.ts`, `auth.ts`, `fonts.ts`, `utils.ts`, `config.ts`).
  8: - **ALWAYS** keep `cn` in `src/lib/utils.ts` and import it via `@/lib/utils`.
  9: - **ALWAYS** store static, non-secret app metadata and constants in `src/lib/config.ts` using `as const` and import via `@/lib/config`.
 10: - **NEVER** create a barrel file (`src/lib/index.ts`). Re-exporting server modules (`db.ts`, `auth.ts`) alongside client-safe modules (`utils.ts`, `config.ts`) leaks server-only code into client bundles.
 11: - **NEVER** store secrets, API keys, or raw `process.env` reads in `src/lib/config.ts` -use `@env` for environment variables.
 12: - **NEVER** scaffold empty placeholder files (`db.ts`, `auth.ts`) for tools the project does not use yet. Add each file only when its dependency is installed.
 13: - **NEVER** dump feature-specific business logic into `src/lib/`. Keep `src/lib/` strictly for app-wide infrastructure and pure shared helpers.
 14: 
 15: ## File Map
 16: 
 17: | File                     | Runtime Boundary | Responsibility                                                   |
 18: | :----------------------- | :--------------- | :--------------------------------------------------------------- |
 19: | `src/lib/utils.ts`       | Server & Client  | `cn` Tailwind class merger and small, pure, app-wide helpers   |
 20: | `src/lib/config.ts`      | Server & Client  | Static app metadata, branding, default SEO fields, and constants |
 21: | `src/lib/fonts.ts`       | Layout / Server  | `next/font` declarations and CSS variable bindings               |
 22: | `src/lib/db.ts`          | Server only      | Database client singleton (e.g., Prisma, Drizzle)                |
 23: | `src/lib/auth.ts`        | Server only      | Auth server instance and session configuration                   |
 24: | `src/lib/auth-client.ts` | Client only      | Browser-side auth client (keep separate from server `auth.ts`)   |
 25: 
 26: ## Setup Process
 27: 
 28: ### 1. Install Utility Dependencies
 29: 
 30: ```bash
 31: pnpm add cn
 32: ```
 33: 
 34: ### 2. Create `src/lib/utils.ts`
 35: 
 36: ```ts
 37: // src/lib/utils.ts
 38: export { cn } from "cn";
 39: ```
 40: 
 41: ### 3. Create `src/lib/config.ts`
 42: 
 43: Keep `config` static, immutable (`as const`), and safe to import in both Server and Client Components:
 44: 
 45: ```ts
 46: // src/lib/config.ts
 47: export const config = {
 48:   name: "my-project",
 49:   description: "Project description",
 50: } as const;
 51: 
 52: export type AppConfig = typeof config;
 53: ```
 54: 
 55: ### 4. Add Feature Clients Only When Needed
 56: 
 57: Follow a flat, capability-named convention. Mark server-only clients clearly so they are never imported into `"use client"` files.
 58: 
 59: **Fonts (`src/lib/fonts.ts`):**
 60: 
 61: ```ts
 62: // src/lib/fonts.ts
 63: import { Geist, Geist_Mono } from "next/font/google";
 64: 
 65: const fontSans = Geist({
 66:   subsets: ["latin"],
 67:   variable: "--font-sans",
 68: });
 69: 
 70: const fontMono = Geist_Mono({
 71:   subsets: ["latin"],
 72:   variable: "--font-mono",
 73: });
 74: 
 75: export {
 76:   fontSans,
 77:   fontMono
 78: }
 79: ```
 80: 
 81: **Server Client Example (`src/lib/db.ts`):**
 82: 
 83: ```ts
 84: // src/lib/db.ts
 85: import { env } from "@env";
 86: // Initialize and export a single shared client instance here.
 87: // Never import this file inside `"use client"` components.
 88: ```
 89: 
 90: ## Usage Examples
 91: 
 92: ### Metadata in `src/app/layout.tsx`
 93: 
 94: Use `config` as the single source of truth for app titles and descriptions:
 95: 
 96: ```tsx
 97: // src/app/layout.tsx
 98: import type { Metadata } from "next";
 99: import { config } from "@/lib/config";
100: import { fontMono, fontSans } from "@/lib/fonts";
101: 
102: export const metadata: Metadata = {
103:   title: {
104:     default: config.name,
105:     template: `%s | ${config.name}`,
106:   },
107:   description: config.description,
108: };
109: ```
110: 
111: ### Merging Classes in UI Components
112: 
113: ```tsx
114: import { cn } from "@/lib/utils";
115: 
116: export function Card({ className, ...props }: React.ComponentProps<"div">) {
117:   return (
118:     <div className={cn("border bg-background p-4", className)} {...props} />
119:   );
120: }
121: ```
122: 
123: ### Consuming App Config in UI
124: 
125: ```tsx
126: import { config } from "@/lib/config";
127: 
128: export function Footer() {
129:   return <footer>{config.name}</footer>;
130: }
131: ```
132: 
133: ## Common Pitfalls
134: 
135: - **Adding `src/lib/index.ts`:** Even if a Client Component only imports `cn`, a barrel file that also re-exports `db.ts` or `auth.ts` causes Next.js bundling errors. Always import directly from `@/lib/<file>`.
136: - **Mixing server and client auth in `src/lib/auth.ts`:** Keep server auth in `src/lib/auth.ts` and browser hooks/clients in `src/lib/auth-client.ts`.
137: - **Putting dynamic secrets in `config.ts`:** Because `config.ts` is imported by UI components, anything inside it can end up in the client bundle. Keep secrets strictly in `env.ts` under `server`.
138: - **Renaming or duplicating `cn`:** Tools like shadcn/ui expect `cn` at `@/lib/utils`. Never scatter separate `classnames` or `helpers.ts` wrappers across components.
````

## File: skills/nextjs-project-structure/references/tooling-and-scripts.md
````markdown
  1: # Project Tooling, Scripts, Repomix & Editor Setup
  2: 
  3: Standardizes Biome formatting/linting, repository maintenance scripts, Repomix AI-context generation, VS Code workspace settings, and starter cleanup for Next.js App Router projects.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** merge into existing `biome.json`, `package.json`, `repomix.config.json`, `.vscode/settings.json`, or `.vscode/extensions.json` files—never overwrite project-specific entries. Ask before changing any conflicting value.
  8: - **ALWAYS** run `pnpm exec biome migrate --write` after creating or updating `biome.json` so the schema matches the installed Biome version.
  9: - **ALWAYS** place maintenance scripts one level below the project root (`scripts/check-all.mts` and `scripts/clean-modules.mts`) because they resolve `ROOT_DIR` via `path.resolve(import.meta.dirname, "..")`.
 10: - **ALWAYS** replace `<project-name>` in `repomix.config.json` with the actual project name from `package.json`, and ensure `.context/` is listed in `.gitignore`.
 11: - **NEVER** use `ignore.patterns` in `repomix.config.json`—Repomix requires `ignore.customPatterns`.
 12: - **NEVER** name a route or feature folder `.turbo`, `dist`, `.next`, `out`, or `coverage`—`clean-modules.mts` matches those directory names at any depth.
 13: - **NEVER** run `pnpm script:clean:modules` unless the user explicitly asks, and **ALWAYS** run `--dry-run` first to preview matched paths.
 14: - **ALWAYS** run `pnpm script:check:all` before finishing a task to verify formatting, linting, and TypeScript types.
 15: 
 16: ## Setup Process
 17: 
 18: ### 1. Install Biome
 19: 
 20: Requires Node `>= 20.11` (for `import.meta.dirname`). Install Biome if it is not already in `devDependencies`:
 21: 
 22: ```bash
 23: pnpm add -D @biomejs/biome
 24: ```
 25: 
 26: ### 2. Configure `biome.json`
 27: 
 28: Create `biome.json` in the project root (or merge into an existing `biome.json` / `biome.jsonc`):
 29: 
 30: ```json
 31: {
 32:   "$schema": "[https://biomejs.dev/schemas/latest/schema.json](https://biomejs.dev/schemas/latest/schema.json)",
 33:   "vcs": {
 34:     "enabled": true,
 35:     "clientKind": "git",
 36:     "useIgnoreFile": true
 37:   },
 38:   "files": {
 39:     "ignoreUnknown": true,
 40:     "includes": [
 41:       "**",
 42:       "!node_modules",
 43:       "!.next",
 44:       "!dist",
 45:       "!build",
 46:       "!.claude",
 47:       "!.agents",
 48:       "!.grok",
 49:       "!.context",
 50:       "!src/generated",
 51:       "!src/bones"
 52:     ]
 53:   },
 54:   "formatter": {
 55:     "enabled": true,
 56:     "indentStyle": "space",
 57:     "indentWidth": 2
 58:   },
 59:   "css": {
 60:     "parser": {
 61:       "tailwindDirectives": true
 62:     }
 63:   },
 64:   "linter": {
 65:     "enabled": true,
 66:     "rules": {
 67:       "preset": "recommended"
 68:     },
 69:     "domains": {
 70:       "next": "recommended",
 71:       "react": "recommended"
 72:     }
 73:   },
 74:   "assist": {
 75:     "enabled": true,
 76:     "actions": {
 77:       "source": {
 78:         "organizeImports": {
 79:           "level": "on",
 80:           "options": {
 81:             "groups": [
 82:               ":NODE:",
 83:               ":BLANK_LINE:",
 84:               ":PACKAGE:",
 85:               ":BLANK_LINE:",
 86:               ":ALIAS:",
 87:               ":BLANK_LINE:",
 88:               ":PATH:"
 89:             ]
 90:           }
 91:         }
 92:       }
 93:     }
 94:   }
 95: }
 96: ```
 97: 
 98: Sync the schema version with the installed Biome binary:
 99: 
100: ```bash
101: pnpm exec biome migrate --write
102: ```
103: 
104: ### 3. Install Script & Repomix Dependencies and Add `package.json` Scripts
105: 
106: ```bash
107: pnpm add -D tsx axis-logger cross-spawn repomix
108: ```
109: 
110: Merge these entries into `scripts` in `package.json` without removing existing scripts:
111: 
112: ```json
113: {
114:   "scripts": {
115:     "check": "biome check .",
116:     "check:fix": "biome check --write .",
117:     "typecheck": "tsc --noEmit",
118:     "g:docs": "repomix",
119:     "script:check:all": "tsx scripts/check-all.mts",
120:     "script:clean:modules": "tsx scripts/clean-modules.mts"
121:   }
122: }
123: ```
124: 
125: ### 4. Create `scripts/check-all.mts`
126: 
127: Runs Biome auto-fix and TypeScript typechecking in sequence, with an optional `--docs` flag to regenerate the Repomix bundle via `pnpm g:docs`:
128: 
129: ```ts
130: // scripts/check-all.mts
131: import path from "node:path";
132: import process from "node:process";
133: 
134: import { createLogger } from "axis-logger";
135: import { formatDuration, getErrorMessage } from "axis-logger/utils";
136: import { spawn } from "cross-spawn";
137: 
138: interface MaintenanceTask {
139:   label: string;
140:   command: string;
141:   args: string[];
142: }
143: 
144: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
145: const log = createLogger({ name: "check-all" });
146: 
147: function runCommand(command: string, args: string[]): Promise<void> {
148:   return new Promise((resolve, reject) => {
149:     const child = spawn(command, args, {
150:       cwd: ROOT_DIR,
151:       stdio: "inherit",
152:     });
153: 
154:     child.on("error", (error) => {
155:       reject(error);
156:     });
157: 
158:     child.on("close", (code, signal) => {
159:       if (code === 0) {
160:         resolve();
161:         return;
162:       }
163: 
164:       const reason = signal
165:         ? `terminated by signal ${signal}`
166:         : `exited with code ${code ?? "unknown"}`;
167:       reject(new Error(`Command "${command} ${args.join(" ")}" ${reason}`));
168:     });
169:   });
170: }
171: 
172: async function main(): Promise<void> {
173:   const totalStart = performance.now();
174:   const includeDocs = process.argv.includes("--docs");
175: 
176:   const tasks: MaintenanceTask[] = [
177:     {
178:       label: "Biome format & lint",
179:       command: "pnpm",
180:       args: ["check:fix"],
181:     },
182:     {
183:       label: "TypeScript typecheck",
184:       command: "pnpm",
185:       args: ["typecheck"],
186:     },
187:   ];
188: 
189:   if (includeDocs) {
190:     tasks.push({
191:       label: "Repomix context sync",
192:       command: "pnpm",
193:       args: ["g:docs"],
194:     });
195:   }
196: 
197:   log.info({ steps: tasks.length }, "Running repository checks...");
198: 
199:   for (const task of tasks) {
200:     const stepStart = performance.now();
201:     log.info(`Starting: ${task.label}`);
202: 
203:     await runCommand(task.command, task.args);
204: 
205:     log.info(
206:       { duration: formatDuration(performance.now() - stepStart) },
207:       `Passed: ${task.label}`,
208:     );
209:   }
210: 
211:   log.info(
212:     { duration: formatDuration(performance.now() - totalStart) },
213:     "All repository checks passed",
214:   );
215: }
216: 
217: main().catch((error: unknown) => {
218:   log.error({ err: error }, `Check failed: ${getErrorMessage(error)}`);
219:   process.exitCode = 1;
220: });
221: ```
222: 
223: ### 5. Create `scripts/clean-modules.mts`
224: 
225: Recursively removes build caches (`.turbo`, `dist`, `.next`, `out`, `coverage`), `*.tsbuildinfo` files, and optionally `node_modules` (deleting nested folders first and root `node_modules` last, while preserving `.git` and `.context`):
226: 
227: ```ts
228: // scripts/clean-modules.mts
229: import { readdir, rm } from "node:fs/promises";
230: import path from "node:path";
231: import process from "node:process";
232: 
233: import { createLogger } from "axis-logger";
234: import {
235:   formatDuration,
236:   getErrorMessage,
237:   hasErrorCode,
238: } from "axis-logger/utils";
239: 
240: const ROOT_DIR = path.resolve(import.meta.dirname, "..");
241: const MODULE_DIR = "node_modules";
242: const SKIP_DIRS = new Set([".git", ".context"]);
243: const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"]);
244: 
245: const log = createLogger({ name: "clean" });
246: 
247: function toRelativePosix(targetPath: string): string {
248:   return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/");
249: }
250: 
251: async function collectTargets(
252:   dir: string,
253:   includeModules: boolean,
254:   targets: string[],
255: ): Promise<void> {
256:   const entries = await readdir(dir, { withFileTypes: true });
257: 
258:   for (const entry of entries) {
259:     const fullPath = path.join(dir, entry.name);
260: 
261:     if (entry.isDirectory()) {
262:       if (SKIP_DIRS.has(entry.name)) {
263:         continue;
264:       }
265: 
266:       if (
267:         ARTIFACT_DIRS.has(entry.name) ||
268:         (includeModules && entry.name === MODULE_DIR)
269:       ) {
270:         targets.push(fullPath);
271:         continue;
272:       }
273: 
274:       if (entry.name === MODULE_DIR) {
275:         continue;
276:       }
277: 
278:       await collectTargets(fullPath, includeModules, targets);
279:       continue;
280:     }
281: 
282:     if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
283:       targets.push(fullPath);
284:     }
285:   }
286: }
287: 
288: async function main(): Promise<void> {
289:   const start = performance.now();
290:   const dryRun = process.argv.includes("--dry-run");
291:   const keepModules = process.argv.includes("--keep-modules");
292:   const includeModules = !keepModules;
293: 
294:   const targets: string[] = [];
295:   await collectTargets(ROOT_DIR, includeModules, targets);
296: 
297:   if (targets.length === 0) {
298:     log.info("Workspace is already clean");
299:     return;
300:   }
301: 
302:   // Delete deeper workspace folders first and root node_modules last.
303:   const rootNodeModules = path.join(ROOT_DIR, MODULE_DIR);
304:   targets.sort((a, b) => {
305:     if (a === rootNodeModules) {
306:       return 1;
307:     }
308:     if (b === rootNodeModules) {
309:       return -1;
310:     }
311:     return b.length - a.length;
312:   });
313: 
314:   if (dryRun) {
315:     log.info({ count: targets.length }, "Dry run — paths matched for removal:");
316:     for (const target of targets) {
317:       log.info(`  - ${toRelativePosix(target)}`);
318:     }
319:     return;
320:   }
321: 
322:   log.info({ count: targets.length }, "Cleaning workspace artifacts...");
323: 
324:   let removed = 0;
325:   let failed = 0;
326: 
327:   for (const target of targets) {
328:     const relative = toRelativePosix(target);
329: 
330:     try {
331:       await rm(target, {
332:         recursive: true,
333:         force: true,
334:         maxRetries: 5,
335:         retryDelay: 200,
336:       });
337:       removed += 1;
338:       log.info(`Removed ${relative}`);
339:     } catch (error: unknown) {
340:       failed += 1;
341:       const locked =
342:         hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM");
343:       const hint = locked
344:         ? " (file locked — close active terminals/IDEs and retry)"
345:         : "";
346:       log.warn(
347:         { target: relative },
348:         `Skipped ${relative}: ${getErrorMessage(error)}${hint}`,
349:       );
350:     }
351:   }
352: 
353:   log.info(
354:     {
355:       removed,
356:       failed,
357:       duration: formatDuration(performance.now() - start),
358:     },
359:     failed === 0
360:       ? "Workspace clean complete"
361:       : "Workspace clean finished with warnings",
362:   );
363: 
364:   if (failed > 0) {
365:     process.exitCode = 1;
366:   }
367: }
368: 
369: main().catch((error: unknown) => {
370:   log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`);
371:   process.exitCode = 1;
372: });
373: ```
374: 
375: ### 6. Configure Repomix (`repomix.config.json`)
376: 
377: Create `repomix.config.json` in the project root (or merge into an existing one). Replace `<project-name>` with the project's kebab-case name from `package.json`:
378: 
379: ```json
380: {
381:   "$schema": "[https://repomix.com/schemas/latest/schema.json](https://repomix.com/schemas/latest/schema.json)",
382:   "output": {
383:     "filePath": ".context/<project-name>.md",
384:     "style": "markdown",
385:     "filePathStyle": "target-relative",
386:     "fileSummary": true,
387:     "directoryStructure": true,
388:     "files": true,
389:     "removeComments": false,
390:     "showLineNumbers": true
391:   },
392:   "ignore": {
393:     "useGitignore": true,
394:     "useDefaultPatterns": true,
395:     "customPatterns": [
396:       ".agents/**",
397:       ".claude/**",
398:       ".context/**",
399:       "dump/**",
400:       "docs/**",
401:       "todo.md",
402:       "skills-lock.json"
403:     ]
404:   },
405:   "security": {
406:     "enableSecurityCheck": true
407:   },
408:   "tokenCount": {
409:     "encoding": "o200k_base"
410:   }
411: }
412: ```
413: 
414: Add `.context/` to `.gitignore` so generated codebase snapshots are never committed:
415: 
416: ```gitignore
417: # AI context bundles
418: .context/
419: ```
420: 
421: ### 7. Configure VS Code (`.vscode/`)
422: 
423: Create or merge into `.vscode/extensions.json` and `.vscode/settings.json`:
424: 
425: **`.vscode/extensions.json`:**
426: 
427: ```json
428: {
429:   "recommendations": ["biomejs.biome", "bradlc.vscode-tailwindcss"]
430: }
431: ```
432: 
433: **`.vscode/settings.json`:**
434: 
435: ```json
436: {
437:   "editor.defaultFormatter": "biomejs.biome",
438:   "editor.formatOnSave": true,
439:   "editor.codeActionsOnSave": {
440:     "source.fixAll.biome": "explicit",
441:     "source.organizeImports.biome": "explicit"
442:   }
443: }
444: ```
445: 
446: ### 8. Starter Cleanup & Final Verification
447: 
448: 1. Delete unused default starter SVGs from `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
449: 2. If `README.md` still contains default `create-next-app` boilerplate, replace it with only the project name and a short description.
450: 3. Run a full verification pass (add `-- --docs` to verify Repomix generation at the same time):
451: 
452: ```bash
453: pnpm script:check:all
454: ```
455: 
456: ## Script Commands
457: 
458: | Command                                       | Behavior                                                                      |
459: | :-------------------------------------------- | :---------------------------------------------------------------------------- |
460: | `pnpm check`                                  | Runs Biome lint and format check without modifying files                      |
461: | `pnpm check:fix`                              | Applies Biome formatting, lint fixes, and import sorting                      |
462: | `pnpm typecheck`                              | Runs TypeScript type checking (`tsc --noEmit`)                                |
463: | `pnpm g:docs`                                 | Packs the repository into `.context/<project-name>.md` via Repomix            |
464: | `pnpm exec repomix --token-count-tree`        | Inspects included files and token counts to verify ignore patterns            |
465: | `pnpm script:check:all`                       | Runs `check:fix`, then `typecheck`                                            |
466: | `pnpm script:check:all -- --docs`             | Runs `check:fix`, `typecheck`, and `pnpm g:docs`                              |
467: | `pnpm script:clean:modules -- --dry-run`      | Previews build caches, `.tsbuildinfo`, and `node_modules` matched for removal |
468: | `pnpm script:clean:modules -- --keep-modules` | Removes build artifacts and `.tsbuildinfo`, preserves `node_modules`          |
469: | `pnpm script:clean:modules`                   | Removes build artifacts, `.tsbuildinfo`, and `node_modules`                   |
470: 
471: ## Common Pitfalls
472: 
473: - **Leaving `<project-name>` untouched in `repomix.config.json`:** Always resolve `output.filePath` from `package.json`'s `name` field (e.g., `.context/my-app.md`).
474: - **Using `ignore.patterns` in `repomix.config.json`:** Repomix ignores `patterns`—always use `ignore.customPatterns` and verify with `pnpm exec repomix --token-count-tree`.
475: - **Moving scripts into subfolders (`scripts/utils/...`):** Breaks `ROOT_DIR` resolution (`path.resolve(import.meta.dirname, "..")`), causing `clean-modules.mts` and `check-all.mts` to run against `scripts/` instead of the project root.
476: - **Locked files on Windows (`EBUSY` / `EPERM`):** Active dev servers (`next dev`) or IDE TypeScript language servers lock files inside `.next` and `node_modules`. Stop dev servers before running `script:clean:modules`.
477: - **Forgetting `biome migrate --write`:** Leaving `$schema` on `latest` can trigger schema-mismatch warnings when the installed Biome CLI differs from the latest published schema.
````

## File: skills/nextjs-project-structure/references/zustand.md
````markdown
  1: # Client State Management (`zustand`)
  2: 
  3: Predictable, strictly typed client state management for Next.js App Router using Zustand v5.
  4: 
  5: ## Rules
  6: 
  7: - **ALWAYS** use Zustand for shared client-side UI, workspace, or interactive session state—never reach for Redux or deep React Context trees for frequently updating state.
  8: - **NEVER** duplicate server-fetched data or URL-driven filters (search, pagination, tabs) in Zustand when Server Components or URL `searchParams` are the source of truth.
  9: - **ALWAYS** place store files in `src/stores/<domain>-store.ts` and consume them only inside `"use client"` components.
 10: - **ALWAYS** explicitly type stores with an interface (`create<MyStore>()((set, get) => ...)`)—untyped `[]` or `null` initial values infer `never[]` or `null` under strict TypeScript.
 11: - **ALWAYS** use `get()` (inside actions) or `useStore.getState()` (inside callbacks/effects) after any `await` to avoid stale closures.
 12: - **ALWAYS** select atomic slices or wrap multi-field object selectors in `useShallow` from `zustand/react/shallow` (Zustand v5).
 13: - **NEVER** store derived values (e.g., `totalItems`) in state when they can be computed in a selector or `useMemo`.
 14: - **NEVER** render `persist`-backed state directly in initial SSR markup without guarding hydration—doing so causes Next.js hydration mismatches.
 15: 
 16: ## Setup Process
 17: 
 18: ### 1. Install Zustand
 19: 
 20: ```bash
 21: pnpm add zustand
 22: ```
 23: 
 24: ### 2. Create a Store in `src/stores/`
 25: 
 26: Separate state fields from actions so resetting state in tests or logout flows is one line:
 27: 
 28: ```ts
 29: // src/stores/counter-store.ts
 30: import { create } from "zustand";
 31: 
 32: interface CounterState {
 33:   count: number;
 34: }
 35: 
 36: interface CounterActions {
 37:   increment: () => void;
 38:   reset: () => void;
 39: }
 40: 
 41: type CounterStore = CounterState & CounterActions;
 42: 
 43: const initialState: CounterState = {
 44:   count: 0,
 45: };
 46: 
 47: export const useCounterStore = create<CounterStore>()((set) => ({
 48:   ...initialState,
 49:   increment: () => set((state) => ({ count: state.count + 1 })),
 50:   reset: () => set(initialState),
 51: }));
 52: ```
 53: 
 54: ## Core Patterns
 55: 
 56: ### 1. `set()` Is Synchronous, React Renders Are Batched
 57: 
 58: `set()` mutates store state immediately-`get()` and `getState()` reflect the new value on the very next line—while React components re-render asynchronously on the next batched commit.
 59: 
 60: ```ts
 61: increment: () => {
 62:   set((state) => ({ count: state.count + 1 }));
 63:   // Immediate store read reflects the new value:
 64:   const latest = get().count;
 65:   // React components see `latest` on the next render cycle.
 66:   return latest;
 67: },
 68: ```
 69: 
 70: ### 2. `get()` / `getState()` Escapes Stale Closures
 71: 
 72: Callbacks and async functions capture render-time state. Always read live state via `get()` or `useStore.getState()` after any `await` or timer.
 73: 
 74: ```ts
 75: // Inside a store action
 76: saveEntry: async (id: string, value: number) => {
 77:   await persistToApi(id, value);
 78:   // Read fresh state after await—never trust pre-await variables
 79:   const currentEntries = get().entries;
 80:   set({ entries: { ...currentEntries, [id]: value } });
 81: },
 82: ```
 83: 
 84: ```tsx
 85: // Inside a Client Component
 86: "use client";
 87: 
 88: import { useWorkspaceStore } from "@/stores/workspace-store";
 89: 
 90: export function SaveButton() {
 91:   const handleSave = async () => {
 92:     await delay(500);
 93:     // Avoids stale render-captured state
 94:     const latestDraft = useWorkspaceStore.getState().draft;
 95:     await submitDraft(latestDraft);
 96:   };
 97: 
 98:   return (
 99:     <button type="button" onClick={handleSave}>
100:       Save
101:     </button>
102:   );
103: }
104: ```
105: 
106: ### 3. Async Actions with Strict Error Handling & Race Guards
107: 
108: Always declare async store actions with `async/await` so callers can await them, narrow `unknown` errors safely, and guard against stale responses when rapid requests overlap:
109: 
110: ```ts
111: // src/stores/item-store.ts
112: import { create } from "zustand";
113: 
114: interface Item {
115:   id: string;
116:   title: string;
117: }
118: 
119: interface ItemState {
120:   item: Item | null;
121:   loading: boolean;
122:   error: string | null;
123:   activeRequestId: number;
124: }
125: 
126: interface ItemActions {
127:   fetchItem: (id: string) => Promise<void>;
128:   reset: () => void;
129: }
130: 
131: type ItemStore = ItemState & ItemActions;
132: 
133: const initialState: ItemState = {
134:   item: null,
135:   loading: false,
136:   error: null,
137:   activeRequestId: 0,
138: };
139: 
140: export const useItemStore = create<ItemStore>()((set, get) => ({
141:   ...initialState,
142: 
143:   fetchItem: async (id) => {
144:     const requestId = get().activeRequestId + 1;
145:     set({ loading: true, error: null, activeRequestId: requestId });
146: 
147:     try {
148:       const response = await fetch(`/api/items/${id}`);
149:       if (!response.ok) {
150:         throw new Error(`Request failed with status ${response.status}`);
151:       }
152:       const item = (await response.json()) as Item;
153: 
154:       // Ignore out-of-order responses from superseded requests
155:       if (get().activeRequestId === requestId) {
156:         set({ item, loading: false });
157:       }
158:     } catch (error: unknown) {
159:       if (get().activeRequestId === requestId) {
160:         const message =
161:           error instanceof Error ? error.message : "Failed to load item";
162:         set({ error: message, loading: false });
163:       }
164:     }
165:   },
166: 
167:   reset: () => set(initialState),
168: }));
169: ```
170: 
171: ### 4. Selector Stability (Zustand v5)
172: 
173: Returning a new object literal from a selector causes infinite re-renders in Zustand v5 (`useSyncExternalStore` requires referential stability). Use atomic selectors or `useShallow`:
174: 
175: ```tsx
176: "use client";
177: 
178: import { useShallow } from "zustand/react/shallow";
179: 
180: import { useUserStore } from "@/stores/user-store";
181: 
182: // Preferred: atomic selectors
183: const name = useUserStore((state) => state.name);
184: const count = useUserStore((state) => state.count);
185: 
186: // Multiple fields: wrap in `useShallow`
187: const { name, count } = useUserStore(
188:   useShallow((state) => ({
189:     name: state.name,
190:     count: state.count,
191:   })),
192: );
193: ```
194: 
195: ### 5. Derived State
196: 
197: Compute derived values in selectors (for primitives) or `useMemo` (for arrays/objects or heavy work)—never store duplicate derived fields that can drift out of sync:
198: 
199: ```tsx
200: // Primitive derived value directly in selector
201: const totalItems = useCartStore((state) => state.items.length);
202: 
203: // Object/array derivation memoized outside the selector
204: const items = useCartStore((state) => state.items);
205: const activeItems = useMemo(() => items.filter((item) => item.active), [items]);
206: ```
207: 
208: ### 6. Subscriptions Outside React (`subscribeWithSelector`)
209: 
210: Use `subscribeWithSelector` when reacting to specific slice changes outside components (analytics, debounced sync, audio, non-React canvas engines):
211: 
212: ```ts
213: import { create } from "zustand";
214: import { subscribeWithSelector } from "zustand/middleware";
215: 
216: interface SyncStore {
217:   dirty: boolean;
218:   markDirty: () => void;
219: }
220: 
221: export const useSyncStore = create<SyncStore>()(
222:   subscribeWithSelector((set) => ({
223:     dirty: false,
224:     markDirty: () => set({ dirty: true }),
225:   })),
226: );
227: 
228: // Always clean up returned unsubscribe handle in effects or teardown hooks
229: const unsubscribe = useSyncStore.subscribe(
230:   (state) => state.dirty,
231:   (dirty, prevDirty) => {
232:     if (dirty && !prevDirty) {
233:       scheduleBackgroundFlush();
234:     }
235:   },
236: );
237: ```
238: 
239: ### 7. Middleware (`persist` & `devtools`)
240: 
241: Use the curried `create<Store>()(...)` form whenever wrapping with middleware. Keep `partialize` explicit so transient flags (`loading`, `error`) are never written to `localStorage`:
242: 
243: ```ts
244: import { create } from "zustand";
245: import { devtools, persist } from "zustand/middleware";
246: 
247: interface PreferencesStore {
248:   sidebarCollapsed: boolean;
249:   setSidebarCollapsed: (collapsed: boolean) => void;
250: }
251: 
252: export const usePreferencesStore = create<PreferencesStore>()(
253:   devtools(
254:     persist(
255:       (set) => ({
256:         sidebarCollapsed: false,
257:         setSidebarCollapsed: (collapsed) =>
258:           set({ sidebarCollapsed: collapsed }, false, "preferences/setSidebar"),
259:       }),
260:       {
261:         name: "app-preferences",
262:         partialize: (state) => ({ sidebarCollapsed: state.sidebarCollapsed }),
263:       },
264:     ),
265:     {
266:       name: "PreferencesStore",
267:       enabled: process.env.NODE_ENV === "development",
268:     },
269:   ),
270: );
271: ```
272: 
273: ### 8. Testing Stores
274: 
275: Reset store state in `beforeEach` via `initialState` so tests never leak state across cases:
276: 
277: ```ts
278: import { beforeEach, describe, expect, it } from "vitest";
279: 
280: import { useCounterStore } from "@/stores/counter-store";
281: 
282: describe("useCounterStore", () => {
283:   beforeEach(() => {
284:     useCounterStore.getState().reset();
285:   });
286: 
287:   it("increments count synchronously", () => {
288:     useCounterStore.getState().increment();
289:     expect(useCounterStore.getState().count).toBe(1);
290:   });
291: });
292: ```
293: 
294: ## Common Pitfalls
295: 
296: | Pitfall                                                                        | Fix                                                                                                                              |
297: | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
298: | Object selector without `useShallow` (`useStore((s) => ({ a: s.a, b: s.b }))`) | Triggers infinite re-render loops in Zustand v5—use atomic selectors or `useShallow` from `zustand/react/shallow`                |
299: | Stale state read after `await`                                                 | Read via `get()` inside store actions or `useStore.getState()` inside async handlers                                             |
300: | Reading/mutating a module-level store inside Server Components                 | Restrict Zustand stores to `"use client"` components; pass server data as props                                                  |
301: | Hydration mismatch with `persist` middleware                                   | `localStorage` differs from SSR defaults—guard persisted UI with a hydrated flag (`onRehydrateStorage`) or `skipHydration: true` |
302: | Untyped `create((set) => ({ items: [] }))`                                     | Always pass an explicit interface with `create<MyStore>()(...)` for strict TypeScript                                            |
303: | Out-of-order async responses overwriting newer state                           | Track a monotonically increasing `activeRequestId` (or `AbortController`) before `await` and verify before calling `set()`       |
304: | Missing `devtools` production guard                                            | Pass `enabled: process.env.NODE_ENV === "development"` (or omit `devtools` in production)                                        |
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
 9: 		"ignoreUnknown": false
10: 	},
11: 	"formatter": {
12: 		"enabled": true,
13: 		"indentStyle": "tab"
14: 	},
15: 	"linter": {
16: 		"enabled": true,
17: 		"rules": {
18: 			"preset": "recommended"
19: 		}
20: 	},
21: 	"javascript": {
22: 		"formatter": {
23: 			"quoteStyle": "double"
24: 		}
25: 	},
26: 	"assist": {
27: 		"enabled": true,
28: 		"actions": {
29: 			"source": {
30: 				"organizeImports": "on"
31: 			}
32: 		}
33: 	}
34: }
````

## File: package.json
````json
 1: {
 2:   "name": "skills",
 3:   "version": "1.0.0",
 4:   "description": "",
 5:   "main": "index.js",
 6:   "scripts": {
 7:     "test": "echo \"Error: no test specified\" && exit 1",
 8:     "g:docs": "repomix"
 9:   },
10:   "keywords": [],
11:   "author": "",
12:   "license": "ISC",
13:   "devEngines": {
14:     "packageManager": {
15:       "name": "pnpm",
16:       "version": "12.26.0",
17:       "onFail": "download"
18:     }
19:   },
20:   "packageManager": "pnpm@12.26.0",
21:   "type": "module",
22:   "devDependencies": {
23:     "@biomejs/biome": "2.6.10"
24:   },
25:   "dependencies": {
26:     "repomix": "^1.19.0"
27:   }
28: }
````

## File: README.md
````markdown
 1: # skills
 2: 
 3: Reusable agent skills by [sahilkumardev](https://github.com/sahilkumardev).
 4: 
 5: ## Install
 6: 
 7: ```bash
 8: npx skills add sahilkumardev/skills
 9: ```
10: 
11: Or install a specific skill:
12: 
13: ```bash
14: npx skills add sahilkumardev/skills --skill nextjs-project-structure
15: ```
16: 
17: ## Available Skills
18: 
19: | Skill | Description |
20: | --- | --- |
21: | [`nextjs-project-structure`](./skills/nextjs-project-structure/SKILL.md) | Next.js App Router folder layout, feature modules, shared-code promotion, `@t3-oss/env-nextjs`, Tailwind v4 tokens, Base UI, Hugeicons, CVA, Zustand, Boneyard skeletons, and Biome tooling. |
22: 
23: ## Structure
24: 
25: Each skill follows progressive disclosure:
26: - `SKILL.md` — triggers, core rules, and conditional routing
27: - `references/` — detailed guides loaded only when relevant
````

## File: .gitignore
````
1: node_modules
2: .DS_Store
3: Thumbs.db
4: *.log
5: 
6: dump
````

## File: skills/nextjs-project-structure/SKILL.md
````markdown
  1: ---
  2: name: nextjs-project-structure
  3: description: >-
  4:   Enforces a Next.js App Router project architecture and standard stack: page
  5:   routes in `src/app/(pages)/`, feature modules in `src/features/<feature>/`,
  6:   shared code promotion rules, `src/lib/` utilities and `config.ts`, root
  7:   `env.ts` validated with `@t3-oss/env-nextjs`, and kebab-case naming. Also
  8:   routes to reference guides for Tailwind v4 tokens, Base UI, Hugeicons, CVA,
  9:   Zustand, Boneyard skeletons, Biome, and maintenance scripts. Use whenever
 10:   scaffolding or configuring a Next.js project, creating routes, features,
 11:   components, stores, loading skeletons, or deciding where a file belongs. Do
 12:   NOT use for non-Next.js repos, backend-only packages, or pure copywriting.
 13: ---
 14: 
 15: # Next.js Project Structure & Stack
 16: 
 17: Enforce this layout, naming convention, and reference routing whenever creating, moving, or configuring files in a Next.js App Router project.
 18: 
 19: ## Reference Routing
 20: 
 21: Read the matching reference file **before** writing code in that area:
 22: 
 23: | Task / Condition                                                                             | Read First                         |
 24: | -------------------------------------------------------------------------------------------- | ---------------------------------- |
 25: | Styling, theme variables, dark mode, or `src/styles/global.css`                              | `references/styling-and-tokens.md` |
 26: | Adding UI primitives, icons, CVA variants, or `MaxWidthWrapper`                              | `references/ui-stack.md`           |
 27: | Looking up `@base-ui/react` component or handbook docs                                       | `references/base-ui-docs.md`       |
 28: | Setting up Biome, `.vscode/`, `package.json` scripts, or `scripts/*.mts`                     | `references/tooling-and-biome.md`  |
 29: | Creating or debugging Zustand stores or async store actions                                  | `references/zustand-patterns.md`   |
 30: | Adding loading states or skeletons (only if `boneyard-js` is in `package.json` or requested) | `references/boneyard-skeletons.md` |
 31: 
 32: ## 1. Top-Level Layout
 33: 
 34: ```text
 35: env.ts                          # project root, next to next.config.ts
 36: next.config.ts
 37: biome.json
 38: package.json
 39: boneyard.config.json            # only with Boneyard
 40: .vscode/
 41: ├── extensions.json
 42: └── settings.json
 43: scripts/
 44: ├── clean-modules.mts
 45: └── fix-and-check.mts
 46: src/
 47: ├── app/
 48: │   ├── layout.tsx
 49: │   ├── not-found.tsx
 50: │   ├── error.tsx
 51: │   ├── global-error.tsx
 52: │   ├── loading.tsx
 53: │   ├── api/
 54: │   └── (pages)/
 55: │       ├── page.tsx
 56: │       └── <segment>/
 57: │           └── page.tsx
 58: ├── bones/                      # only with Boneyard, generated
 59: ├── features/
 60: │   └── <feature>/
 61: │       ├── components/
 62: │       ├── hooks/
 63: │       ├── actions/
 64: │       ├── queries/
 65: │       ├── types/
 66: │       └── constants/
 67: ├── components/
 68: │   ├── boneyard.tsx            # only with Boneyard
 69: │   ├── max-width-wrapper.tsx
 70: │   └── ui/
 71: │       └── icon.tsx
 72: ├── hooks/
 73: ├── types/
 74: ├── styles/
 75: │   └── global.css
 76: └── lib/
 77:     ├── config.ts
 78:     ├── utils.ts
 79:     └── <file-name>.ts
 80: ```
 81: 
 82: ## 2. Routes (`src/app/`)
 83: 
 84: - Put every UI page inside the `(pages)` route group: `src/app/(pages)/...`.
 85: - Put route handlers in `src/app/api/`.
 86: - Keep special files at the `src/app/` root: `layout.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`.
 87: - Keep route files thin—compose and import UI/logic from `src/features/<feature>/`.
 88: - Keep global styles in `src/styles/global.css` and import it in `src/app/layout.tsx`:
 89: 
 90: ```ts
 91: import "@/styles/global.css";
 92: ```
 93: 
 94: ## 3. Features (`src/features/<feature>/`)
 95: 
 96: - Create one kebab-case folder per feature (e.g., `src/features/auth/`).
 97: - Keep all code used only by that feature inside its folder.
 98: - Create only the subfolders you actually need:
 99:   - `components/` — feature UI components
100:   - `hooks/` — feature hooks
101:   - `actions/` — server actions
102:   - `queries/` — data fetching
103:   - `types/` — TypeScript types
104:   - `constants/` — feature constants
105: 
106: Example:
107: 
108: ```text
109: src/features/auth/
110: ├── components/
111: │   ├── login-form.tsx
112: │   └── auth-card.tsx
113: ├── hooks/
114: │   └── use-session.ts
115: ├── actions/
116: │   └── sign-in.ts
117: └── types/
118:     └── auth.ts
119: ```
120: 
121: ## 4. Shared Code Promotion
122: 
123: - Code used by **one** feature stays inside that feature.
124: - As soon as **two or more** features import the same file, move it to a shared folder and update all imports:
125: 
126: | Shared File                                                                                | Destination              |
127: | ------------------------------------------------------------------------------------------ | ------------------------ |
128: | Small reusable UI primitive (`button.tsx`, `card.tsx`, `icon.tsx`)                         | `src/components/ui/`     |
129: | Shared composite component (`site-header.tsx`, `site-footer.tsx`, `max-width-wrapper.tsx`) | `src/components/`        |
130: | Shared hook                                                                                | `src/hooks/`             |
131: | Shared type                                                                                | `src/types/`             |
132: | Shared library / client (`db.ts`, `auth.ts`, `fonts.ts`, `config.ts`)                      | `src/lib/<file-name>.ts` |
133: 
134: ## 5. Lib & App Config (`src/lib/`)
135: 
136: see `references/lib-and-config.md` for full setup instructions.
137: 
138: ## 6. Environment (`env.ts`)
139: 
140: (See `references/env-setup.md` for full setup instructions.)
141: 
142: ## 7. Tooling and scripts
143: 
144: see `references/tooling-and-biome.md` for full setup instructions.
145: 
146: ## 8. Icons use
147: 
148: see `references/icons.md` for full setup instructions.
149: 
150: ## 9. CVA and layout
151: see `references/cva-and-layout.md` for full setup instructions.
152: 
153: ## 10. Zustand patterns
154: see `references/zustand.md` for full setup instructions.
155: 
156: ## 7. Naming Rules
157: 
158: - Use `kebab-case` for all files and folders (`auth-panel.tsx`, `use-social-login.ts`).
159: - Do **not** use `PascalCase` or `camelCase` filenames.
160: - Allowed exceptions:
161:   - Next.js route conventions: `[id]`, `[...slug]`, `(pages)`, `@slot`
162:   - Standard root files: `README.md`, `SKILL.md`, `LICENSE`, `Dockerfile`, `.env*`
163: - Never name a route or feature folder `.turbo`, `dist`, `.next`, `out`, or `coverage` (reserved by `scripts/clean-modules.mts`).
164: 
165: ## 8. File Placement Quick Lookup
166: 
167: | What You Are Adding                | Where It Goes                                    |
168: | ---------------------------------- | ------------------------------------------------ |
169: | New page                           | `src/app/(pages)/<segment>/page.tsx`             |
170: | New API endpoint                   | `src/app/api/<segment>/route.ts`                 |
171: | 404 or error boundary              | `src/app/` root                                  |
172: | Single-feature component / hook    | `src/features/<feature>/components/` or `hooks/` |
173: | Code shared by 2+ features         | Shared folder from Section 4                     |
174: | Small reusable UI piece            | `src/components/ui/`                             |
175: | DB client, auth, fonts, app config | `src/lib/<file-name>.ts`                         |
176: | `cn` helper                        | `src/lib/utils.ts`                               |
177: | Environment schema                 | `env.ts` (project root)                          |
178: | Maintenance script                 | `scripts/<file-name>.mts`                        |
179: | Editor settings                    | `.vscode/`                                       |
180: 
181: ## 9. Verification
182: 
183: Before finishing any structural or setup task, run:
184: 
185: ```bash
186: pnpm script:check:all
187: ```
188: 
189: Confirm Biome formatting/linting and TypeScript typechecking pass with zero errors.
````
