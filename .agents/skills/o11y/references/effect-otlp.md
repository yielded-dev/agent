# Effect OTLP

Read the installed Effect `AGENTS.md` and its observability guide first. Match the repository's installed exports and signatures instead of upgrading to fit these snippets (`effect/http` and `effect/observability`). Preserve an existing `@effect/opentelemetry` integration if it already owns the runtime.

## Shared exporter layer

Compose Effect's built-in OTLP exporters with JSON serialization (no Maple-specific SDK needed) in the app's telemetry module and provide it at the composition root:

```ts
// telemetry.ts
import { Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { OtlpLogger, OtlpSerialization, OtlpTracer } from "effect/observability";

export const ObservabilityLive = Layer.mergeAll(
  OtlpTracer.layerFromConfig(),
  OtlpLogger.layerFromConfig({ mergeWithExisting: true }),
).pipe(
  Layer.provide(OtlpSerialization.layerJson),
  Layer.provide(FetchHttpClient.layer),
);
```

- **Config variables:** Follow [local Maple](local-maple.md). `layerFromConfig` requires an endpoint plus `OTEL_TRACES_EXPORTER=otlp` or `OTEL_LOGS_EXPORTER=otlp` (omitting either disables that signal); `OTEL_SDK_DISABLED=true` disables both. The base endpoint appends signal paths, while `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` and `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` override full URLs. `OTEL_SERVICE_NAME` sets the service name. Supply these through existing config providers and deployment bindings.
- **Versions without `layerFromConfig`:** Compose `OtlpTracer.layer` and `OtlpLogger.layer` with the app's config service and full URLs matching installed option types. Pass auth headers through the existing secret mechanism only for sinks that require them.

## Minimal delivery check

Run once through a Node dev entrypoint after exporter wiring changes to verify delivery and log correlation (not performance):

```ts
// telemetry-check.ts
import { NodeRuntime } from "@effect/platform-node";
import { Effect } from "effect";
import { ObservabilityLive } from "./telemetry.ts";

const program = Effect.gen(function* () {
  yield* Effect.annotateCurrentSpan("check.kind", "otlp");
  yield* Effect.logInfo("Trace exporter check");
}).pipe(Effect.withSpan("observability.check"));

NodeRuntime.runMain(program.pipe(Effect.provide(ObservabilityLive)));
```

## Runtime and lifecycle rules

- **Application spans:** Use named `Effect.fn` or `Effect.withSpan` at meaningful boundaries with stable names and bounded attributes, preserving error and interruption behavior. Keep one telemetry layer alive across service lifetimes (include service acquisition when investigating startup).
- **Clean flush:** Let scope shutdown flush spans and logs and await disposal of any owned `ManagedRuntime`. Never add sleeps or `process.exit` to force export.
- **Scope limits:** This Node example is not a Worker bootstrap; [Cloudflare](cloudflare.md) owns request/DO delivery lifetimes. Reuse existing logging rather than installing duplicate sinks, and add metrics export only when measurements require it.
