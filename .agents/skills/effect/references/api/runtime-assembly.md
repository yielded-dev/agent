# Standard runtime assembly

Use this pattern for Node/Bun servers, generated docs, and Web-standard handlers. Confirm platform package names against installed versions.

## Compose routes before choosing the runtime

```ts
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Layer } from "effect";
import { HttpRouter, HttpServer } from "effect/http";
import { HttpApiBuilder, HttpApiScalar } from "effect/http-api";
import { createServer } from "node:http";
import { ApplicationApi } from "@app/domain/http";

const ApplicationHttpLive = Layer.mergeAll(ProjectsHandlersLive, AuthenticateLive).pipe(
  Layer.provide(ApplicationServicesLive),
);

const ApiRoutes = HttpApiBuilder.layer(ApplicationApi, {
  openapiPath: "/openapi.json",
}).pipe(Layer.provide(ApplicationHttpLive));

const DocsRoute = HttpApiScalar.layer(ApplicationApi, { path: "/docs" });
const AllRoutes = Layer.mergeAll(ApiRoutes, DocsRoute);
```

Build API and docs routes from the same contract. Merge raw routes here only when the API schema cannot model their transport, and enforce equivalent identity and security rules on them independently.

## Run a long-lived server

```ts
const HttpServerLive = HttpRouter.serve(AllRoutes).pipe(
  Layer.provide(NodeHttpServer.layer(createServer, { port: 3000 })),
);

Layer.launch(HttpServerLive).pipe(NodeRuntime.runMain);
```

Swap in the matching platform server layer for Bun or another runtime; keep platform selection at this composition root.

## Export a Web handler

```ts
export const { handler, dispose } = HttpRouter.toWebHandler(
  AllRoutes.pipe(Layer.provide(HttpServer.layerServices)),
);
```

Use for serverless and framework adapters accepting standard `Request`/`Response`. Reuse one handler and runtime across requests, and wire `dispose` to the host's shutdown hook when available.
