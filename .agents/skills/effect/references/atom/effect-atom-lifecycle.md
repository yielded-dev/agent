# Effect Atom lifecycle

Treat query atoms as shared read state and mutations as actions owned by an initiating UI or workflow. Choose registry scope, atom identity, retention, freshness, polling, and cancellation independently.

## Registry and runtime scope

- **Provider placement sets the cache boundary.** `RegistryProvider` creates its registry on first render (later option changes do not rebuild it) and schedules disposal after a short grace period on unmount; moving or keying the provider resets the cache. Mount one provider around the subtree sharing client state; nested or route-local providers create separate caches.
- **Registry vs runtime.** The registry stores nodes, values, subscriptions, idle timers, and finalizers; an Atom runtime supplies Effect services. Default `Atom.runtime` and custom `Atom.context()` each create a memo map per registry. Pass a concrete `Layer.MemoMap` via `Atom.context({ memoMap })` only when registries intentionally share service lifetimes.

## Stable identity and families

Export fixed queries directly and use `Atom.family` for parameterized resources. Prefer scalar resource IDs; for compound keys, immutable plain objects and arrays compare structurally in Effect 4.2. Calling a family with a stable primitive during render already returns the stable member, so extra `useMemo` adds nothing.

## Three independent clocks

| Control | Clock starts | Effect | It does not mean |
| --- | --- | --- | --- |
| Registry/default idle TTL or query `timeToLive` | When the atom becomes unused | Retain the cached node until idle eviction | The value remains fresh |
| `Atom.swr({ staleTime })` | At the latest success | Revalidate stale data on configured mount/focus signals while showing the prior success | The node survives unmount |
| `Atom.withRefresh(interval)` | While its wrapper is mounted | Force periodic refresh until disposal | Fresh requests are skipped |

- Set retention to cover the intended navigation/remount window; `staleTime` cannot rescue an evicted node.
- Manual refresh, invalidation, and polling force requests without consulting SWR freshness. Applying `keepAlive` to a polling wrapper intentionally keeps polling active.
- Registries are in-memory, per-provider caches (not shared across tabs, reloads, or processes). Idle TTL is not a size bound, so always use finite TTLs for unbounded family keys.

## React mounts and action ownership

- `useAtomValue(atom)`: subscribes for rendering.
- `useAtomSet(atom)`: mounts a writable atom and returns a setter.
- `useAtom(atom)`: subscribes and writes when one component owns both. Prefer this over pairing `useAtomValue` and `useAtomSet` on the same atom, which creates a separate subscription and mount and obscures ownership.
- **Unmount vs eviction vs cancellation.** Unmount releases only that hook's subscription/mount; eviction waits for zero consumers plus idle TTL before running finalizers. Reserve `Atom.Interrupt` for explicit cancellation: writing it publishes an interrupted `AsyncResult.Failure`, can fire during React Strict Mode replay, and can cancel work owned by another consumer.
- **Multi-request durability.** Own multi-request sequences in a component or workflow atom/service that outlives the sequence, or move critical fan-outs to one durable server command so navigation/disconnect cannot leave partial state.

## Keep aggregates stable

`AsyncResult.all` returns the first non-success input, so an aggregate is only as reusable as its least-stable input: one newly allocated or evicted input resets the aggregate to `Initial` even while other queries stay cached. Define every input as a module-scoped singleton or stable family member with compatible retention, and aggregate inside a derived atom rather than memoizing `AsyncResult.all` in React.
