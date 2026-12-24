# Effect Atom state

Effect Atom owns shared client state and server data in React apps using `@effect/atom-react`. React renders results and dispatches actions; workflows, optimistic updates, and cross-query invalidation live in Effect; view-local state stays in React. Preserve existing runtime and registry ownership.

## Read for the changed boundary

- API clients, queries, or mutations: [client state](effect-atom-client.md).
- Multi-step actions, optimistic updates, or Promise dispatch: [workflows](effect-atom-workflows.md).
- Registry scope, atom identity, retention, freshness, polling, or cancellation: [lifecycle](effect-atom-lifecycle.md).
- TanStack Start loaders, SSR, hydration, or server functions: [TanStack Start](tanstack-start.md).
- Regression tests when warranted: [testing](effect-atom-testing.md).

## Ownership constraints

- **Derive clients from the shared HTTP contract.** Update contracts and handlers with [HTTP APIs](../api/index.md) when in scope.
- **Share one `Reactivity` instance for cross-query invalidation.** Declare invalidation as mutation reactivity keys.
- **Compose multi-step actions in workflow atoms.** Return Promise-mode dispatch bare to components expecting a Promise; keep success, failure, and sequencing in Effect.
- **Co-locate optimistic state with its writing workflow** (keyed by entity where needed). Keep controlled inputs and view-local toggles in React.
- **Reuse the app's state layer.** Do not add another query or shared-state library for a single component.
