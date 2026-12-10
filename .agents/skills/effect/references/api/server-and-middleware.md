# Server handlers and middleware

Implement the shared contract with group handlers, application services, and layers. Examples use `effect/http-api`; confirm signatures against the installed Effect version.

- [Implement thin group handlers](#implement-thin-group-handlers)
- [Declare security middleware in the shared contract](#declare-security-middleware-in-the-shared-contract)
- [Implement security middleware on the server](#implement-security-middleware-on-the-server)
- [Assemble layers at the runtime edge](#assemble-layers-at-the-runtime-edge)
- [Use response escape hatches deliberately](#use-response-escape-hatches-deliberately)

## Implement thin group handlers

Resolve application services once in the group builder, map each endpoint identifier to one handler, and use `Effect.fn` for Effect-returning callbacks.

```ts
import { Effect } from "effect";
import { HttpApiBuilder } from "effect/http-api";
import { ApplicationApi } from "@app/domain/http";
import { Projects } from "../services/Projects";

export const ProjectsHandlersLive = HttpApiBuilder.group(
  ApplicationApi,
  "projects",
  Effect.fn("ProjectsApi.handlers")(function* (handlers) {
    const projects = yield* Projects;

    return handlers
      .handle("listProjects", () => projects.list().pipe(Effect.orDie))
      .handle("getProject", ({ params }) =>
        projects
          .get(params.projectId)
          .pipe(Effect.catchReasons("ProjectsError", { ProjectNotFound: Effect.fail }, Effect.die)),
      );
  }),
);
```

- **Keep handlers thin.** Handlers receive decoded `params`, `query`, `headers`, and `payload`. Check cross-field invariants that schemas cannot express, then call one application workflow; keep persistence, transactions, retries, and multi-service orchestration in services.
- **Reconcile the error channel.** Use `Effect.orDie` when an endpoint declares no service failures. When a service wraps domain reasons, use `Effect.catchReason`, `Effect.catchReasons`, or `Effect.unwrapReason` to re-fail only declared endpoint reasons and turn unexpected infrastructure or invariant failures into defects. Every handler's expected error type must be a subset of its endpoint's declared `error` schema.

## Declare security middleware in the shared contract

Put middleware declarations in the shared contract package so server, OpenAPI, and generated clients share the requirement; keep implementations out of the contract package.

```ts
// packages/domain/src/http/authorization.ts
import { Context, Schema } from "effect";
import { HttpApiGroup, HttpApiMiddleware, HttpApiSecurity } from "effect/http-api";

export class CurrentActor extends Context.Service<CurrentActor, { readonly id: string }>()(
  "app/CurrentActor",
) {}

export class Unauthorized extends Schema.TaggedError<Unauthorized>()(
  "Unauthorized",
  { message: Schema.String },
  { httpApiStatus: 401 },
) {}

export class Authenticate extends HttpApiMiddleware.Service<
  Authenticate,
  {
    readonly provides: CurrentActor;
    readonly requires: never;
  }
>()("app/Authenticate", {
  requiredForClient: true,
  security: { bearer: HttpApiSecurity.bearer },
  error: Unauthorized,
}) {}

export const ProjectsApi = HttpApiGroup.make("projects")
  .add(GetProjectEndpoint, ListProjectsEndpoint)
  .middleware(Authenticate)
  .prefix("/projects");
```

`requiredForClient` requires a matching client middleware layer. The security declaration owns credential decoding and OpenAPI metadata; do not manually decode `Authorization` headers.

## Implement security middleware on the server

Key security middleware implementations by the names in `security` so server-only services stay out of client bundles.

```ts
// apps/api/src/http/Authenticate.ts
import { Effect, Layer, Redacted } from "effect";
import { Authenticate, CurrentActor, Unauthorized } from "@app/domain/http";
import { Actors } from "../services/Actors";

export const AuthenticateLive = Layer.effect(
  Authenticate,
  Effect.gen(function* () {
    const actors = yield* Actors;

    return Authenticate.of({
      bearer: Effect.fn("Authenticate.bearer")(function* (httpEffect, { credential }) {
        const actor = yield* actors
          .authenticate(Redacted.value(credential))
          .pipe(
            Effect.catch(() => Effect.fail(new Unauthorized({ message: "Invalid bearer token" }))),
          );

        return yield* Effect.provideService(httpEffect, CurrentActor, actor);
      }),
    });
  }),
);
```

- **Non-security middleware.** Use ordinary `HttpApiMiddleware.Service` for request logging, tenancy, or correlation IDs. Decode raw headers, cookies, and external values from `HttpServerRequest` before providing services.
- **Middleware ordering.** When using `requires` and `provides`, attach the outer middleware that requires a service before the inner middleware that provides it (confirm against installed docs).
- **Declared errors and bundle isolation.** Include every returnable middleware error in its `error` schema, and keep server layers separate from contract declarations so importing the contract never pulls secrets, repositories, or platform services into clients.

## Assemble layers at the runtime edge

```ts
const ProjectsHandlersProvided = ProjectsHandlersLive.pipe(Layer.provide(ApplicationServicesLive));

const ApiLive = HttpApiBuilder.layer(ApplicationApi, {
  openapiPath: "/api/openapi.json",
}).pipe(
  Layer.provide(ProjectsHandlersProvided),
  Layer.provide(AuthenticateLive),
  Layer.provideMerge(HttpRuntimePrerequisitesLive),
);
```

- Wire runtime-specific HTTP platform/router/server layers at the entrypoint, provide all group and middleware layers, and let the type system flag missing requirements. Confirm `openapiPath` composes with any API prefix.
- For Node/Bun servers, docs routes, or serverless web handlers, see [runtime-assembly.md](runtime-assembly.md).
- Keep contract-visible behavior in API middleware and transport-wide concerns (such as CORS across raw and API routes) in runtime HTTP middleware.

## Use response escape hatches deliberately

Return typed success values and declared errors for ordinary endpoints. Use `HttpServerResponse` only for upstream passthroughs, redirects, setting cookies, streaming, or non-default success status/bodies. Parse boundary state with Effect request and cookie APIs, reserve unsafe JSON response constructors for already-validated values, and encode ordinary 4xx failures through declared error schemas.
