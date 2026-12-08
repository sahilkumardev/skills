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
      base-ui.md
      boneyard.md
      code-style.md
      cva-and-layout.md
      env-setup.md
      forms.md
      icons.md
      lib-and-config.md
      project-structure.md
      styling-and-tokens.md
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

## File: skills/nextjs-project-structure/references/base-ui.md
````markdown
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
````

## File: skills/nextjs-project-structure/references/boneyard.md
````markdown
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
````

## File: skills/nextjs-project-structure/references/code-style.md
````markdown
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
26: Comment only to explain **why**:
27: 
28: - a non-obvious business rule
29: - a workaround for a library or browser bug, with a link
30: - a security or ordering constraint that someone could break by "cleaning up"
31: 
32: **NEVER** leave comments that restate the code, section banners, commented-out code, or file path headers. Path comments in these references only label the examples; don't copy them.
33: 
34: ```ts
35: // Avoid
36: const d = 7; // trial days
37: 
38: // Prefer
39: const TRIAL_PERIOD_DAYS = 7;
40: ```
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

## File: skills/nextjs-project-structure/references/forms.md
````markdown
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
185:         href="https://github.com/example"
186:         aria-label="GitHub"
187:       >
188:         <BrandIcon icon={siGithub} />
189:       </a>
190: 
191:       {/* Uses official brand hex color */}
192:       <a href="https://x.com/example" aria-label="X">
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
 19: | `src/lib/utils.ts`       | Server & Client  | `cn` Tailwind class merger and small, pure, app-wide helpers     |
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
 75: export { fontSans, fontMono };
 76: ```
 77: 
 78: **Server Client Example (`src/lib/db.ts`):**
 79: 
 80: ```ts
 81: // src/lib/db.ts
 82: import { env } from "@env";
 83: // Initialize and export a single shared client instance here.
 84: // Never import this file inside `"use client"` components.
 85: ```
 86: 
 87: ## Usage Examples
 88: 
 89: ### Metadata in `src/app/layout.tsx`
 90: 
 91: Use `config` as the single source of truth for app titles and descriptions:
 92: 
 93: ```tsx
 94: // src/app/layout.tsx
 95: import type { Metadata } from "next";
 96: import { config } from "@/lib/config";
 97: import { fontMono, fontSans } from "@/lib/fonts";
 98: 
 99: export const metadata: Metadata = {
100:   title: {
101:     default: config.name,
102:     template: `%s | ${config.name}`,
103:   },
104:   description: config.description,
105: };
106: ```
107: 
108: ### Merging Classes in UI Components
109: 
110: ```tsx
111: import { cn } from "@/lib/utils";
112: 
113: export function Card({ className, ...props }: React.ComponentProps<"div">) {
114:   return (
115:     <div
116:       className={cn("border border-line bg-surface p-4", className)}
117:       {...props}
118:     />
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

## File: skills/nextjs-project-structure/references/project-structure.md
````markdown
 1: # Project Structure & Naming
 2: 
 3: ## Layout
 4: 
 5: ```text
 6: env.ts                      # beside next.config.ts (see env-setup.md)
 7: next.config.ts
 8: boneyard.config.json        # only with Boneyard
 9: .vscode/
10: scripts/                    # see tooling-and-scripts.md
11: src/
12: ├── app/
13: │   ├── layout.tsx
14: │   ├── not-found.tsx
15: │   ├── error.tsx
16: │   ├── global-error.tsx
17: │   ├── loading.tsx
18: │   ├── api/
19: │   └── (pages)/
20: │       ├── page.tsx
21: │       └── <segment>/page.tsx
22: ├── bones/                  # only with Boneyard, generated
23: ├── features/<feature>/
24: │   ├── components/
25: │   ├── hooks/
26: │   ├── actions/
27: │   ├── queries/
28: │   ├── schemas/
29: │   ├── stores/
30: │   ├── types/
31: │   └── constants/
32: ├── components/
33: │   └── ui/
34: ├── hooks/
35: ├── stores/
36: ├── types/
37: ├── styles/global.css
38: └── lib/
39: ```
40: 
41: Create folders and files only when needed.
42: 
43: ## Routes
44: 
45: - **ALWAYS** put UI pages in `src/app/(pages)/` and route handlers in `src/app/api/`.
46: - **ALWAYS** keep the special files shown above at the `src/app/` root.
47: - **ALWAYS** keep route files thin; import from `src/features/<feature>/`.
48: - `error.tsx` and `global-error.tsx` need `"use client"`. `global-error.tsx` renders its own `<html>` and `<body>` and imports global styles itself.
49: - Import `@/styles/global.css` in `src/app/layout.tsx`.
50: 
51: ## Features and Shared Code
52: 
53: Code used by one feature stays in that feature. When a second feature imports it, move it and update every import.
54: 
55: | Shared file                                  | Moves to             |
56: | :------------------------------------------- | :------------------- |
57: | Small UI piece (`button.tsx`, `card.tsx`)    | `src/components/ui/` |
58: | Larger component (`site-header.tsx`)         | `src/components/`    |
59: | Hook                                         | `src/hooks/`         |
60: | Store                                        | `src/stores/`        |
61: | Type                                         | `src/types/`         |
62: | Client, setup or helper (`db.ts`, `auth.ts`) | `src/lib/`           |
63: 
64: App-wide infrastructure (`db.ts`, `auth.ts`, `fonts.ts`, `config.ts`, `utils.ts`) starts in `src/lib/`.
65: 
66: ## Naming
67: 
68: - **ALWAYS** use kebab-case for files and folders: `auth-panel.tsx`, `use-social-login.ts`.
69: - Exceptions: Next.js segments (`[id]`, `[...slug]`, `(pages)`, `@slot`), `README.md`, `SKILL.md`, `LICENSE`, `Dockerfile`, `.env*`.
70: - **NEVER** name a route or feature folder `.turbo`, `dist`, `.next`, `out` or `coverage`; the clean script deletes them.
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
 32:   "$schema": "(https://biomejs.dev/schemas/latest/schema.json",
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
381:   "$schema": "https://repomix.com/schemas/latest/schema.json",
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
 1: # Variants (`cva`) & Layout Wrapper
 2: 
 3: ## Rules
 4: 
 5: - **ALWAYS** use `cva` for components with several variants or sizes. For a one-off condition, use `cn()` alone.
 6: - **ALWAYS** pass `cva` output through `cn()` with the caller's `className` last, so Tailwind conflicts resolve.
 7: - **ALWAYS** export the `*Variants` function so links can share the style.
 8: - **ALWAYS** use `MaxWidthWrapper` for page-width containment, once per horizontal band.
 9: 
10: ## Setup
11: 
12: ```bash
13: pnpm add class-variance-authority cn @base-ui/react
14: ```
15: 
16: `cn` is exported from `@/lib/utils` (see `lib-and-config.md`).
17: 
18: ## Button
19: 
20: ```tsx
21: // src/components/ui/button.tsx
22: import { Button as BaseButton } from "@base-ui/react/button";
23: import { cva, type VariantProps } from "class-variance-authority";
24: import type { ComponentProps } from "react";
25: 
26: import { cn } from "@/lib/utils";
27: 
28: export const buttonVariants = cva(
29:   "inline-flex items-center justify-center gap-2 font-medium transition-colors data-disabled:pointer-events-none data-disabled:opacity-50",
30:   {
31:     variants: {
32:       variant: {
33:         primary: "bg-fg text-canvas hover:bg-fg/90",
34:         outline: "border border-line bg-surface text-fg hover:bg-canvas",
35:       },
36:       size: {
37:         sm: "h-8 px-3 text-xs",
38:         md: "h-9 px-4 text-sm",
39:       },
40:     },
41:     defaultVariants: { variant: "primary", size: "md" },
42:   },
43: );
44: 
45: type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> &
46:   VariantProps<typeof buttonVariants> & { className?: string };
47: 
48: export function Button({ className, variant, size, ...props }: ButtonProps) {
49:   return (
50:     <BaseButton
51:       className={cn(buttonVariants({ variant, size }), className)}
52:       {...props}
53:     />
54:   );
55: }
56: ```
57: 
58: ## Link Styled as a Button
59: 
60: Keep link semantics. Style `<Link>` directly instead of rendering it through `Button`.
61: 
62: ```tsx
63: <Link
64:   href="/docs"
65:   className={buttonVariants({ variant: "outline", size: "sm" })}
66: >
67:   Read Docs
68: </Link>
69: ```
70: 
71: ## Max Width Wrapper
72: 
73: ```tsx
74: // src/components/max-width-wrapper.tsx
75: import type { ComponentProps } from "react";
76: 
77: import { cn } from "@/lib/utils";
78: 
79: export function MaxWidthWrapper({
80:   className,
81:   ...props
82: }: ComponentProps<"div">) {
83:   return (
84:     <div
85:       className={cn("mx-auto w-full max-w-screen-2xl px-4 sm:px-6", className)}
86:       {...props}
87:     />
88:   );
89: }
90: ```
91: 
92: Put full-width backgrounds and borders on the outer `<section>`, and the wrapper inside it.
````

## File: skills/nextjs-project-structure/references/zustand.md
````markdown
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
19: | Skill                                                                    | Description                                                                                                                                                                                                 |
20: | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
21: | [`nextjs-project-structure`](./skills/nextjs-project-structure/SKILL.md) | Next.js App Router folder layout, feature modules, shared-code promotion, `@t3-oss/env-nextjs`, Tailwind v4 tokens, Base UI, Hugeicons, CVA, TanStack Form, Zustand, Boneyard skeletons, and Biome tooling. |
22: 
23: ## Structure
24: 
25: Each skill follows progressive disclosure:
26: 
27: - `SKILL.md` — triggers, core rules, and conditional routing
28: - `references/` — detailed guides loaded only when relevant
````

## File: skills/nextjs-project-structure/references/styling-and-tokens.md
````markdown
 1: # Styling & Tokens (Tailwind v4)
 2: 
 3: ## Rules
 4: 
 5: - **ALWAYS** define theme tokens in `@theme` in `src/styles/global.css`.
 6: - **NEVER** use `@theme inline` for themed colors; `.dark` overrides must swap at runtime.
 7: - **ALWAYS** use semantic utilities in components: `bg-surface`, `text-fg-muted`, `border-line`, `rounded-card`, `shadow-card`.
 8: - **NEVER** use primitives (`sand-100`, `sage-500`) outside `global.css`.
 9: - **NEVER** put hex or oklch values in components, use `style={{}}` for colors, shadows or radii, or write `bg-[var(--color-x)]`.
10: - **NEVER** write `dark:` color utilities. Override semantic tokens under `.dark`.
11: 
12: ## Naming
13: 
14: - Pattern: `--color-<role>[-<variant>]` in kebab-case.
15: - Don't repeat the utility prefix: `--color-canvas`, not `--color-bg-canvas`.
16: - Suffixes: `-subtle` (tinted background), `-line` (border), `-solid` (strong fill), `-fg` (text).
17: - Don't reuse Tailwind palette names (`stone`, `amber`, `rose`, `slate`) for custom primitives.
18: - Number primitives from 50 (lightest) to 950 (darkest).
19: - Custom classes use `@utility`, kebab-case, with no project prefix.
20: 
21: ## Starter `src/styles/global.css`
22: 
23: The values are placeholders. Keep the project's own palette.
24: 
25: ```css
26: @import "tailwindcss";
27: 
28: @theme {
29:   --color-sand-50: oklch(0.98 0.006 85);
30:   --color-sand-200: oklch(0.91 0.015 85);
31:   --color-sand-900: oklch(0.23 0.012 85);
32:   --color-sage-500: oklch(0.62 0.07 150);
33: 
34:   --color-canvas: var(--color-sand-50);
35:   --color-surface: white;
36:   --color-fg: var(--color-sand-900);
37:   --color-fg-muted: oklch(0.5 0.012 85);
38:   --color-line: var(--color-sand-200);
39:   --color-accent-solid: var(--color-sage-500);
40: 
41:   --radius-card: 0.75rem;
42:   --shadow-card: 0 1px 3px rgb(0 0 0 / 0.08);
43: }
44: 
45: .dark {
46:   --color-canvas: var(--color-sand-900);
47:   --color-surface: oklch(0.28 0.012 85);
48:   --color-fg: var(--color-sand-50);
49:   --color-fg-muted: oklch(0.72 0.012 85);
50:   --color-line: oklch(0.38 0.012 85);
51: }
52: 
53: body {
54:   position: relative;
55:   background-color: var(--color-canvas);
56:   color: var(--color-fg);
57: }
58: ```
59: 
60: ## Class Best Practices
61: 
62: - **ALWAYS** write complete class names. Map variants to full strings; never build them like `` `bg-${tone}-solid` ``.
63: - **ALWAYS** merge conditional classes with `cn()`, and use `cva` for variants (see `cva-and-layout.md`).
64: - **ALWAYS** design mobile first, then add `sm:`, `md:`, `lg:`.
65: - Prefer scale values (`p-4`) over arbitrary ones (`p-[17px]`).
66: - Prefer `gap-*` over `space-*`, and `size-*` when width equals height.
67: - Keep visible keyboard focus with `focus-visible:` styles.
68: - Add `motion-reduce:` variants to noticeable animation.
69: - Avoid `!important` and `@apply`. Extract a component before extracting a class.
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
 3: description: >-
 4:   Project structure and standard stack for Next.js App Router apps: folder
 5:   layout, feature modules, kebab-case naming, env validation, Tailwind v4
 6:   tokens, Base UI, icons, CVA, TanStack Form, Zustand, Boneyard skeletons,
 7:   Biome, and maintenance scripts. Use whenever setting up a Next.js project,
 8:   adding or moving a route, feature, component, form, store, style, or loading
 9:   state, or deciding where a file belongs. Do not use for non-Next.js or
10:   backend-only projects.
11: ---
12: 
13: # Next.js Project Structure & Stack
14: 
15: ## Workflow
16: 
17: 1. Check `package.json` and the existing folders.
18: 2. Read every reference below that matches the task, before writing code.
19: 3. Make the change.
20: 4. Run `pnpm script:check:all` (it also rewrites files with Biome). If the script is missing, run the project's own lint and typecheck.
21: 
22: ## Reference Routing
23: 
24: All paths are inside `references/`.
25: 
26: | Task                                                            | Read                     |
27: | :-------------------------------------------------------------- | :----------------------- |
28: | Creating, moving or placing files and folders                   | `project-structure.md`   |
29: | Writing or editing any code                                     | `code-style.md`          |
30: | `src/lib/`, `cn`, app config, fonts, server clients             | `lib-and-config.md`      |
31: | Environment variables                                           | `env-setup.md`           |
32: | Styling, Tailwind classes, theme tokens, dark mode              | `styling-and-tokens.md`  |
33: | Variants, buttons, page width                                   | `cva-and-layout.md`      |
34: | Dialogs, menus, selects and other primitives                    | `base-ui.md`             |
35: | Interface or brand icons                                        | `icons.md`               |
36: | Forms and validation                                            | `forms.md`               |
37: | Shared client state                                             | `zustand.md`             |
38: | Loading states, only if `boneyard-js` is installed or requested | `boneyard.md`            |
39: | Project setup, Biome, scripts, editor settings, Repomix         | `tooling-and-scripts.md` |
40: 
41: ## Core Rules
42: 
43: - Pages live in `src/app/(pages)/`; route handlers in `src/app/api/`. Keep route files thin.
44: - Feature code lives in `src/features/<feature>/`. Move it to a shared folder when a second feature imports it.
45: - Files and folders use kebab-case.
46: - Import `cn` from `@/lib/utils` and `env` from `@env`.
47: - Use `pnpm`.
48: - Use clear names; comment only to explain why.
49: - Create files, folders and dependencies only when needed.
50: 
51: ## Existing Projects
52: 
53: - Follow these rules for new code.
54: - **NEVER** migrate libraries, rename or move existing files, or overwrite config unless the user asks.
55: - If the project conflicts with this skill, say so and ask which to follow.
````
