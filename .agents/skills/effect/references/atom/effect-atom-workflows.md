# Effect Atom workflows

Multi-step client actions are Effects composing atoms. Components dispatch them and render `AsyncResult` state with no orchestration crossing the React boundary. Confirm signatures against installed `effect/reactivity` declarations.

- [Define workflow atoms with Atom.fn](#define-workflow-atoms-with-atomfn)
- [Compose atoms through the fn context](#compose-atoms-through-the-fn-context)
- [Overlay optimistic query values](#overlay-optimistic-query-values)
- [Dispatch from React](#dispatch-from-react)
- [Reinforce the boundary with a lint rule](#reinforce-the-boundary-with-a-lint-rule)

## Define workflow atoms with Atom.fn

`Atom.fn<Input>()(effect)` creates a writable atom whose value is the `AsyncResult` of the latest run; the effect receives `(input, get: Atom.FnContext)`. Bare `Atom.fn` accepts no reactivity keys. When a workflow needs Effect services or invalidation, create it from a runtime factory (`AtomHttpApi.Service` exposes `Client.runtime.fn`):

```ts
import { Effect } from "effect";
import { Atom, Reactivity } from "effect/reactivity";

export const updateProject = ApiClient.runtime.fn(
  Effect.fnUntraced(function* (input: { readonly projectId: ProjectId; readonly patch: Patch }) {
    const client = yield* ApiClient;

    return yield* Reactivity.mutation(
      client.projects.updateProject({
        params: { projectId: input.projectId },
        payload: input.patch,
      }),
      [...projectKeys.collection, ...projectKeys.project(input.projectId)],
    );
  }),
);
```

- **Single vs multi-step writes.** Use `Client.mutation(group, endpoint)` with call-site `reactivityKeys` for single requests; wrap in `runtime.fn` with `Reactivity.mutation(effect, keys)` when keys depend on input or the workflow spans multiple requests. Keys invalidate only on success.
- **Cross-client invalidation.** Clients using the default factory in one registry share a `Reactivity` instance so mutations on one invalidate queries on another. A custom `Atom.context()` creates a separate `Reactivity`, so share one runtime factory across API services intentionally.

## Compose atoms through the fn context

Inside the workflow effect, `get` is the composition surface:

- `get.setResult(fnAtom, input)`: writes another fn atom and returns an Effect of its settled result (awaiting another workflow).
- `get.set(stateAtom, value)`: writes a state atom.
- `get(atom)`: reads the current value **untracked** so writing a state atom inside the effect cannot re-trigger it.

Optimistic echo with rollback, keyed by entity so atoms dispose with it:

```ts
import { Effect, Exit } from "effect";

interface PendingComment {
  readonly id: string;
  readonly body: string;
  readonly status: "sending" | "queued";
}

export const pendingCommentsAtom = Atom.family((_projectId: ProjectId) =>
  Atom.make<ReadonlyArray<PendingComment>>([]),
);

export const sendCommentWithEcho = Atom.family((projectId: ProjectId) =>
  Atom.fn<{ readonly body: string }>()(
    Effect.fnUntraced(function* (input, get) {
      const pending = pendingCommentsAtom(projectId);
      const id = yield* Effect.sync(() => crypto.randomUUID());

      get.set(pending, [...get(pending), { id, body: input.body, status: "sending" }]);

      const exit = yield* Effect.exit(get.setResult(sendComment, { projectId, body: input.body }));

      get.set(
        pending,
        Exit.isSuccess(exit)
          ? get(pending).map((entry) =>
              entry.id === id ? { ...entry, status: "queued" as const } : entry,
            )
          : get(pending).filter((entry) => entry.id !== id),
      );

      yield* exit;
    }),
  ),
);
```

Keep pending lists in an `Atom.family` state atom (not component `useState`) so the workflow owns append, settle, and rollback while any component renders it. Re-raise `exit` so the dispatching leaf observes failure.

## Overlay optimistic query values

When the optimistic value overlays the query's own value instead of a sidecar list, wrap the query with `Atom.optimistic` and drive it with `Atom.optimisticFn`:

```ts
import { AsyncResult } from "effect/reactivity";

export const timelineAtom = Atom.family((projectId: ProjectId) =>
  Atom.optimistic(timelineQuery(projectId)),
);

export const sendMessage = Atom.family((projectId: ProjectId) =>
  Atom.optimisticFn(timelineAtom(projectId), {
    reducer: (current, message: MessageDto) =>
      AsyncResult.map(current, (page) => ({
        ...page,
        messages: [...page.messages, message],
      })),
    fn: submitMessage(projectId),
  }),
);
```

The reducer renders a provisional value while the mutation runs; success refreshes the source query and failure rolls back to the latest source value. Consumers render `timelineAtom` directly.

## Dispatch from React

Hand promise-mode dispatch bare to leaf components with a Promise contract, deriving presentation from the atom's `AsyncResult`:

```tsx
const [sendResult, send] = useAtom(sendMessage(projectId), { mode: "promise" });
const hint = AsyncResult.isSuccess(sendResult) && !sendResult.waiting ? "sent" : undefined;

return <Composer hint={hint} onSubmit={(body) => send({ body })} />;
```

- `mode: "promise"` resolves with the success value and rejects with the squashed failure cause; use `mode: "promiseExit"` when the leaf needs the full `Exit`. Both observe the atom's next settled result.
- Serialize overlapping writes to the same atom when each caller needs its own outcome.
- Keep everything beyond returning the promise (chaining refreshes, echo bookkeeping, sequencing follow-up mutations) inside the workflow atom.

## Reinforce the boundary with a lint rule

Back the logic-free React boundary with a lint warning on `then` in component and route modules:

```ts
{
  files: ["apps/web/src/components/**", "apps/web/src/routes/**"],
  rules: {
    "no-restricted-properties": [
      "warn",
      {
        property: "then",
        message:
          "Compose the workflow in Effect (Atom.fn + reactivity keys) and return promise-mode dispatches bare to the leaf component.",
      },
    ],
  },
}
```

Document any justified suppression locally; the boundary reasoning, not the lint rule, remains the source of truth.
