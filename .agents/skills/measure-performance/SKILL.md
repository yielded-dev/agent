---
name: measure-performance
description: Investigate performance or verify optimization claims and changes likely to materially affect a demonstrably important, performance-sensitive path. Do not use for routine UI or feature changes solely because they touch an API, agent loop, or shared code.
---

# Measure and protect performance

Use this workflow when asked to optimize/investigate performance, when making a performance claim, or when a change has a concrete reason to materially impact an important path (high frequency, user-visible latency, heavy resource cost, or an established budget). Routine UI/feature edits do not need a benchmark solely because they touch an API, agent loop, or shared code.

## Loop

1. **Name the target:** identify the affected path, primary metric, representative workload, and budget (or target speedup). Inspect added sequential calls, queries, serialization, or scaling before coding. Being under an absolute budget does not excuse a material regression.
2. **Pin a baseline:** capture or reuse a comparable baseline before changing the path. Iterate with the smallest loop (focused checks, work counts, profiles for attribution) and reuse valid evidence while inputs stay unchanged.
3. **Measure in the right place:** run Cloudflare timing on deployed resources via pre-authorized [temporary Alchemy stacks](../alchemy/references/temporary-stacks.md). Never wait for a quiet laptop or build global CPU locks.
4. **Decide on matched before/after evidence:** functional checks and lower work counts alone do not prove latency. Fix or drop material regressions; if unavoidable, quantify the tradeoff and get an explicit decision via [decisions](../decisions/SKILL.md). Revert ineffective optimizations unless another stated benefit justifies them.

## References

- API and agent-loop metrics or instrumentation: [critical paths](references/critical-paths.md), then relevant [observability](../o11y/SKILL.md) refs.
- Baselines, variance, complete behavior, and reporting: [comparison](references/comparison.md).
- Slow or missing harnesses: [feedback-loops](../feedback-loops/SKILL.md).
