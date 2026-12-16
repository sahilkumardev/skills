# Variants (`cva`) & Layout Wrapper

## Rules

- **ALWAYS** use `cva` for components with several variants or sizes. For a one-off condition, use `cn()` alone.
- **ALWAYS** pass `cva` output through `cn()` with the caller's `className` last, so Tailwind conflicts resolve.
- **ALWAYS** export the `*Variants` function so links can share the style.
- **ALWAYS** use `MaxWidthWrapper` for page-width containment, once per horizontal band.
- **ALWAYS** build interactive parts on `@base-ui/react` (see `base-ui.md`).
- Document exports with JSDoc only where the name and types don't say enough (see `naming-and-comments.md`).

## Setup

```bash
pnpm add class-variance-authority @base-ui/react
```

`cn` is not a package. It is exported from `@/lib/utils` (see `lib.md`).

## Button

```tsx
// src/components/ui/button.tsx
import { Button as BaseButton } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Button styles. Also apply them to a `<Link>` that should look like a button. */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-colors data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-fg text-canvas hover:bg-fg/90",
        outline: "border border-line bg-surface text-fg hover:bg-canvas",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <BaseButton
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
```

## Link Styled as a Button

Keep link semantics. Style `<Link>` directly instead of rendering it through `Button`.

```tsx
<Link
  href="/docs"
  className={buttonVariants({ variant: "outline", size: "sm" })}
>
  Read Docs
</Link>
```

## Max Width Wrapper

```tsx
// src/components/max-width-wrapper.tsx
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Centers content and limits its width. Use it once per horizontal band. */
export function MaxWidthWrapper({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-screen-2xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}
```

Put full-width backgrounds and borders on the outer `<section>`, and the wrapper inside it.
