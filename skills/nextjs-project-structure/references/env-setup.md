# Environment Variables (`env.ts`)

Type-safe, runtime-validated environment configuration for Next.js App Router using `@t3-oss/env-nextjs` and `zod`.

## Rules

- **ALWAYS** use `createEnv` from `@t3-oss/env-nextjs` with `zod`. Never write manual `process.env` parsers or custom `requireEnv()` helpers.
- **ALWAYS** place `env.ts` in the project root, directly beside `next.config.ts`.
- **NEVER** read `process.env.*` directly inside `src/` or `app/`. Import `{ env } from "@env"` instead.
- **NEVER** import application code, database clients, or heavy modules inside `env.ts` (prevents circular startup errors).
- **ALWAYS** keep `.env.example` synced with every variable declared in `env.ts` (keys only, no real secrets).

## Setup Process

### 1. Install Dependencies

```bash
pnpm add @t3-oss/env-nextjs zod
```

### 2. Add the Path Alias

Map `@env` in `tsconfig.json` so app code never uses fragile relative paths like `../../../env`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@env": ["./env.ts"]
    }
  }
}
```

### 3. Create Root `env.ts`

Define variables in the appropriate bucket (`server`, `client`, or `shared`) and map all `client` and `shared` keys inside `experimental__runtimeEnv`:

```ts
// env.ts
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().min(1),
    AUTH_SECRET: z.string().min(32),
  },

  client: {
    NEXT_PUBLIC_APP_URL: z.url(),
  },

  shared: {
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },

  // Map ONLY `client` and `shared` variables here.
  // Next.js requires static `process.env.*` references to inline values in client bundles.
  // Server variables are read automatically.
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },

  // Treats empty strings (`KEY=""`) as `undefined` so `.default()` and `.min()` work reliably.
  emptyStringAsUndefined: true,

  // Allows Docker/CI builds without runtime secrets by setting `SKIP_ENV_VALIDATION=true`.
  skipValidation:
    process.env.SKIP_ENV_VALIDATION === "true" ||
    process.env.SKIP_ENV_VALIDATION === "1",
});
```

### 4. Validate at Startup in `next.config.ts`

Import `./env` with a **relative path** at the top of `next.config.ts` so missing or invalid variables fail fast during `next dev` and `next build`:

```ts
// next.config.ts
import type { NextConfig } from "next";
import "./env";

const nextConfig: NextConfig = {};

export default nextConfig;
```

### 5. Document Variables in `.env.example`

Commit `.env.example` and keep `.env*` (except `.env.example`) ignored in `.gitignore`:

```dotenv
# Server
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
AUTH_SECRET="replace-with-at-least-32-character-secret"

# Client
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Choosing the Right Bucket

| Bucket   | Prefix Required                        | Accessible On                  | Add to `experimental__runtimeEnv`? | Examples                                         |
| :------- | :------------------------------------- | :----------------------------- | :--------------------------------- | :----------------------------------------------- |
| `server` | Must **not** start with `NEXT_PUBLIC_` | Server only (throws on client) | No                                 | `DATABASE_URL`, `AUTH_SECRET`, `RESEND_API_KEY`  |
| `client` | **Must** start with `NEXT_PUBLIC_`     | Server and Client              | Yes                                | `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_POSTHOG_KEY` |
| `shared` | None                                   | Server and Client              | Yes                                | `NODE_ENV`                                       |

## Usage Examples

### Server Code (Server Components, Route Handlers, Server Actions)

```ts
import { env } from "@env";

export async function getDbConnection() {
  return connect(env.DATABASE_URL);
}
```

### Client Components (`"use client"`)

Only `client` and `shared` keys are safe here. Accessing a `server` key throws an error at runtime.

```tsx
"use client";

import { env } from "@env";

export function ShareLink({ slug }: { slug: string }) {
  return <span>{`${env.NEXT_PUBLIC_APP_URL}/${slug}`}</span>;
}
```

### Adding a New Variable

1. Add the Zod schema to `server`, `client`, or `shared` in `env.ts`.
2. If added to `client` or `shared`, mirror it in `experimental__runtimeEnv`.
3. Add a placeholder entry to `.env.example` and the real value to `.env.local`.

## Common Pitfalls

- **Forgetting `experimental__runtimeEnv`:** Every `client` and `shared` key must be explicitly referenced as `process.env.KEY_NAME` so Next.js can statically inline it.
- **Using `@env` inside `next.config.ts`:** Always use `import "./env"` in `next.config.ts`; path aliases may not resolve before Next.js initializes.
- **Skipping validation with `Boolean(process.env.SKIP_ENV_VALIDATION)`:** In Node, `"false"` is truthy. Stick to explicit `"true"` / `"1"` checks.
- **Using Zod v3 syntax in Zod v4:** `z.url()` is standard in Zod v4; use `z.string().url()` only if pinned to Zod v3.
