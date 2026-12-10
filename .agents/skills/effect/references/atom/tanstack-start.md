# TanStack Start integration

TanStack Start modules are isomorphic unless explicitly bounded. Pick one data-execution model before wiring Effect Atom.

## Client-only atom data

Use this model when identity or dependencies require browser globals:

1. Mount one `RegistryProvider` around the subtree whose client navigations share cache state.
2. Wrap browser-dependent atom consumers in `ClientOnly`.
3. Keep the runtime, `AtomHttpApi.Service`, query families, and mutations as client module singletons.
4. Render a useful server fallback; API fetching starts after hydration.

```tsx
import { RegistryProvider } from "@effect/atom-react";
import { ClientOnly, Outlet } from "@tanstack/react-router";

export function Root() {
  return (
    <RegistryProvider defaultIdleTTL={60_000}>
      <ClientOnly fallback={<AppSkeleton />}>
        <Outlet />
      </ClientOnly>
    </RegistryProvider>
  );
}
```

Read `localStorage`, `window`, and `document` only inside browser-only execution, since route modules can still import on the server.

## SSR or loader-owned data

- **Prefer existing loaders.** When TanStack loaders or server functions already own SSR data, pass loader data into client state or keep it loader-owned rather than maintaining two server caches per request.
- **Atom-owned SSR.** Create one registry per request with that request's identity and layers (module-scoped client definitions can still use the default registry-scoped factory). Assign decoded queries deterministic `serializationKey` values, await required queries before `Hydration.dehydrate(registry)`, and serialize only browser-safe values.
- **Browser hydration.** Keep one `RegistryProvider` and wrap consumers in `<HydrationBoundary state={state}>`. New identities hydrate during render and updates to existing ones apply after commit; query-level `staleTime` lets a fresh hydrated success satisfy the first read.

## Revalidate on focus

In Effect 4.2, `Atom.windowFocusSignal` returns zero on the server and tracks document visibility in the browser. Pass both `focusSignal: Atom.windowFocusSignal` and `revalidateOnFocus` to `Atom.swr`: `true` respects `staleTime`, while `"always"` forces a request on every focus signal.

## Separate API development

When TanStack Start and the Effect API run as separate local processes, proxy a stable prefix and WebSocket upgrades through the dev server:

```ts
export default defineConfig({
  plugins: [tanstackStart(), react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8787",
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
```

Keep the client base URL aligned with proxy and production routing. When credentials cross origins, configure CORS and cookie/header handling at the API edge and verify the deployed topology, not just the same-origin dev proxy.
