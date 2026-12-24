# Cloudflare Workers and effect-cf

Use `effect-cf` to expose Worker bindings and entrypoints as Effect services and layers; confirm compatibility with the installed Effect version.

## Runtime edge

Assemble application services, `HttpApiBuilder` routes, HTTP platform/router requirements, and binding layers once, then pass the final layer and fetch effect to `Worker.make` (or another `effect-cf` definition).

```ts
import { Effect, Layer } from "effect";
import { HttpRouter } from "effect/http";
import { Worker } from "effect-cf";

const WorkerLive = Layer.mergeAll(ApplicationServicesLive, ApiRoutesLive);

const fetch = Effect.gen(function* () {
  const request = yield* Worker.NativeRequest;
  const router = yield* HttpRouter.HttpRouter;
  return yield* router.asHttpEffect();
});

export default Worker.make(WorkerLive, { fetch });
```

HTTP platform prerequisites vary by version and runtime; let `HttpApiBuilder.layer` requirements drive the layer graph and verify with typecheck plus a Worker startup/dry-run check.

## Typed bindings

- Represent D1, R2, KV, Queues, Durable Object namespaces, and config as services/layers at the Worker boundary so application services depend on tags rather than raw `env`. Keep Wrangler binding names in sync with layers and generated Worker types.
- Use `effect-cf` typed Durable Object and Queue definitions as both contract and producer/namespace service. Choose deterministic Durable Object names for domain ownership, keep RPC errors typed, and design Queue consumers for at-least-once delivery.

## Raw route escape hatches

Use `HttpApi` for JSON request/response routes; use a raw adapter at the Worker edge only for WebSocket upgrades, streaming responses, passthrough `Response` values, or direct/large byte transfers.

- **Dispatch order and parity.** Match raw routes before `router.asHttpEffect()`, decode path/query/header values with shared schemas, and fall through to the API router. Mirror all security, tenancy, tracing, and rate-limit rules because `HttpApi` middleware does not run on bypassed routes.
- **Uploads and WebSockets.** Verify declared size, max size, media type, capability, and checksum before storing uploads. Validate upgrade requests and identity before forwarding WebSockets to a Durable Object or session service.
- **CORS and docs.** Apply runtime-wide CORS around both raw and `HttpApi` routes (including custom headers, methods, and preflight). OpenAPI covers declared `HttpApi` endpoints only; document raw routes separately when clients need them.

## Operational checks

- Regenerate Worker binding types after Wrangler binding changes.
- Run local migrations before local server tests.
- Run the repository's startup or deployment dry-run check after layer changes.
- Treat remote resource creation, migrations, and deployment as explicitly user-authorized operations; for isolated temporary dev/benchmark stacks, see [Alchemy temporary stacks](../../../alchemy/references/temporary-stacks.md).
- Test Queue idempotency, Durable Object naming, and raw-route middleware parity.
