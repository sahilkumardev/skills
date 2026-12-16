# Lib & App Config (`src/lib/`)

Shared helpers, client singletons, and static app config.

## Rules

- **ALWAYS** put shared clients and helpers directly in `src/lib/`, named after what they provide.
- **ALWAYS** keep `cn` in `src/lib/utils.ts` and import it from `@/lib/utils`.
- **ALWAYS** keep static, non-secret app data in `src/lib/config.ts` with `as const`.
- **NEVER** create `src/lib/index.ts`. A barrel mixes server and client code.
- **NEVER** put secrets or `process.env` reads in `config.ts`. Use `@env` (see `env.md`).
- **NEVER** create a file for a tool the project doesn't use yet.
- **NEVER** put feature logic in `src/lib/`.
- If the project already uses `clsx` with `tailwind-merge`, keep it unless the user asks to switch.

## File Map

| File             | Runs on           | Holds                             |
| :--------------- | :---------------- | :-------------------------------- |
| `utils.ts`       | Server and client | `cn` and small pure helpers       |
| `config.ts`      | Server and client | App name, SEO defaults, constants |
| `fonts.ts`       | Server (layout)   | `next/font` declarations          |
| `db.ts`          | Server only       | Database client                   |
| `auth.ts`        | Server only       | Auth instance and session config  |
| `auth-client.ts` | Client only       | Browser auth client               |

## Setup

### 1. Install

```bash
pnpm add cn
```

`cn` is shadcn's replacement for `clsx` plus `tailwind-merge`.

### 2. Create `src/lib/utils.ts`

```ts
export { cn } from "cn";
```

### 3. Create `src/lib/config.ts`

```ts
/** Static app data. Safe to import anywhere, so never put secrets here. */
export const config = {
  /** Also used as the title suffix on every page. */
  name: "my-project",
  /** Meta description for pages that don't set their own. */
  description: "Project description",
} as const;
```

### 4. Use the config in `src/app/layout.tsx`

Merge this into the existing layout:

```tsx
import type { Metadata } from "next";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: { default: config.name, template: `%s | ${config.name}` },
  description: config.description,
};
```

## Add only when needed

### `src/lib/fonts.ts`

```ts
import { Geist, Geist_Mono } from "next/font/google";

export const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" });
export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});
```

Then set the variables on `<html>` in the layout:

```tsx
<html lang="en" className={cn(fontSans.variable, fontMono.variable)}>
```

### Server-only files (`db.ts`, `auth.ts`)

```bash
pnpm add server-only
```

Start the file with this, so importing it from a client component fails the build:

```ts
import "server-only";
```

Keep browser auth in `auth-client.ts`, never in `auth.ts`.

## Usage

```tsx
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-lg border p-4", className)} {...props} />;
}
```
