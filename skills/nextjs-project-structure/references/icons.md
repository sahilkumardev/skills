# Icons (`@hugeicons/react` & `simple-icons`)

Standardized UI and brand icon setup for Next.js App Router projects using `@hugeicons/core-free-icons` for interface icons and `simple-icons` for third-party brand logos.

## Rules

- **ALWAYS** use `@hugeicons/core-free-icons` rendered through `<Icon />` from `@/components/ui/icon` for all UI icons.
- **ALWAYS** use `simple-icons` rendered through `<BrandIcon />` from `@/components/ui/brand-icon` for third-party brand and social logos (GitHub, X, Google, Discord, etc.).
- **NEVER** install or import `lucide-react` or other icon packs (`react-icons`, `heroicons`, `@tabler/icons-react`). If `shadcn` adds `lucide-react` imports inside generated components, replace them with `<Icon />` and remove `lucide-react`.
- **NEVER** import `HugeiconsIcon` directly inside pages or feature components—always go through `@/components/ui/icon` so default sizing, stroke width, and accessibility stay consistent.
- **NEVER** use namespace imports with `simple-icons` (`import * as si from "simple-icons"`). Always use named imports (`import { siGithub } from "simple-icons"`) to preserve tree-shaking.
- **ALWAYS** provide an `aria-label` on the parent `<button>` / `<a>` for icon-only controls, or pass `aria-label` to `<Icon />` / `<BrandIcon />` when an icon conveys standalone meaning without visible text.

## Library Selection

| Use Case                                 | Library                      | Wrapper                      | Default Rendering                                                                          |
| :--------------------------------------- | :--------------------------- | :--------------------------- | :----------------------------------------------------------------------------------------- |
| UI actions, navigation, status, forms    | `@hugeicons/core-free-icons` | `@/components/ui/icon`       | Stroke-based, `size={18}`, `strokeWidth={1.5}`, `currentColor`                             |
| Brand & social logos (GitHub, X, Stripe) | `simple-icons`               | `@/components/ui/brand-icon` | Fill-based (`24x24`), `size={18}`, `currentColor` (or official brand hex via `brandColor`) |
| Product logo / custom brand mark         | Project SVG component        | `src/components/ui/logo.tsx` | Custom SVG owned by the project                                                            |

## Setup Process

### 1. Install Hugeicons

```bash
pnpm add @hugeicons/react @hugeicons/core-free-icons
```

### 2. Create `src/components/ui/icon.tsx`

Wraps `HugeiconsIcon` with consistent defaults (`size = 18`, `strokeWidth = 1.5`, `absoluteStrokeWidth = true`) and automatic `aria-hidden` / `role="img"` handling:

```tsx
// src/components/ui/icon.tsx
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

### 3. Install Simple Icons (When Brand Logos Are Needed)

```bash
pnpm add simple-icons
```

### 4. Create `src/components/ui/brand-icon.tsx`

Mirrors `Icon` ergonomics for `simple-icons`, defaulting to `currentColor` with an optional `brandColor` flag to apply the brand's official hex color. Uses separate decorative and accessible branches so Biome's `noSvgWithoutTitle` lint rule passes without suppressions:

```tsx
// src/components/ui/brand-icon.tsx
import type * as React from "react";
import type { SimpleIcon } from "simple-icons";

export type { SimpleIcon };

type BrandIconProps = Omit<
  React.SVGProps<SVGSVGElement>,
  "children" | "fill" | "viewBox"
> & {
  icon: SimpleIcon;
  size?: number | string;
  /** Apply the official Simple Icons brand hex instead of `currentColor`. */
  brandColor?: boolean;
};

export function BrandIcon({
  icon,
  size = 18,
  brandColor = false,
  color,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-hidden": ariaHidden,
  role,
  ...props
}: BrandIconProps) {
  const fillColor = color ?? (brandColor ? `#${icon.hex}` : "currentColor");
  const hasAccessibleName = Boolean(ariaLabel || ariaLabelledBy);

  if (!hasAccessibleName && ariaHidden !== false) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fillColor}
        aria-hidden="true"
        {...props}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fillColor}
      role={role ?? "img"}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-hidden={ariaHidden}
      {...props}
    >
      <title>{ariaLabel ?? icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
}
```

## Usage Examples

### UI Icons (`@/components/ui/icon`)

```tsx
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/ui/icon";

export function Actions() {
  return (
    <div className="flex items-center gap-2">
      {/* Decorative icon paired with visible text (automatically aria-hidden) */}
      <button type="button" className="inline-flex items-center gap-1.5">
        Continue
        <Icon icon={ArrowRight01Icon} size={16} />
      </button>

      {/* Icon-only button: label goes on the button */}
      <button type="button" aria-label="Search">
        <Icon icon={Search01Icon} />
      </button>
    </div>
  );
}
```

### Brand Icons (`@/components/ui/brand-icon`)

```tsx
import { siGithub, siX } from "simple-icons";

import { BrandIcon } from "@/components/ui/brand-icon";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {/* Inherits parent text color */}
      <a
        href="[https://github.com/example](https://github.com/example)"
        aria-label="GitHub"
      >
        <BrandIcon icon={siGithub} />
      </a>

      {/* Uses official brand hex color */}
      <a href="[https://x.com/example](https://x.com/example)" aria-label="X">
        <BrandIcon brandColor icon={siX} size={16} />
      </a>
    </div>
  );
}
```

### Typing Icon Props in Reusable Components

Exported `IconType` and `SimpleIcon` let navigation configs and reusable components stay strictly typed:

```tsx
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
import { siDiscord, siGithub } from "simple-icons";

import { BrandIcon, type SimpleIcon } from "@/components/ui/brand-icon";
import { Icon, type IconType } from "@/components/ui/icon";

interface NavItem {
  label: string;
  href: string;
  icon: IconType;
}

interface SocialItem {
  label: string;
  href: string;
  icon: SimpleIcon;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home01Icon },
  { label: "Settings", href: "/settings", icon: Settings01Icon },
];

const socialItems: SocialItem[] = [
  {
    label: "GitHub",
    href: "[https://github.com](https://github.com)",
    icon: siGithub,
  },
  {
    label: "Discord",
    href: "[https://discord.com](https://discord.com)",
    icon: siDiscord,
  },
];
```

## Common Pitfalls

- **Rendering Hugeicons as JSX tags (`<Search01Icon />`):** `@hugeicons/core-free-icons` exports icon data objects, not React components. Always pass them via `<Icon icon={Search01Icon} />`.
- **Letting `shadcn` pull in `lucide-react`:** Newly added shadcn/ui primitives often import `ChevronDown`, `Check`, or `X` from `lucide-react`. Replace those imports with `@/components/ui/icon` and uninstall `lucide-react` if it was added to `package.json`.
- **Importing all of `simple-icons` (`import * as icons from "simple-icons"`):** Bundles thousands of SVG paths and inflates client JavaScript. Always import individual icons (`import { siGithub } from "simple-icons"`).
- **Biome `noSvgWithoutTitle` errors on custom SVGs:** `BrandIcon` avoids this by returning static `aria-hidden="true"` for decorative icons and rendering `<title>` only for accessible icons.
- **Using `brandColor` on dark surfaces with dark brands:** Brands like GitHub (`#181717`) or X (`#000000`) disappear on dark backgrounds when `brandColor` is enabled. Leave `brandColor={false}` (the default `currentColor`) unless contrast is verified.
