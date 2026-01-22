import { createContext, useContext, useState, createElement, type ReactNode } from "react";
import type { StoreApi } from "zustand/vanilla";
import { useStore } from "zustand";

export function createScopedStore<TState>(
  createStoreFn: () => StoreApi<TState>,
  hookName: string,
) {
  const StoreContext = createContext<StoreApi<TState> | null>(null);

  function Provider({ children }: { children: ReactNode }) {
    const [store] = useState(createStoreFn);
    return createElement(StoreContext.Provider, { value: store, children });
  }

  function useScopedStore<U>(selector: (state: TState) => U) {
    const store = useContext(StoreContext);

    if (store === null) {
      throw new Error(`${hookName} must be used within its Provider`);
    }

    return useStore(store, selector);
  }

  return { Provider, useScopedStore };
}

