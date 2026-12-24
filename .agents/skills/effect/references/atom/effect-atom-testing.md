# Deterministic Effect Atom testing

Check [test selection](../../../testing/SKILL.md) before adding tests. Treat the scenarios below as options for a justified failure-first test, not a required matrix for every changed atom.

Test cache policy below React first with `AtomRegistry.make()`. Add a React integration test only when the failure involves provider placement, hook behavior, browser-only SSR boundaries, hydration, or Strict Mode ownership.

Use fake timers, a request counter, controllable Effects, and explicit mounts:

```ts
const registry = AtomRegistry.make({ defaultIdleTTL: 1_000 });
const unmount = registry.mount(queryAtom);
const first = registry.get(queryAtom);

// Flush Effect work and advance the test runner's fake timers.

unmount();
```

Use the repository's `Effect.yieldNow` or test-clock pattern instead of wall-clock sleeps, prefer installed predicates like `AsyncResult.isSuccess`, and call the cleanup returned by `registry.mount(atom)`.

## Remount reuse

1. Mount and resolve the query; assert request count `1`.
2. Unmount, advance less than idle TTL, and remount the same atom identity.
3. Assert cached success is immediately available with no new request.

## Stale refresh

1. Resolve once through an SWR wrapper.
2. Advance past `staleTime` but below idle TTL.
3. Remount or emit the injected focus signal.
4. Assert the previous success stays visible with `waiting: true`, then a second success arrives (request count `2`).
5. Prove a fresh mount or focus signal triggers no request.

## TTL eviction

1. Resolve and unmount.
2. Advance just before TTL and assert reuse.
3. Advance past TTL, flush disposal, and remount.
4. Assert initial/waiting state and a new request.

## Polling cleanup

1. Mount the `Atom.withRefresh` wrapper and resolve once.
2. Advance one interval and assert one forced refresh.
3. Unmount, advance several intervals, and assert the counter stops changing.

## Mutation invalidation

1. Mount list and detail queries with explicit keys.
2. Run a successful mutation and assert only intended queries refresh.
3. Run a failed mutation and assert nothing invalidates.
4. Dispose the queries and assert invalidation handlers are removed.

## Strict Mode and action ownership

Render the owner inside `StrictMode`. Prove setup/cleanup replay does not write `Atom.Interrupt` or publish an interrupted failure before explicit cancellation. For multi-request actions, unmount mid-sequence to prove the chosen policy; for shared atoms, prove unmounting one consumer does not cancel work owned by another.

## Aggregate stability

Mount a route atom using `AsyncResult.all`, resolve every input, unmount, and remount inside retention; assert it never resets to `Initial`. Then expire one input and prove that input causes the reset.

For runtime/layer tests, seed `runtime.layer` via `RegistryProvider` `initialValues` with a deterministic test layer to swap network services without altering the production atom graph.
