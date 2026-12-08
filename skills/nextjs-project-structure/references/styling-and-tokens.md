# Styling & Tokens (Tailwind v4)

## Rules

- **ALWAYS** define theme tokens in `@theme` in `src/styles/global.css`.
- **NEVER** use `@theme inline` for themed colors; `.dark` overrides must swap at runtime.
- **ALWAYS** use semantic utilities in components: `bg-surface`, `text-fg-muted`, `border-line`, `rounded-card`, `shadow-card`.
- **NEVER** use primitives (`sand-100`, `sage-500`) outside `global.css`.
- **NEVER** put hex or oklch values in components, use `style={{}}` for colors, shadows or radii, or write `bg-[var(--color-x)]`.
- **NEVER** write `dark:` color utilities. Override semantic tokens under `.dark`.

## Naming

- Pattern: `--color-<role>[-<variant>]` in kebab-case.
- Don't repeat the utility prefix: `--color-canvas`, not `--color-bg-canvas`.
- Suffixes: `-subtle` (tinted background), `-line` (border), `-solid` (strong fill), `-fg` (text).
- Don't reuse Tailwind palette names (`stone`, `amber`, `rose`, `slate`) for custom primitives.
- Number primitives from 50 (lightest) to 950 (darkest).
- Custom classes use `@utility`, kebab-case, with no project prefix.

## Starter `src/styles/global.css`

The values are placeholders. Keep the project's own palette.

```css
@import "tailwindcss";

@theme {
  --color-sand-50: oklch(0.98 0.006 85);
  --color-sand-200: oklch(0.91 0.015 85);
  --color-sand-900: oklch(0.23 0.012 85);
  --color-sage-500: oklch(0.62 0.07 150);

  --color-canvas: var(--color-sand-50);
  --color-surface: white;
  --color-fg: var(--color-sand-900);
  --color-fg-muted: oklch(0.5 0.012 85);
  --color-line: var(--color-sand-200);
  --color-accent-solid: var(--color-sage-500);

  --radius-card: 0.75rem;
  --shadow-card: 0 1px 3px rgb(0 0 0 / 0.08);
}

.dark {
  --color-canvas: var(--color-sand-900);
  --color-surface: oklch(0.28 0.012 85);
  --color-fg: var(--color-sand-50);
  --color-fg-muted: oklch(0.72 0.012 85);
  --color-line: oklch(0.38 0.012 85);
}

body {
  position: relative;
  background-color: var(--color-canvas);
  color: var(--color-fg);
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
