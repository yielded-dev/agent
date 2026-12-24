# Cloudflare observability

Identify the account, Worker, deployed version, and Durable Object first. Use the existing telemetry path and deployed settings, and inspect one representative invocation before changing global sampling or adding another exporter.

## Traces and logs

- **Context and correlation:** Use native [Workers traces](https://developers.cloudflare.com/workers/observability/traces/) and the project's trace bridge for request, RPC, and application spans. Preserve parent context across boundaries and correlate errors with the invocation. In Effect apps, inspect the Worker/DO adapter before adding a separate root tracer.
- **Delivery lifetimes:** Never export events synchronously on the response path. Worker requests, streaming responses, and Durable Objects have distinct lifetimes: use the runtime adapter's delivery and flush mechanism while preserving stream completion and object ownership. A periodic exporter built for long-running processes is not a reliable Worker integration on its own.
- **Local vs. deployed sinks:** Point local Worker dev at [Maple](local-maple.md) via config so environments share application spans. Deployed Workers cannot reach `127.0.0.1`; configure a reachable sink for deployed export. See [Effect OTLP](effect-otlp.md) for exporter composition and the [Effect/Worker guide](../../effect/references/api/cloudflare-workers.md) for the runtime boundary.

## CPU and allocation attribution

- **Profiling workflow:** Use the `cloudflare-cpu-profiling` skill for `cf` profiling commands, running-version selection, representative traffic, source maps, and Worker/DO targeting. If unavailable, use the [platform profiling guide](https://developers.cloudflare.com/workers/observability/profiling-in-production/) and [Cloudflare CLI](../../cloudflare/references/cli.md) for command discovery.
- **Separation of concerns:** Keep profile capture separate from comparable timing runs. Profiles explain CPU and allocation work; traces show the critical path. Use [measure-performance](../../measure-performance/SKILL.md) for before/after acceptance and [Alchemy temporary stacks](../../alchemy/references/temporary-stacks.md) for isolated deployed experiments.
