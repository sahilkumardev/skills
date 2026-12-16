# Loading Skeletons (`boneyard-js`)

Setup and placement rules for skeletons generated from the real UI. Checked against `boneyard-js@1.10.0`.

> Use this only if `boneyard-js` is in `package.json` or the user asks for it.

## Rules

- **ALWAYS** import `BoneyardSkeleton` / `BoneyardSuspense` from `@/components/boneyard`.
- **NEVER** import `boneyard-js/react` or `@/bones/registry` outside that wrapper (the generated registry is the only exception).
- **NEVER** hand-write skeleton components, `*-skeleton.tsx` files or `skeletons/` folders.
- **NEVER** edit `src/bones/` after the one-time stub below. Commit the whole folder.
- **ALWAYS** give each skeleton a unique kebab-case `name`, matching its component filename.
- **ALWAYS** use `pnpm`, not `npm` or `npx`.

## Placement

| File                                 | Purpose                                |
| :----------------------------------- | :------------------------------------- |
| `boneyard.config.json`               | Project root: build and color settings |
| `src/components/boneyard.tsx`        | Client wrapper                         |
| `src/bones/registry.ts`              | Generated registry                     |
| `src/bones/<name>.bones.json`        | Generated bones                        |
| `src/features/<feature>/components/` | Skeleton wraps the real component here |

## Setup

### 1. Install

```bash
pnpm add boneyard-js
```

### 2. Create `boneyard.config.json`

Match the colors to the theme tokens in `src/styles/global.css`. Hex values are allowed here.

```json
{
  "out": "./src/bones",
  "breakpoints": [375, 768, 1280],
  "wait": 800,
  "color": "#e5e5e5",
  "darkColor": "#2a2a2a",
  "animate": "shimmer",
  "shimmerColor": "#ebebeb",
  "darkShimmerColor": "#333333"
}
```

### 3. Create the registry stub (once)

The wrapper imports this file, so it must exist before the first build. The build overwrites it.

```ts
// src/bones/registry.ts
"use client";

import { registerBones } from "boneyard-js";

registerBones({});
```

### 4. Create the wrapper

```tsx
// src/components/boneyard.tsx
"use client";

import { BoneSuspense, Skeleton } from "boneyard-js/react";
import type { ComponentProps } from "react";

import "@/bones/registry";

type BoneyardSkeletonProps = ComponentProps<typeof Skeleton> & {
  name: string;
};

export function BoneyardSkeleton(props: BoneyardSkeletonProps) {
  return <Skeleton {...props} />;
}

type BoneyardSuspenseProps = ComponentProps<typeof BoneSuspense> & {
  name: string;
};

export function BoneyardSuspense(props: BoneyardSuspenseProps) {
  return <BoneSuspense {...props} />;
}
```

## Usage

Use `fixture` when the real content needs auth or data. It renders during capture.

```tsx
<BoneyardSkeleton
  name="profile-card"
  loading={isLoading}
  fixture={<ProfileCardView user={mockUser} />}
>
  {user && <ProfileCardView user={user} />}
</BoneyardSkeleton>
```

Use `BoneyardSuspense` where the content suspends:

```tsx
<BoneyardSuspense name="recent-orders">
  <RecentOrders />
</BoneyardSuspense>
```

## Generate Bones

Start `pnpm dev`, then run in a second terminal:

```bash
pnpm exec boneyard-js build
```

- Rebuild after adding or renaming a skeleton, or changing a wrapped layout.
- After a rename or removal, delete the old `<name>.bones.json` and rebuild. A normal build keeps old bones in the registry.
- `--force` recaptures everything. Use it only when every skeleton route is reachable.
- For routes the crawler can't find, add `"routes": ["/dashboard"]` to the config.
- For protected routes without a `fixture`, use `auth` in the config with `env[NAME]` values and `--env-file .env.local`. Set `"resolveEnvVars": true`. Never commit real tokens.

## Verify

1. `src/bones/<name>.bones.json` exists.
2. The loading state looks right on mobile and desktop, in light and dark mode.
3. Typecheck passes.

## Common Pitfalls

- **Empty `registerBones({})`:** the build hasn't run or captured nothing.
- **"Nothing captured":** the route wasn't visited, or the skeleton had no content or `fixture` to render.
- **Dark colors not applied:** boneyard reads the `.dark` class, not `prefers-color-scheme`.
- **Stale shapes:** rebuild; don't edit the JSON.
- **Color changes not showing:** rebuild, because runtime options are written into the registry.
