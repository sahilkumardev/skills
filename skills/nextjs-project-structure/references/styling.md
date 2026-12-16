# Styling & Tokens (Tailwind v4)

## Rules

- **ALWAYS** keep primitives, radii and shadows in `@theme` in `src/styles/global.css`.
- **ALWAYS** put themed colors in two steps: define the values in `:root` and `.dark` as plain variables (`--canvas`), then map them in `@theme inline` (`--color-canvas: var(--canvas);`).
- **NEVER** put a themed color directly in `@theme inline` or `@theme` as a primitive reference (`--color-canvas: var(--color-sand-50)`). Tailwind inlines the value, so `.dark` can't swap it at runtime.
- **ALWAYS** declare the dark variant in `global.css` so dark mode follows the `.dark` class: `@custom-variant dark (&:where(.dark, .dark *));`
- **ALWAYS** use semantic utilities in components: `bg-surface`, `text-fg-muted`, `border-line`, `rounded-card`, `shadow-card`.
- **NEVER** use primitives (`sand-100`, `sage-500`) outside `global.css`.
- **NEVER** put hex or oklch values in components, use `style={{}}` for colors, shadows or radii, or write `bg-[var(--color-x)]`.
- **NEVER** write `dark:` color utilities. Override the variables under `.dark`. Use `dark:` only for non-color changes the tokens can't express.

## How the Pieces Fit

| Block           | Holds                                         | Example                            |
| :-------------- | :-------------------------------------------- | :--------------------------------- |
| `@theme`        | Fixed tokens that never change with the theme | `--color-sand-50`, `--radius-card` |
| `:root`         | Light-mode values of themed colors            | `--canvas: var(--color-sand-50);`  |
| `.dark`         | Dark-mode overrides of the same variables     | `--canvas: var(--color-sand-900);` |
| `@theme inline` | Maps each variable to a Tailwind utility      | `--color-canvas: var(--canvas);`   |

Adding a themed color: add it to `:root`, override it in `.dark` if it differs, then map it in `@theme inline`.

## Naming

- Runtime variables in `:root` and `.dark`: `--<role>[-<variant>]` in kebab-case, for example `--canvas`, `--fg-muted`.
- Theme tokens in `@theme` and `@theme inline`: `--color-<role>[-<variant>]`, the same name with the `--color-` prefix.
- Don't repeat the utility prefix: `--color-canvas`, not `--color-bg-canvas`.
- Suffixes: `-subtle` (tinted background), `-line` (border), `-solid` (strong fill), `-fg` (text).
- Don't reuse Tailwind palette names (`stone`, `amber`, `rose`, `slate`) for custom primitives.
- Number primitives from 50 (lightest) to 950 (darkest).
- Custom classes use `@utility`, kebab-case, with no project prefix.

## Starter `src/styles/global.css`

The values are placeholders. Keep the project's own palette.

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-sand-50: oklch(0.98 0.006 85);
  --color-sand-200: oklch(0.91 0.015 85);
  --color-sand-900: oklch(0.23 0.012 85);
  --color-sage-500: oklch(0.62 0.07 150);

  --radius-card: 0.75rem;
  --shadow-card: 0 1px 3px rgb(0 0 0 / 0.08);
}

:root {
  --canvas: var(--color-sand-50);
  --surface: white;
  --fg: var(--color-sand-900);
  --fg-muted: oklch(0.5 0.012 85);
  --line: var(--color-sand-200);
  --accent-solid: var(--color-sage-500);
}

.dark {
  --canvas: var(--color-sand-900);
  --surface: oklch(0.28 0.012 85);
  --fg: var(--color-sand-50);
  --fg-muted: oklch(0.72 0.012 85);
  --line: oklch(0.38 0.012 85);
}

@theme inline {
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-fg: var(--fg);
  --color-fg-muted: var(--fg-muted);
  --color-line: var(--line);
  --color-accent-solid: var(--accent-solid);
}

body {
  position: relative;
  background-color: var(--canvas);
  color: var(--fg);
}
```

## Class Best Practices

- **ALWAYS** write complete class names. Map variants to full strings; never build them like `` `bg-${tone}-solid` ``.
- **ALWAYS** merge conditional classes with `cn()`, and use `cva` for variants (see `cva-and-layout.md`).
- **ALWAYS** design mobile first, then add `sm:`, `md:`, `lg:`.
- Prefer scale values (`p-4`) over arbitrary ones (`p-[17px]`).
- Prefer `gap-*` over `space-*`, and `size-*` when width equals height.
- Keep visible keyboard focus with `focus-visible:` styles.
- Add `motion-reduce:` variants to noticeable animation.
- Avoid `!important` and `@apply`. Extract a component before extracting a class.
