# Component Variants (`cva`) & Layout Wrapper

Standardizes prop-driven Tailwind variants with `class-variance-authority` and consistent page-width containment with `MaxWidthWrapper`.

## Rules

- **ALWAYS** use `class-variance-authority` (`cva`) for components with multiple visual variants or sizes (`Button`, `Badge`, `Alert`, `Card`, `Input`).
- **ALWAYS** wrap the `cva` output with `cn()` from `@/lib/utils` (`cn(buttonVariants({ variant, size }), className)`) so caller-supplied classes resolve Tailwind conflicts cleanly.
- **ALWAYS** export both the component and its `*Variants` function (plus `VariantProps`) so sibling elements like Next.js `<Link>` can reuse the exact same styles.
- **NEVER** use `cva` for simple one-off conditional classes—use `cn("base", isActive && "bg-muted", className)` directly.
- **ALWAYS** use `MaxWidthWrapper` from `@/components/max-width-wrapper` to constrain top-level page sections, headers, and footers instead of repeating `mx-auto max-w-... px-...` across files.

## Setup Process

### 1. Install `class-variance-authority`

```bash
pnpm add class-variance-authority
```

### 2. Create `src/components/max-width-wrapper.tsx`

Uses `React.ComponentProps<"div">` so standard HTML attributes (`id`, `role`, `data-*`, `aria-*`) type-check cleanly under strict TypeScript, and includes `w-full` so it never collapses inside flex containers:

```tsx
// src/components/max-width-wrapper.tsx
import type * as React from "react";

import { cn } from "@/lib/utils";

type MaxWidthWrapperProps = React.ComponentProps<"div">;

export function MaxWidthWrapper({
  children,
  className,
  ...props
}: MaxWidthWrapperProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-screen-2xl px-4 sm:px-6", className)}
      {...props}
    >
      {children}
    </div>
  );
}
```

## Usage Examples

### Variant Component with `cva` + `cn`

```tsx
// src/components/ui/button.tsx
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-foreground text-background hover:bg-foreground/90",
        secondary: "bg-muted text-foreground hover:bg-muted/80",
        outline: "border bg-background hover:bg-muted",
        ghost: "hover:bg-muted",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 text-sm",
        lg: "h-10 px-5 text-sm",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
```

### Reusing Variants on `<Link>`

```tsx
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function DocsLink() {
  return (
    <Link href="/docs" variant="outline" size="sm" className={buttonVariants({ variant: "outline", size: "sm" })}>
      Read Docs
    </Link>
  );
}
```

### Page Section with `MaxWidthWrapper`

Keep full-bleed backgrounds or borders on the outer `<section>` and place `MaxWidthWrapper` inside to constrain content width:

```tsx
import { MaxWidthWrapper } from "@/components/max-width-wrapper";

export function HeroSection() {
  return (
    <section className="border-b bg-background py-16">
      <MaxWidthWrapper className="flex flex-col gap-6">
        <h1 className="text-3xl font-semibold">Build faster</h1>
      </MaxWidthWrapper>
    </section>
  );
}
```

## Common Pitfalls

- **Passing `className` only inside `cva` without `cn()`:** `cva` concatenates strings without Tailwind conflict resolution—`buttonVariants({ size: "lg", className: "px-2" })` keeps both `px-5` and `px-2`. Always pass through `cn(buttonVariants({ variant, size }), className)`.
- **Nesting `MaxWidthWrapper` inside `MaxWidthWrapper`:** Doubles horizontal padding (`px-4` + `px-4`) and misaligns grids. Apply it once per horizontal band.
- **Omitting `w-full` on `MaxWidthWrapper`:** Inside a `flex flex-col items-center` parent, a container without `w-full` shrinks to fit its content instead of spanning up to `max-w-screen-2xl`.
- **Typing `...rest` with a narrow prop object:** Always extend `React.ComponentProps<"div">` (or `"button"`) so forwarding `...props` does not fail strict TypeScript checks.
