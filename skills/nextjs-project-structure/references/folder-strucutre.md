# Folder Structure

Ask the user to pick one before creating anything: `Feature-based`, `Simple / type-based`, or `Hybrid`.
Create a folder only when it gets its first file. The trees show where things go, not what to scaffold.

## Common to all three

```text
.
├── env.ts                  # env variables, imported as `@env`
├── next.config.ts          # imports ./env so it is checked at build
├── public/
└── src/
    └── app/
        ├── layout.tsx
        ├── error.tsx
        ├── not-found.tsx
        ├── globals.css
        ├── (pages)/        # every page
        │   ├── layout.tsx  # for pages only and add that code which only applies to pages
        │   ├── page.tsx    # "/"
        │   └── <route>/page.tsx
        └── api/
            └── <route>/route.ts
```

`tsconfig.json` paths: `"@/*": ["./src/*"]` and `"@env": ["./env.ts"]`.

## Feature-based

Best for apps with several separate domains (auth, billing, dashboard).

```text
src/
├── app/
├── features/
│   └── <feature>/
│       ├── components/     # small pieces of this feature
│       ├── hooks/
│       ├── actions/        # server actions
│       ├── schemas/        # Zod schemas
│       └── types.ts
├── components/             # shared only
│   └── ui/
├── hooks/                  # shared only
└── lib/                    # <file-name>.ts
```

- Code used by one feature stays inside that feature.
- When a second feature needs it, move it to the shared folder. Features don't import from each other.

## Simple / type-based

Best for small sites, landing pages, and apps with one domain.

```text
src/
├── app/
├── components/
│   ├── ui/
│   └── <page-or-section>/  # group once a page has several pieces
├── hooks/
├── actions/
├── schemas/
├── types/
└── lib/
```

- Group files by what they are. There is no `features/` folder.

## Hybrid

Best for apps that start small and have one or two large domains.

```text
src/
├── app/
├── features/
│   └── <large-feature>/    # same inside as Feature-based
├── components/
├── hooks/
├── actions/
├── schemas/
├── types/
└── lib/
```

- Start in the type folders.
- Move a domain into `features/<feature>/` once it has its own components plus hooks, actions, or schemas.

## Where does a new file go?

| File          | Feature-based (one feature) | Simple / type-based | Hybrid                                    |
| :------------ | :-------------------------- | :------------------ | :---------------------------------------- |
| Component     | `features/<f>/components/`  | `components/`       | Feature if it has one, else `components/` |
| Hook          | `features/<f>/hooks/`       | `hooks/`            | Feature if it has one, else `hooks/`      |
| Server action | `features/<f>/actions/`     | `actions/`          | Feature if it has one, else `actions/`    |
| Zod schema    | `features/<f>/schemas/`     | `schemas/`          | Feature if it has one, else `schemas/`    |
| Library setup | `lib/`                      | `lib/`              | `lib/`                                    |

All paths in this table are inside `src/`.

## Naming

- Files and folders: kebab-case (`login-form.tsx`).
- Hooks: `use-<name>.ts`.

## Existing projects

Identify the current structure and follow it:

- No `features/` folder: Simple / type-based.
- `features/` holds domain code and the top-level folders hold only shared code: Feature-based.
- `features/` exists and top-level folders also hold single-domain code: Hybrid.

Don't move existing files unless the user asks. If it is unclear, ask.
