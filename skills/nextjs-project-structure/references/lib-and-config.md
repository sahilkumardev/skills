# Lib & App Config (`src/lib/`)

Shared infrastructure, client singletons, Tailwind class merging (`cn`), and static app-wide configuration for Next.js App Router projects.

## Rules

- **ALWAYS** place shared clients and utilities directly in `src/lib/`, named after what they provide (`db.ts`, `auth.ts`, `fonts.ts`, `utils.ts`, `config.ts`).
- **ALWAYS** keep `cn` in `src/lib/utils.ts` and import it via `@/lib/utils`.
- **ALWAYS** store static, non-secret app metadata and constants in `src/lib/config.ts` using `as const` and import via `@/lib/config`.
- **NEVER** create a barrel file (`src/lib/index.ts`). Re-exporting server modules (`db.ts`, `auth.ts`) alongside client-safe modules (`utils.ts`, `config.ts`) leaks server-only code into client bundles.
- **NEVER** store secrets, API keys, or raw `process.env` reads in `src/lib/config.ts` -use `@env` for environment variables.
- **NEVER** scaffold empty placeholder files (`db.ts`, `auth.ts`) for tools the project does not use yet. Add each file only when its dependency is installed.
- **NEVER** dump feature-specific business logic into `src/lib/`. Keep `src/lib/` strictly for app-wide infrastructure and pure shared helpers.

## File Map

| File                     | Runtime Boundary | Responsibility                                                   |
| :----------------------- | :--------------- | :--------------------------------------------------------------- |
| `src/lib/utils.ts`       | Server & Client  | `cn` Tailwind class merger and small, pure, app-wide helpers     |
| `src/lib/config.ts`      | Server & Client  | Static app metadata, branding, default SEO fields, and constants |
| `src/lib/fonts.ts`       | Layout / Server  | `next/font` declarations and CSS variable bindings               |
| `src/lib/db.ts`          | Server only      | Database client singleton (e.g., Prisma, Drizzle)                |
| `src/lib/auth.ts`        | Server only      | Auth server instance and session configuration                   |
| `src/lib/auth-client.ts` | Client only      | Browser-side auth client (keep separate from server `auth.ts`)   |

## Setup Process

### 1. Install Utility Dependencies

```bash
pnpm add cn
```

### 2. Create `src/lib/utils.ts`

```ts
// src/lib/utils.ts
export { cn } from "cn";
```

### 3. Create `src/lib/config.ts`

Keep `config` static, immutable (`as const`), and safe to import in both Server and Client Components:

```ts
// src/lib/config.ts
export const config = {
  name: "my-project",
  description: "Project description",
} as const;

export type AppConfig = typeof config;
```

### 4. Add Feature Clients Only When Needed

Follow a flat, capability-named convention. Mark server-only clients clearly so they are never imported into `"use client"` files.

**Fonts (`src/lib/fonts.ts`):**

```ts
// src/lib/fonts.ts
import { Geist, Geist_Mono } from "next/font/google";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export { fontSans, fontMono };
```

**Server Client Example (`src/lib/db.ts`):**

```ts
// src/lib/db.ts
import { env } from "@env";
// Initialize and export a single shared client instance here.
// Never import this file inside `"use client"` components.
```

## Usage Examples

### Metadata in `src/app/layout.tsx`

Use `config` as the single source of truth for app titles and descriptions:

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { config } from "@/lib/config";
import { fontMono, fontSans } from "@/lib/fonts";

export const metadata: Metadata = {
  title: {
    default: config.name,
    template: `%s | ${config.name}`,
  },
  description: config.description,
};
```

### Merging Classes in UI Components

```tsx
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("border border-line bg-surface p-4", className)}
      {...props}
    />
  );
}
```

### Consuming App Config in UI

```tsx
import { config } from "@/lib/config";

export function Footer() {
  return <footer>{config.name}</footer>;
}
```

## Common Pitfalls

- **Adding `src/lib/index.ts`:** Even if a Client Component only imports `cn`, a barrel file that also re-exports `db.ts` or `auth.ts` causes Next.js bundling errors. Always import directly from `@/lib/<file>`.
- **Mixing server and client auth in `src/lib/auth.ts`:** Keep server auth in `src/lib/auth.ts` and browser hooks/clients in `src/lib/auth-client.ts`.
- **Putting dynamic secrets in `config.ts`:** Because `config.ts` is imported by UI components, anything inside it can end up in the client bundle. Keep secrets strictly in `env.ts` under `server`.
- **Renaming or duplicating `cn`:** Tools like shadcn/ui expect `cn` at `@/lib/utils`. Never scatter separate `classnames` or `helpers.ts` wrappers across components.
