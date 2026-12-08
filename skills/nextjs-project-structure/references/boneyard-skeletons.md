# Boneyard Skeletons (Next.js)

> **Conditional:** Apply only if `boneyard-js` is in `package.json` or the user asks to add Boneyard.

Skeletons are generated from real rendered UI. Never hand-write skeleton components or `*-skeleton.tsx` files.

## 1. Files & Imports

```text
src/
├── bones/
│   ├── registry.ts          # GENERATED — never edit manually
│   └── <name>.bones.json    # GENERATED — never edit manually
└── components/
    └── boneyard.tsx         # "use client" — ONLY file that imports boneyard-js/react & @/bones/registry
```

- Commit everything in `src/bones/` so skeletons work without running a build.
- Features and pages import wrappers only:

```tsx
import { BoneyardSkeleton, BoneyardSuspense } from "@/components/boneyard";
```

- Never import `boneyard-js`, `boneyard-js/react`, or `@/bones/registry` outside `src/components/boneyard.tsx` (do not import the registry in `app/layout.tsx`).

## 2. Usage & Naming

- Wrap the real UI inside the owning feature component:

```tsx
// src/features/today/components/today-hero-card.tsx
<BoneyardSkeleton loading="{isLoading}" name="today-hero-card">
  {/* real card markup */}
</BoneyardSkeleton>
```

- Use `BoneyardSuspense` instead of React `Suspense` when content suspends.
- Pass a `fixture` prop with mock data whenever the component depends on auth or fetched data (renders only during capture, never in production).
- `name` must be unique project-wide, kebab-case, and match the component filename without extension (`today-hero-card.tsx` → `name="today-hero-card"`).
- Add `data-no-skeleton` to skip capturing an element, or place always-visible chrome outside `<BoneyardSkeleton>`.

## 3. Generating & Updating Bones

With the dev server running, run:

```bash
pnpm exec boneyard-js build
```

Useful flags:
- `--force` — bypass incremental cache and recapture everything
- `--watch` — recapture on HMR changes
- `--breakpoints 375,768,1280` — override auto-detected Tailwind breakpoints
- `--out ./src/bones` — output directory
- `--wait 800` — extra wait in ms after page load

If a skeleton looks wrong or stale, rebuild it—never hand-edit `src/bones/`. If `registerBones({})` in `registry.ts` is empty, the build has not run or found no matching skeletons.

## 4. Configuration (`boneyard.config.json`)

Control bone colors, dark mode (`.dark` class), and animation globally in `boneyard.config.json`, then rebuild:

```json
{
  "breakpoints": [375, 640, 768, 1024, 1280, 1536],
  "out": "./src/bones",
  "wait": 800,
  "color": "#e5e5e5",
  "darkColor": "#2a2a2a",
  "animate": "shimmer",
  "shimmerColor": "#ebebeb",
  "darkShimmerColor": "#333333",
  "speed": "2s",
  "shimmerAngle": 110
}
```

- Match light/dark hex values to your surface tokens in `src/styles/global.css` (this is the one place hex values are allowed since Boneyard runs outside Tailwind).
- For protected routes without fixtures, configure `auth.cookies` or `auth.headers` with `env[VAR_NAME]` and `"resolveEnvVars": true`.

## 5. Key Props Reference

| Prop | Type | Notes |
| --- | --- | --- |
| `name` | `string` | Required; unique kebab-case identifier |
| `loading` | `boolean` | Required; toggles skeleton vs. real UI |
| `fixture` | `ReactNode` | Mock UI rendered only during `boneyard-js build` |
| `animate` | `"pulse" \| "shimmer" \| "solid"` | Overrides `boneyard.config.json` |
| `color` / `darkColor` | `string` | Per-component light/dark hex override |
| `fallback` | `ReactNode` | Shown if bones have not been generated yet |
| `snapshotConfig` | `SnapshotConfig` | `excludeSelectors`, `excludeTags`, `leafTags`, `captureRoundedBorders` |

## 6. New Skeleton Checklist

1. Build the real component first.
2. Wrap it with `BoneyardSkeleton` and a unique filename-matched `name`.
3. With the dev server running, run `pnpm exec boneyard-js build`.
4. Confirm `src/bones/<name>.bones.json` exists and is committed.
5. Verify the loading state in both light and dark mode.