# Effect HTTP APIs

Use the shared `HttpApi` value as the single source for request/response schemas, server handlers, OpenAPI docs, and clients. Keep transport contracts isomorphic; keep runtime behavior in handlers, services, and Layers. Match existing imports and the lockfile rather than upgrading Effect for a name from another release.

## Read for the changed boundary

- Endpoint schemas, errors, groups, or API composition: [shared contracts](shared-contracts.md).
- Handler implementation, middleware, or request-scoped services: [server and middleware](server-and-middleware.md).
- Schema codec selection: [typed codecs](schema-codecs.md).
- Server entrypoint or generated API documentation: [runtime assembly](runtime-assembly.md).
- Workers bindings, Durable Objects, streams, or raw transport routes: [Cloudflare Workers](cloudflare-workers.md).
- Cross-boundary verification: [verification](verification.md).
- React client queries, mutations, and invalidation: [Effect Atom](../atom/index.md) (update consumers when a contract or server change affects them).

## Layer boundaries

- **Schemas** own wire encoding and validation.
- **Handlers** adapt transport to the application.
- **Services** own orchestration and persistence.
- **Runtime edge** assembles required Layers once.
