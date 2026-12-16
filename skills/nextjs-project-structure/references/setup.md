# Starter Cleanup (home page, public assets, README)

Run this once on a fresh `create-next-app` project, before adding features. Skip it if the starter files are already gone.

## Rules

- **ALWAYS** put the home page at `src/app/(pages)/page.tsx` and delete the default `src/app/page.tsx`. Both map to `/` and conflict.
- **ALWAYS** wrap every page in `MaxWidthWrapper` once, in `src/app/(pages)/layout.tsx`. Pages don't add their own.
- **ALWAYS** delete the default `public/` icons and anything that imports them.
- **ALWAYS** replace the default README with the template below.
- **NEVER** delete `src/app/favicon.ico` or `src/app/layout.tsx`.
- **NEVER** add example content, demo components or lorem ipsum to the starter page.

## 1. Pages Layout and Home Page

Both files use `MaxWidthWrapper` (see `cva-and-layout.md`) and the semantic tokens (see `styling.md`). If those aren't set up yet, set them up first.

The layout gives every page the same width and side padding:

```tsx
// src/app/(pages)/layout.tsx
import type { ReactNode } from "react";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";

export default function PagesLayout({ children }: LayoutProps<"/">) {
  return <MaxWidthWrapper>{children}</MaxWidthWrapper>;
}
```

The home page doesn't add a wrapper of its own:

```tsx
// src/app/(pages)/page.tsx
export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col justify-center items-center">
      <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
        Project name
      </h1>
      <p className="mt-4 max-w-prose text-fg-muted">
        One line about what this project does.
      </p>
    </main>
  );
}
```

Then delete the default page:

```bash
rm src/app/page.tsx
```

A page that needs a full-width background or border can't sit inside this layout. Ask the user before moving it out of `(pages)/` or removing the wrapper from the layout.

## 2. Default Public Icons

Delete the starter icons. Check that nothing still imports them first:

```bash
grep -rnE "(file|globe|next|vercel|window)\.svg" src
```

Fix any match, then delete:

```bash
rm -f public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
```

Keep any file in `public/` that the project added itself (logos, images, `robots.txt`). Don't create an empty `public/` placeholder. If the folder is empty, Git won't track it, and that is fine.

## 3. README

Replace the default `create-next-app` README with this, then fill in the placeholders:

````md
# Project name

One line about what this project does.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                  | What it does                        |
| :----------------------- | :---------------------------------- |
| `pnpm dev`               | Start the dev server                |
| `pnpm build`             | Build for production                |
| `pnpm start`             | Run the production build            |
| `pnpm script:check:lint` | Lint, format and typecheck the code |

## Environment

Copy `.env.example` to `.env` and fill in the values.
````

Remove the Environment section if the project has no env variables yet. Add a section to the README only when it holds information a new developer needs.

## 4. Verify

1. `pnpm script:check:lint` passes. If the script is missing, run the project's own lint and typecheck.
2. `pnpm dev` shows the starter page at `/` with no 404 or duplicate-route error.
3. `public/` has none of the five default icons.
4. `README.md` has no "Learn Next.js" or "Deploy on Vercel" text.
