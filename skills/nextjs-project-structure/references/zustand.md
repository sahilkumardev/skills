# Client State (`zustand`)

Placement and setup rules for Zustand v5, plus the patterns that prevent bugs.

## Rules

- **ALWAYS** use Zustand for shared, frequently changing client state.
- **NEVER** copy server data or URL filters (search, page, tab) into a store.
- **ALWAYS** keep a single-feature store in `src/features/<feature>/stores/`. Move it to `src/stores/` when a second feature imports it.
- **ALWAYS** name files `<domain>-store.ts` and type them with `create<Store>()(...)`.
- **NEVER** read or write a store in a Server Component.
- **ALWAYS** select single fields, or use `useShallow` for object selectors.
- **NEVER** store values you can derive.

## Setup

```bash
pnpm add zustand
```

## Selectors

```tsx
const name = useUserStore((state) => state.name);

const profile = useUserStore(
  useShallow((state) => ({ name: state.name, role: state.role })),
);
```

`useShallow` comes from `zustand/react/shallow`. Without it, a new object on each call causes a render loop.

## Async Actions

Read with `get()` after `await`, and ignore superseded responses. `reset` must advance the request id, never rewind it.

```ts
// src/stores/item-store.ts
import { create } from "zustand";

interface Item {
  id: string;
  title: string;
}

interface ItemStore {
  item: Item | null;
  loading: boolean;
  error: string | null;
  requestId: number;
  fetchItem: (id: string) => Promise<void>;
  reset: () => void;
}

const initialState = { item: null, loading: false, error: null };

export const useItemStore = create<ItemStore>()((set, get) => ({
  ...initialState,
  requestId: 0,

  fetchItem: async (id) => {
    const requestId = get().requestId + 1;
    set({ loading: true, error: null, requestId });

    try {
      const response = await fetch(`/api/items/${id}`);
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const item = (await response.json()) as Item;
      if (get().requestId === requestId) {
        set({ item, loading: false });
      }
    } catch (error: unknown) {
      if (get().requestId === requestId) {
        const message = error instanceof Error ? error.message : "Load failed";
        set({ error: message, loading: false });
      }
    }
  },

  reset: () =>
    set((state) => ({ ...initialState, requestId: state.requestId + 1 })),
}));
```

## Persisted State

Persist only what is needed, and render it only after hydration.

```ts
// src/stores/preferences-store.ts
import { env } from "@env";
import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface PreferencesStore {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const usePreferencesStore = create<PreferencesStore>()(
  devtools(
    persist(
      (set) => ({
        collapsed: false,
        setCollapsed: (collapsed) => set({ collapsed }),
      }),
      {
        name: "app-preferences",
        partialize: (state) => ({ collapsed: state.collapsed }),
      },
    ),
    { enabled: env.NODE_ENV === "development" },
  ),
);

export function usePreferencesHydrated() {
  return useSyncExternalStore(
    (onChange) => usePreferencesStore.persist.onFinishHydration(onChange),
    () => usePreferencesStore.persist.hasHydrated(),
    () => false,
  );
}
```

## Stores Seeded With Server Data

A module-level store is shared across server renders. When initial values come from the server, create one store per provider instead.

```tsx
// src/stores/cart-store-provider.tsx
"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import { createStore, useStore } from "zustand";

interface CartStore {
  ids: string[];
  add: (id: string) => void;
}

function createCartStore(ids: string[]) {
  return createStore<CartStore>()((set) => ({
    ids,
    add: (id) => set((state) => ({ ids: [...state.ids, id] })),
  }));
}

const CartContext = createContext<ReturnType<typeof createCartStore> | null>(
  null,
);

export function CartStoreProvider({
  initialIds,
  children,
}: {
  initialIds: string[];
  children: ReactNode;
}) {
  const [store] = useState(() => createCartStore(initialIds));
  return <CartContext value={store}>{children}</CartContext>;
}

export function useCartStore<T>(selector: (state: CartStore) => T) {
  const store = useContext(CartContext);
  if (!store) {
    throw new Error("useCartStore must be used inside CartStoreProvider");
  }
  return useStore(store, selector);
}
```
