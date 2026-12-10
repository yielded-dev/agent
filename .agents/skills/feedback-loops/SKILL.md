---
name: feedback-loops
description: Design or improve reusable development feedback loops, benchmark harnesses, and verification commands when checks are slow, duplicated, unreliable, or missing.
---

# Fast, reusable feedback loops

Optimize time to a trustworthy answer. Name the behavior, invariant, or metric that decides the next step and run the smallest check that answers it. Reuse valid evidence; broaden or repeat checks only for changed inputs, a failure, or an unresolved risk.

- **Use and improve the owner's harness:** share the real operation across agent commands, tests, and CI instead of private one-off scripts. Promote recurring exploratory probes into the harness; keep raw run output in artifacts.
- **Run timing in the cloud, never on a locked laptop:** never wait for an idle machine or build a global CPU lock. Local deterministic checks run in parallel; move contention-sensitive timing to pre-authorized isolated Cloudflare stacks via [temporary stacks](../alchemy/references/temporary-stacks.md) (accounting for cloud noise).
- **Load only what applies:**
  - Building a harness, CI gate, or mechanical check for a recurring mistake: [harness design](references/harness-design.md).
  - Cutting setup, fixture, queue, or selection cost: [iteration cost](references/iteration-cost.md).
  - Traces and attribution: [observability](../o11y/SKILL.md). Performance acceptance: [measure-performance](../measure-performance/SKILL.md).

Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
