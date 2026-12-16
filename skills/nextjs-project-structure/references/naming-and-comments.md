# Naming & Comments

## Naming

Names should explain the code without a comment.

| Item                   | Convention                      | Example                    |
| :--------------------- | :------------------------------ | :------------------------- |
| Files and folders      | kebab-case                      | `invoice-table.tsx`        |
| Components and types   | PascalCase                      | `InvoiceTable`             |
| Variables              | camelCase noun                  | `unpaidInvoices`           |
| Functions              | verb + noun                     | `calculateInvoiceTotal`    |
| Booleans               | `is`, `has`, `can`, `should`    | `hasAccess`                |
| Event handlers         | `handle*`; callback props `on*` | `handleSubmit`, `onSelect` |
| Hooks                  | `use*`                          | `useInvoiceFilters`        |
| Fixed module constants | UPPER_SNAKE_CASE                | `MAX_UPLOAD_BYTES`         |

- **NEVER** use vague names (`data`, `temp`, `item2`, `doStuff`) when a specific one exists.
- **NEVER** abbreviate, except common terms (`id`, `url`, `db`, `props`, `ref`).
- Include units where they matter: `timeoutMs`, `priceInPaise`.

## Comments

Write no comment unless it is important. First try a better name or a small, well-named function.

### Choosing JSDoc or `//`

Decide by who needs the comment and where they will see it.

| Situation                                                                                       | Use                             |
| :---------------------------------------------------------------------------------------------- | :------------------------------ |
| A caller needs it: exports, hooks, components, server actions, type/props fields, env variables | JSDoc `/** */` (see `jsdoc.md`) |
| A maintainer needs it: why a line or block inside a function is written this way                | `//`                            |
| The name and types already say it                                                               | No comment                      |

- JSDoc says **what a caller can't see** (units, side effects, errors, limits). `//` says **why**.
- Never use `//` above an export to document it. It won't show on hover.
- Never use JSDoc on private or obvious code, or to repeat the name.

Use `//` only for a **why** that is not obvious:

- a non-obvious business rule
- a workaround for a library or browser bug, with a link
- a security or ordering constraint that someone could break by "cleaning up"

**NEVER** leave comments that restate the code, section banners, commented-out code, or file path headers. Path comments in these references only label the examples; don't copy them.

```ts
// Avoid
const d = 7; // trial days

// Prefer
const TRIAL_PERIOD_DAYS = 7;
```
