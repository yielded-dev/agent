# Effect API clients

Derive clients from the shared `HttpApi` so request types, response types, and expected errors stay owned by the contract.

- [Inventory the client boundary](#inventory-the-client-boundary)
- [Build one Atom API service](#build-one-atom-api-service)
- [Define queries](#define-queries)
- [Define mutations and invalidation](#define-mutations-and-invalidation)
- [Use a direct client outside React](#use-a-direct-client-outside-react)

## Inventory the client boundary

Trace affected queries and mutations through their `RegistryProvider`, runtime, `AtomHttpApi.Service`, and reactivity keys. Expand inspection only when ownership or invalidation crosses another boundary, and verify installed `effect` and `@effect/atom-react` versions before copying signatures.

## Build one Atom API service

Define a module-scoped `AtomHttpApi.Service` for the contract. Its default `Atom.runtime` factory shares layers and mutation invalidation across clients in the same registry; pass one custom `Atom.context()` across those clients only when the app needs shared global layers.

```ts
import { Effect, Layer } from "effect";
import { FetchHttpClient, HttpClient, HttpClientRequest } from "effect/http";
import { HttpApiMiddleware } from "effect/http-api";
import { Atom, AtomHttpApi } from "effect/reactivity";
import { ApplicationApi, Authenticate } from "@app/domain";

export const AuthenticateClient = HttpApiMiddleware.layerClient(
  Authenticate,
  Effect.fn("AuthenticateClient")(function* ({ next, request }) {
    const token = yield* readAccessToken;
    return yield* next(HttpClientRequest.bearerToken(request, token));
  }),
);

const ApiHttpClient = Layer.mergeAll(FetchHttpClient.layer, AuthenticateClient);

export class ApiClient extends AtomHttpApi.Service<ApiClient>()("ApiClient", {
  api: ApplicationApi,
  httpClient: ApiHttpClient,
  transformClient: (client) =>
    HttpClient.mapRequest(client, (request) =>
      HttpClientRequest.setHeader(request, "x-request-id", requestId()),
    ),
}) {}
```

- Define the runtime, service, key constructors, queries, and mutations outside React renders, keeping browser-only identity access behind the client boundary.
- Satisfy `requiredForClient` contract middleware with `HttpApiMiddleware.layerClient` in `httpClient`.
- Reserve `transformClient` for transport-wide concerns (correlation headers, base URL, tracing, retries); never bypass declared API security with a raw header transform.

## Define queries

```ts
export const projectKeys = {
  collection: ["projects"] as const,
  project: (id: ProjectId) => [`project:${id}`] as const,
};

export const projectAtom = Atom.family((projectId: ProjectId) =>
  ApiClient.query("projects", "getProject", {
    params: { projectId },
    staleTime: "30 seconds",
    timeToLive: "5 minutes",
    reactivityKeys: projectKeys.project(projectId),
  }),
);
```

`query(group, endpoint, request)` returns an `Atom<AsyncResult<...>>` memoized by Effect equality on request and options. Wrap it in a public family like `projectAtom(id)` so callers share one option policy.

- `staleTime`: enables stale-while-revalidate on mount and lets a fresh hydrated success satisfy the initial read. Configure custom focus signals or mount policies once in an explicit `Atom.swr` wrapper.
- `timeToLive`: controls idle registry retention.
- `reactivityKeys`: registers invalidation subscriptions.
- `serializationKey`: gives a decoded-only query a hydration identity (include resource ID and distinguishing filters).
- `responseMode`: changes response and error shape.
- **No secrets in client state.** Keep secrets out of serialization keys, URL state, hydration payloads, and client-visible layers.

## Define mutations and invalidation

```ts
export const updateProjectMutation = ApiClient.mutation("projects", "updateProject");

const updateProject = useAtomSet(updateProjectMutation, { mode: "promise" });

await updateProject({
  params: { projectId },
  payload: patch,
  reactivityKeys: [...projectKeys.collection, ...projectKeys.project(projectId)],
});
```

- **Success-only invalidation.** Successful mutations invalidate matching keys; failed mutations do not. Centralize key constructors because mismatched strings fail silently, and flatten combined arrays (nested arrays register as different keys).
- **Array vs record keys.** Exact array keys match strictly. Record-form keys are hierarchical in installed Effect (registering both the broad property name and each `property:id`); confirm against the installed version before relying on it.
- **Scope invalidation to the write:** entity key for detail-only edits, collection key when membership/ordering/totals/filters can change, and every affected namespace when a write crosses aggregates.
- **Avoid double-fetching.** Combine invalidation with manual refresh only when two requests are intended. Put mutation sequencing and optimistic state in a workflow atom (see [workflows](effect-atom-workflows.md)); keep view-local state in React.

## Use a direct client outside React

```ts
import { Effect } from "effect";
import { FetchHttpClient, HttpClientRequest } from "effect/http";
import { HttpApiClient, HttpApiMiddleware } from "effect/http-api";
import { ApplicationApi, Authenticate } from "@app/domain";
import { AccessToken, AccessTokenLive } from "./AccessToken";

const AuthenticateClient = HttpApiMiddleware.layerClient(
  Authenticate,
  Effect.fn("AuthenticateClient")(function* ({ next, request }) {
    const token = yield* AccessToken;
    return yield* next(HttpClientRequest.bearerToken(request, token.value));
  }),
);

const program = Effect.gen(function* () {
  const client = yield* HttpApiClient.make(ApplicationApi, {
    baseUrl: "https://api.example.com",
  });
  return yield* client.projects.getProject({ params: { projectId } });
}).pipe(Effect.provide([FetchHttpClient.layer, AuthenticateClient, AccessTokenLive]));
```

Use `HttpApiClient.make` in services, scripts, tests, and non-React apps. Provide all required contract middleware at the composition root and apply non-contract `HttpClient` transforms (headers, tracing, retry, base behavior) once there.
