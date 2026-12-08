# Zustand State Management Patterns

Install Zustand:

```bash
pnpm add zustand
```

## Core Internals

- `set()` updates store state **synchronously**; `get()` / `getState()` immediately reflects the new value.
- React component re-renders are **batched asynchronously**.
- After any `await` or inside callbacks/timers, always read fresh state with `get()` (in stores) or `useStore.getState()` (in components) to avoid stale closures.

## Async Actions

Always make async store actions `async` so callers can `await` them, and re-check state with `get()` after `await`:

```ts
const useStore = create((set, get) => ({
  loading: false,
  data: null,
  error: null as string | null,

  fetchData: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const data = await api.fetch(id);
      if (get().loading) {
        set({ data, loading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
        loading: false,
      });
    }
  },
}));
```

## Selector Stability

Never return a freshly created object from a selector without shallow comparison.

```ts
// Good: atomic selectors
const name = useStore((s) => s.name);
const count = useStore((s) => s.count);

// Good (Zustand 5.x): useShallow
import { useShallow } from "zustand/react/shallow";

const { name, count } = useStore(
  useShallow((s) => ({ name: s.name, count: s.count })),
);
```

## Derived State

Compute derived values in selectors (or `useMemo` for expensive work) instead of storing duplicated totals/flags in state:

```ts
const totalItems = useStore((s) => s.items.length);
```

## Middleware & Subscriptions

- **Side effects outside React:** Wrap store with `subscribeWithSelector` from `zustand/middleware`, then call `useStore.subscribe(selector, listener)`.
- **Persistence:** Use `persist` from `zustand/middleware` with `name` and `partialize` so only intended keys persist.
- **Debugging:** Wrap with `devtools` from `zustand/middleware` (`{ name: "MyStore" }`).

## Testing Stores

Expose an `_reset: () => set(initialState)` helper and call `useStore.getState()._reset()` inside `beforeEach`.

## Common Pitfalls

| Pitfall | Fix |
| --- | --- |
| Stale closure after `await` | Read via `get()` or `useStore.getState()` after every `await` |
| Selector triggers infinite/extra renders | Use atomic selectors or `useShallow` (Zustand 5.x) |
| Action cannot be awaited | Mark action `async` and return the promise |
| Component shows old value right after `set()` | React batches renders; use `getState()` for immediate reads |
| Upgrading from Zustand 4.x to 5.x | Switch `zustand/shallow` → `useShallow` from `zustand/react/shallow` |