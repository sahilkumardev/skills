# Styling & Tailwind CSS Tokens (`src/styles/global.css`)

## Core Rules

- Define all theme tokens inside `@theme` in `src/styles/global.css`. Keep `@theme` **without** `inline` so `.dark` overrides swap at runtime.
- Apply tokens via utility classes in `className`: `bg-surface`, `text-fg-muted`, `border-line`, `rounded-card`, `shadow-card`.
- Never use `style={{ ... }}` for colors, shadows, or radii.
- Never put raw hex or `oklch(...)` values in components.
- Never write arbitrary CSS variable utilities like `bg-[var(--color-x)]`.
- Components must use **semantic tokens only**. Reference primitive scales (e.g., `sand-100`, `sage-500`) only inside `src/styles/global.css`.
- For dark mode, override semantic tokens under `.dark`. Do **not** write `dark:` color utilities in components.

## Token Naming

- Use lowercase kebab-case: `--color-<role>[-<variant>]`.
- Do not repeat the utility prefix in the token name:
  - Good: `--color-canvas` → `bg-canvas`
  - Bad: `--color-bg-canvas` → `bg-bg-canvas`
- Use consistent suffixes across accents, statuses, and pillars:
  - `-subtle` — tinted background
  - `-line` — border
  - `-solid` — strong fill
  - `-fg` — text
- Do not reuse Tailwind built-in palette names (`stone`, `amber`, `rose`, `slate`) for custom primitives.
- Number primitive steps in lightness order: `50` (lightest) to `950` (darkest).
- Register shadows and radii in `@theme` (`--shadow-card`, `--radius-card`) so utilities like `shadow-card` and `rounded-card` are generated.
- Define custom classes with `@utility` using plain kebab-case names with no project prefix.