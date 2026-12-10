---
name: library-first
description: Build, design, audit, or extract reusable libraries and API boundaries, including workspace packages inside application repositories.
---

# Library first

Build the smallest reusable capability that serves today's caller. A module or workspace package inside the application is a valid home, even with one consumer. Extend an existing library when it owns the capability; defer a separate repo, publication, config knobs, and extension points until a real consumer needs them.

## Core contract

- **Own the workflow, not just helper types:** put the reusable behavior and its required invariants behind a small public API so callers do not repeat the workflow.
- **Explicit host boundaries:** applications supply product policy, credentials, provisioned resources, and presentation through narrow contracts. A library never imports its consuming app.
- **Narrow, high-bar first release:** verify promised behavior through a real consumer. Add recovery, concurrency, or defensive machinery only when today's workflow or a reproduced bug requires it; harden through small fixes as real cases appear.
- **Real seams only:** judge an abstraction by how much less a caller must understand to use or change it. Collapse pass-through wrappers that hide no decision, while preserving useful Effect services and resource scopes.

## References

- Shaping or auditing an API, domain model, or module boundary (six lenses, Before/After patterns, call-site co-design, codebase audits): [design](references/design.md).
- Retries, recovery, concurrent writers, contract evolution, or package extraction: [operations and evolution](references/operations-and-evolution.md).
- Critical-path changes: [measure-performance](../measure-performance/SKILL.md). Missing or slow shared verification: [feedback-loops](../feedback-loops/SKILL.md).

Finish with the boundary actually used, relevant checks passing, and a concise summary of guarantees, host responsibilities, and limits.

Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
