# UI Stack (Icons, Base UI, CVA & Layout)

## 1. Icons (Hugeicons + Simple Icons)

- Use `@hugeicons/react` and `@hugeicons/core-free-icons` for UI icons.
- Do **not** install or use `lucide-react`.
- Use `simple-icons` when brand icons are needed.

### Install

```bash
pnpm add @hugeicons/react @hugeicons/core-free-icons
pnpm add simple-icons
```

### Wrapper (`src/components/ui/icon.tsx`)

```tsx
import { HugeiconsIcon } from "@hugeicons/react";
import type * as React from "react";

export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"];

type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
  icon: IconType;
};

export function Icon({
  size = 18,
  strokeWidth = 1.5,
  absoluteStrokeWidth = true,
  "aria-hidden": ariaHidden,
  role,
  ...props
}: IconProps) {
  const hasAccessibleName = Boolean(
    props["aria-label"] || props["aria-labelledby"],
  );

  return (
    <HugeiconsIcon
      size={size}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth={absoluteStrokeWidth}
      color="currentColor"
      aria-hidden={ariaHidden ?? (hasAccessibleName ? undefined : true)}
      role={role ?? (hasAccessibleName ? "img" : undefined)}
      {...props}
    />
  );
}
```

### Usage

```tsx
import { Home01Icon } from "@hugeicons/core-free-icons";
import { siGithub } from "simple-icons";

import { Icon } from "@/components/ui/icon";

<Icon icon={Home01Icon} />;
```

## 2. UI Primitives (`@base-ui/react`)

- Use `@base-ui/react` for accessible, unstyled UI primitives.
- For component and handbook doc links, read `references/base-ui-docs.md`.
- Base UI Tailwind examples target Tailwind CSS v4; if `package.json` uses Tailwind v3, convert unsupported v4 utilities to v3 equivalents.

```bash
pnpm add @base-ui/react
```

## 3. Variant Styling (`class-variance-authority`)

- Use `class-variance-authority` (`cva`) to manage conditional component variants cleanly.

```bash
pnpm add class-variance-authority
```

## 4. Layout Container (`src/components/max-width-wrapper.tsx`)

Use `MaxWidthWrapper` to keep page layouts consistent across routes:

```tsx
import type * as React from "react";

import { cn } from "@/lib/utils";

export function MaxWidthWrapper({
  children,
  className,
  ...rest
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto max-w-screen-2xl px-4", className)} {...rest}>
      {children}
    </div>
  );
}
```