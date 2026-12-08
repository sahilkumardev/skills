# Client State Management (`zustand`)

Predictable, strictly typed client state management for Next.js App Router using Zustand v5.

## Rules

- **ALWAYS** use Zustand for shared client-side UI, workspace, or interactive session state—never reach for Redux or deep React Context trees for frequently updating state.
- **NEVER** duplicate server-fetched data or URL-driven filters (search, pagination, tabs) in Zustand when Server Components or URL `searchParams` are the source of truth.
- **ALWAYS** place store files in `src/stores/<domain>-store.ts` and consume them only inside `"use client"` components.
- **ALWAYS** explicitly type stores with an interface (`create<MyStore>()((set, get) => ...)`)—untyped `[]` or `null` initial values infer `never[]` or `null` under strict TypeScript.
- **ALWAYS** use `get()` (inside actions) or `useStore.getState()` (inside callbacks/effects) after any `await` to avoid stale closures.
- **ALWAYS** select atomic slices or wrap multi-field object selectors in `useShallow` from `zustand/react/shallow` (Zustand v5).
- **NEVER** store derived values (e.g., `totalItems`) in state when they can be computed in a selector or `useMemo`.
- **NEVER** render `persist`-backed state directly in initial SSR markup without guarding hydration—doing so causes Next.js hydration mismatches.

## Setup Process

### 1. Install Zustand

```bash
pnpm add zustand
```

### 2. Create a Store in `src/stores/`

Separate state fields from actions so resetting state in tests or logout flows is one line:

```ts
// src/stores/counter-store.ts
import { create } from "zustand";

interface CounterState {
  count: number;
}

interface CounterActions {
  increment: () => void;
  reset: () => void;
}

type CounterStore = CounterState & CounterActions;

const initialState: CounterState = {
  count: 0,
};

export const useCounterStore = create<CounterStore>()((set) => ({
  ...initialState,
  increment: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set(initialState),
}));
```

## Core Patterns

### 1. `set()` Is Synchronous, React Renders Are Batched

`set()` mutates store state immediately-`get()` and `getState()` reflect the new value on the very next line—while React components re-render asynchronously on the next batched commit.

```ts
increment: () => {
  set((state) => ({ count: state.count + 1 }));
  // Immediate store read reflects the new value:
  const latest = get().count;
  // React components see `latest` on the next render cycle.
  return latest;
},
```

### 2. `get()` / `getState()` Escapes Stale Closures

Callbacks and async functions capture render-time state. Always read live state via `get()` or `useStore.getState()` after any `await` or timer.

```ts
// Inside a store action
saveEntry: async (id: string, value: number) => {
  await persistToApi(id, value);
  // Read fresh state after await—never trust pre-await variables
  const currentEntries = get().entries;
  set({ entries: { ...currentEntries, [id]: value } });
},
```

```tsx
// Inside a Client Component
"use client";

import { useWorkspaceStore } from "@/stores/workspace-store";

export function SaveButton() {
  const handleSave = async () => {
    await delay(500);
    // Avoids stale render-captured state
    const latestDraft = useWorkspaceStore.getState().draft;
    await submitDraft(latestDraft);
  };

  return (
    <button type="button" onClick={handleSave}>
      Save
    </button>
  );
}
```

### 3. Async Actions with Strict Error Handling & Race Guards

Always declare async store actions with `async/await` so callers can await them, narrow `unknown` errors safely, and guard against stale responses when rapid requests overlap:

```ts
// src/stores/item-store.ts
import { create } from "zustand";

interface Item {
  id: string;
  title: string;
}

interface ItemState {
  item: Item | null;
  loading: boolean;
  error: string | null;
  activeRequestId: number;
}

interface ItemActions {
  fetchItem: (id: string) => Promise<void>;
  reset: () => void;
}

type ItemStore = ItemState & ItemActions;

const initialState: ItemState = {
  item: null,
  loading: false,
  error: null,
  activeRequestId: 0,
};

export const useItemStore = create<ItemStore>()((set, get) => ({
  ...initialState,

  fetchItem: async (id) => {
    const requestId = get().activeRequestId + 1;
    set({ loading: true, error: null, activeRequestId: requestId });

    try {
      const response = await fetch(`/api/items/${id}`);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const item = (await response.json()) as Item;

      // Ignore out-of-order responses from superseded requests
      if (get().activeRequestId === requestId) {
        set({ item, loading: false });
      }
    } catch (error: unknown) {
      if (get().activeRequestId === requestId) {
        const message =
          error instanceof Error ? error.message : "Failed to load item";
        set({ error: message, loading: false });
      }
    }
  },

  reset: () => set(initialState),
}));
```

### 4. Selector Stability (Zustand v5)

Returning a new object literal from a selector causes infinite re-renders in Zustand v5 (`useSyncExternalStore` requires referential stability). Use atomic selectors or `useShallow`:

```tsx
"use client";

import { useShallow } from "zustand/react/shallow";

import { useUserStore } from "@/stores/user-store";

// Preferred: atomic selectors
const name = useUserStore((state) => state.name);
const count = useUserStore((state) => state.count);

// Multiple fields: wrap in `useShallow`
const { name, count } = useUserStore(
  useShallow((state) => ({
    name: state.name,
    count: state.count,
  })),
);
```

### 5. Derived State

Compute derived values in selectors (for primitives) or `useMemo` (for arrays/objects or heavy work)—never store duplicate derived fields that can drift out of sync:

```tsx
// Primitive derived value directly in selector
const totalItems = useCartStore((state) => state.items.length);

// Object/array derivation memoized outside the selector
const items = useCartStore((state) => state.items);
const activeItems = useMemo(() => items.filter((item) => item.active), [items]);
```

### 6. Subscriptions Outside React (`subscribeWithSelector`)

Use `subscribeWithSelector` when reacting to specific slice changes outside components (analytics, debounced sync, audio, non-React canvas engines):

```ts
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface SyncStore {
  dirty: boolean;
  markDirty: () => void;
}

export const useSyncStore = create<SyncStore>()(
  subscribeWithSelector((set) => ({
    dirty: false,
    markDirty: () => set({ dirty: true }),
  })),
);

// Always clean up returned unsubscribe handle in effects or teardown hooks
const unsubscribe = useSyncStore.subscribe(
  (state) => state.dirty,
  (dirty, prevDirty) => {
    if (dirty && !prevDirty) {
      scheduleBackgroundFlush();
    }
  },
);
```

### 7. Middleware (`persist` & `devtools`)

Use the curried `create<Store>()(...)` form whenever wrapping with middleware. Keep `partialize` explicit so transient flags (`loading`, `error`) are never written to `localStorage`:

```ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface PreferencesStore {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const usePreferencesStore = create<PreferencesStore>()(
  devtools(
    persist(
      (set) => ({
        sidebarCollapsed: false,
        setSidebarCollapsed: (collapsed) =>
          set({ sidebarCollapsed: collapsed }, false, "preferences/setSidebar"),
      }),
      {
        name: "app-preferences",
        partialize: (state) => ({ sidebarCollapsed: state.sidebarCollapsed }),
      },
    ),
    {
      name: "PreferencesStore",
      enabled: process.env.NODE_ENV === "development",
    },
  ),
);
```

### 8. Testing Stores

Reset store state in `beforeEach` via `initialState` so tests never leak state across cases:

```ts
import { beforeEach, describe, expect, it } from "vitest";

import { useCounterStore } from "@/stores/counter-store";

describe("useCounterStore", () => {
  beforeEach(() => {
    useCounterStore.getState().reset();
  });

  it("increments count synchronously", () => {
    useCounterStore.getState().increment();
    expect(useCounterStore.getState().count).toBe(1);
  });
});
```

## Common Pitfalls

| Pitfall                                                                        | Fix                                                                                                                              |
| :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| Object selector without `useShallow` (`useStore((s) => ({ a: s.a, b: s.b }))`) | Triggers infinite re-render loops in Zustand v5—use atomic selectors or `useShallow` from `zustand/react/shallow`                |
| Stale state read after `await`                                                 | Read via `get()` inside store actions or `useStore.getState()` inside async handlers                                             |
| Reading/mutating a module-level store inside Server Components                 | Restrict Zustand stores to `"use client"` components; pass server data as props                                                  |
| Hydration mismatch with `persist` middleware                                   | `localStorage` differs from SSR defaults—guard persisted UI with a hydrated flag (`onRehydrateStorage`) or `skipHydration: true` |
| Untyped `create((set) => ({ items: [] }))`                                     | Always pass an explicit interface with `create<MyStore>()(...)` for strict TypeScript                                            |
| Out-of-order async responses overwriting newer state                           | Track a monotonically increasing `activeRequestId` (or `AbortController`) before `await` and verify before calling `set()`       |
| Missing `devtools` production guard                                            | Pass `enabled: process.env.NODE_ENV === "development"` (or omit `devtools` in production)                                        |
