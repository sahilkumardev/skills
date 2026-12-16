# JSDoc Comments

Editors show `/** */` comments on hover. This project is TypeScript, so use them to add meaning, not types.

For when to use JSDoc and when to use `//`, see `naming-and-comments.md`.

## When to write one

- **Always:** each env variable (see `env.md`).
- **When the name and types aren't enough:** exported functions, hooks, components, types, and server actions. Say what a caller can't see: units, side effects, errors, limits.
- **Never:** to repeat the name, or on obvious private code.

## Syntax

- Start with exactly `/**`. `/*` and `//` comments don't show on hover.
- Place it directly above the thing it documents.
- One line if it fits. Otherwise a short summary first, then tags.
- **NEVER** add types in tags (`{string}`). TypeScript already has them.

## Tags

| Tag            | Use for                                 |
| :------------- | :-------------------------------------- |
| `@param`       | A parameter whose meaning isn't obvious |
| `@returns`     | What the result means, such as `null`   |
| `@throws`      | When it throws                          |
| `@example`     | A call that is easy to get wrong        |
| `@deprecated`  | What to use instead                     |
| `@see`         | A related link or symbol                |
| `{@link Name}` | An inline link to a symbol              |

Add only the tags that tell the reader something new.

## Examples

```ts
// Bad: repeats the name and the types
/** Formats the price. @param amount - The amount. @returns The string. */

// Good
/**
 * Formats a price for display in Indian rupees.
 *
 * @param paise - Amount in paise, not rupees.
 * @example formatPrice(49900) // "₹499.00"
 */
export function formatPrice(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(paise / 100);
}
```

Fields of a type or props interface show on hover too:

```ts
interface UploadProps {
  /** Largest allowed file, in bytes. */
  maxSize: number;
  /** @deprecated Use `onComplete`. */
  onDone?: () => void;
  onComplete: (url: string) => void;
}
```

## Notes

- Use `//` inside a function body to explain why a line is there.
- Update or delete the comment when the code changes.
- The `jsdoc` command-line tool isn't needed here. Don't install it unless the user asks for generated docs.
