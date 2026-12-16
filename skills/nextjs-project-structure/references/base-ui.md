# UI Primitives (`@base-ui/react`)

Setup and placement rules. Base UI is unstyled; style it with Tailwind.

## Rules

- **ALWAYS** build interactive primitives (dialog, menu, select, tooltip) on `@base-ui/react`.
- **ALWAYS** put styled wrappers in `src/components/ui/<name>.tsx`; features import those.
- **ALWAYS** import by subpath: `@base-ui/react/dialog`.
- **ALWAYS** compose with the `render` prop. Base UI has no `asChild`.
- **NEVER** render a link through `Button` (see `cva-and-layout.md`).
- **ALWAYS** read the component's docs before using it. Don't guess part or prop names.
- Examples assume Tailwind v4. On v3, convert unsupported classes.

## Setup

```bash
pnpm add @base-ui/react
```

Popups render in portals. Isolate the app root so they stack above the page:

```tsx
// src/app/layout.tsx (inside <body>)
<div className="isolate">{children}</div>
```

For backdrops on iOS 26+ Safari, add to `src/styles/global.css`:

```css
body {
  position: relative;
}
```

## Composition

```tsx
<Menu.Trigger render={<Button variant="outline" />}>Options</Menu.Trigger>
```

A custom component passed to `render` must forward all props and `ref` to its DOM node.

## Styling and Forms

- Style states with data attributes, for example `data-disabled:opacity-50`. Each component's docs list its attributes.
- With `@tanstack/react-form`, connect Base UI controls via `<form.Field>` and `Field.Root` (see `forms.md`).

## Docs Lookup

Read the copy shipped with the installed version first:

```text
node_modules/@base-ui/react/docs/react/
├── components/<name>.md   # dialog.md, select.md, ...
├── handbook/<topic>.md    # styling, animation, composition, customization, forms, typescript
└── utils/<name>.md        # use-render, merge-props, ...
```

If it is missing, use `https://base-ui.com/react/components/<name>.md` (same pattern for `handbook` and `utils`).
