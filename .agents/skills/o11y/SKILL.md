---
name: o11y
description: Instrument and inspect application traces, logs, and metrics, including local Maple tracing, Cloudflare observability, and Effect OTLP export.
---

# Observability

Explain critical user paths through the app's normal telemetry. Start from the operation and question (where time went, what repeated, or why it failed), reusing existing instrumentation and collectors first.

## Instrumentation rules

- **Shared ownership:** Put span boundaries, structured events, and counters in the owning library or app so developers, agents, and CI share them.
- **Signal hygiene:** Use stable operation names, service identity, trace correlation, and bounded attributes. Instrument meaningful API and agent-loop phases; do not trace every helper or record raw prompts, credentials, or payloads by default.
- **Runtime safety:** Keep export off user-facing critical paths where the runtime permits. Preserve app failures and resource lifetimes, bound buffering and export work, and avoid duplicate exporters or root spans.
- **Verification:** After a wiring change, verify one representative operation reaches the target sink with expected parent/child spans and correlated logs. Include normal telemetry overhead in performance comparisons. Traces prove delivery, not performance: use [measure-performance](../measure-performance/SKILL.md) for regression claims and [feedback-loops](../feedback-loops/SKILL.md) for slow or duplicated tooling.

## References

- **Local dev and trace/log queries:** [Maple CLI](references/local-maple.md).
- **Deployed Workers, Durable Objects, native traces, and CPU profiles:** [Cloudflare](references/cloudflare.md).
- **Effect instrumentation and exporter composition:** [Effect OTLP](references/effect-otlp.md).
