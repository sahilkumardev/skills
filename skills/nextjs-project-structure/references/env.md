# Environment Variables (`env.ts`)

Type-safe, validated env variables with `@t3-oss/env-nextjs` and `zod`.

## Rules

- **ALWAYS** give each variable a JSDoc comment (`/** */`) saying what it is for, plus its format or how to get it. Use `//` for notes about the config itself. See `jsdoc.md`.
- **ALWAYS** use `createEnv`. Never write manual parsers or `requireEnv()` helpers.
- **ALWAYS** keep `env.ts` at the project root, beside `next.config.ts`.
- **NEVER** read `process.env` inside `src/`. Use `import { env } from "@env"`.
- **NEVER** import app code, database clients, or heavy modules into `env.ts`.
- **ALWAYS** keep `.env.example` in sync. Every value is `add_your_credentials`.
- **ALWAYS** put real credentials in `.env` only. It is never committed.
- **NEVER** overwrite an existing `.env`, or write real credentials into any file yourself.
- If the project already validates env another way, ask before replacing it.

## Setup

Add only the variables the project actually uses. The ones below are examples.

### 1. Install

```bash
pnpm add @t3-oss/env-nextjs zod
```

### 2. Add the alias in `tsconfig.json`

Merge into the existing `paths`:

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

### 3. Create `env.ts`

```ts
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/** Validated env variables. Use this instead of `process.env`. */
export const env = createEnv({
  server: {
    /**
     * Postgres connection string.
     * Format: `postgresql://user:password@host:5432/db`
     */
    DATABASE_URL: z.string().min(1),
    /**
     * Secret that signs auth sessions. At least 32 characters.
     * Generate one with `openssl rand -base64 32`.
     */
    AUTH_SECRET: z.string().min(32),
  },
  client: {
    /**
     * Public origin of the app, used to build absolute links.
     * Visible in the browser and fixed at build time.
     *
     * @example "https://example.com"
     */
    NEXT_PUBLIC_APP_URL: z.url(),
  },
  shared: {
    /** Runtime mode. Next.js sets it, so don't add it to `.env`. */
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },
  // List only `client` and `shared` keys. Next.js inlines `process.env.X`
  // into the browser bundle only when it is written out in full.
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  // Treat `KEY=""` as missing, so `.min()` and `.default()` apply.
  emptyStringAsUndefined: true,
  // Lets Docker/CI build without secrets. Don't set it where the app runs.
  skipValidation:
    process.env.SKIP_ENV_VALIDATION === "true" ||
    process.env.SKIP_ENV_VALIDATION === "1",
});
```

### 4. Validate at startup in `next.config.ts`

```ts
import type { NextConfig } from "next";
import "./env"; // relative path, not `@env`

const nextConfig: NextConfig = {};

export default nextConfig;
```

With `output: "standalone"`, also add `transpilePackages: ["@t3-oss/env-nextjs", "@t3-oss/env-core"]`.

### 5. Create `.env.example`

This file is tracked by git. It holds keys only, with a placeholder for each value:

```dotenv
# Server
DATABASE_URL="add_your_credentials"
AUTH_SECRET="add_your_credentials"

# Client
NEXT_PUBLIC_APP_URL="add_your_credentials"
```

### 6. Update `.gitignore`

Ignore every env file except the example:

```gitignore
.env*
!.env.example
```

### 7. Create `.env`

Copy the example without replacing an existing file:

```bash
cp -n .env.example .env
```

Then ask the user to replace each `add_your_credentials` in `.env` with the real value.
Validation can fail until they do.

## Buckets

| Bucket   | Prefix                  | Available on      | In `experimental__runtimeEnv` | Examples                      |
| :------- | :---------------------- | :---------------- | :---------------------------- | :---------------------------- |
| `server` | No `NEXT_PUBLIC_`       | Server only       | No                            | `DATABASE_URL`, `AUTH_SECRET` |
| `client` | `NEXT_PUBLIC_` required | Server and client | Yes                           | `NEXT_PUBLIC_APP_URL`         |
| `shared` | No `NEXT_PUBLIC_`       | Server and client | Yes                           | `NODE_ENV`                    |

## Usage

```ts
import { env } from "@env";

connect(env.DATABASE_URL); // server code only
```

In `"use client"` files, use only `client` and `shared` keys. Reading a `server` key throws.

## Adding a variable

1. Add its Zod schema to `server`, `client`, or `shared`, with a JSDoc comment above it.
2. For `client` or `shared`, also add it to `experimental__runtimeEnv`.
3. Add `KEY="add_your_credentials"` to `.env.example` and `.env`, then ask the user to fill in `.env`.

## Pitfalls

- `.env.local` overrides `.env`. If one exists, check it when a value looks wrong.
- `.gitignore` doesn't untrack a committed file. Run `git rm --cached .env` and rotate the exposed credentials.
- `NEXT_PUBLIC_` values are inlined at build time, so they must be set when building.
- Skipping validation also skips `.default()` values and transforms.
- Don't use `Boolean(process.env.SKIP_ENV_VALIDATION)`: the string `"false"` is truthy.
- `z.url()` is Zod 4. On Zod 3, use `z.string().url()`.
