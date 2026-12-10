---
name: simplify
description: Review or simplify code and workflows by deleting unnecessary concepts, state, indirection, and work while preserving required behavior and public contracts.
disable-model-invocation: true
---

# Simplify

Reduce concepts, state, indirection, and work, not just line count. Follow the order: **delete > simplify > optimize > automate**. Preserve real capabilities, public contracts, error behavior, and lifecycle guarantees (cutting a user feature is a product call, never a cleanup).

Current code and tests establish what happens, not what must remain. Treat the existing architecture as a candidate, not a constraint.

## Tactics

- **Question whole responsibilities first:** before tidying code, ask whether the subsystem, queue, wrapper, config flag, or handoff needs to exist at all. Reassess what else dies with each removal.
- **Inversion lens:** ask *"how do we delete 40 to 50% of this while keeping the exact same behavior?"*
- **Compose parallel lenses on big scopes:** for large PRs or subsystems, fan out disjoint read-only lenses via [orchestrate](../orchestrate/SKILL.md) (dead code and single-use wrappers, derivable or duplicate state, reimplemented framework primitives, leaky APIs, wasted hot-path work, and the inversion lens), judged by one lossless skeptic pass on a strong model against real callers and tests.
- **Read fresh on repeat passes:** inspect current files and callers directly rather than only the last diff, so fixes that expose new redundancy get caught.
- **Reject complexity-shifting churn:** skip cosmetic rewrites and edits that just push complexity into a neighboring file. A clean pass with zero edits is a great result.
- **Keep real boundaries:** preserve small reusable library seams (see [library-first](../library-first/SKILL.md)) and Effect service/scope boundaries; collapse pass-through layers that hide no real decision.

## Matching the deliverable

- **Small or focused change:** check callers, stored data, and dependencies directly, simplify in place, and verify with affected tests and typechecks.
- **Large feature, branch, durability audit, or explicit pre-production no-legacy pass:** read [architecture review](references/architecture-review.md). A review stops at the memo; implement only when requested.
- **Critical-path changes:** verify with [measure-performance](../measure-performance/SKILL.md).

Report what was removed, any constraint that required keeping a mechanism, and anything you could not verify.

Attribution is in [NOTICE](NOTICE).
