# Observing the critical path

Use end-to-end traces and a repeatable benchmark, adding missing instrumentation in the owning app or library so commands and CI reuse it.

- **APIs:** track request latency plus downstream queue, service, database, and external work.
- **Agent loops:** separate first useful output from completion; record model/tool calls, sequential rounds, phase times, and tokens where available. Never add model turns just to observe or explain execution.
- **Keep clock domains honest:** acceptance is not readiness, wall time is not Worker CPU, and overlapping spans are not additive. Run CPU/allocation profiles separately from timing runs, include normal tracing overhead in comparisons, and see [observability](../../o11y/SKILL.md) for capture tools.
