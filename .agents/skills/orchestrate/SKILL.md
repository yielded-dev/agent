---
name: orchestrate
description: Coordinate independent work, parallel coverage, codebase audits, and competing approaches with subagents when delegation materially improves a substantial task.
---

# Orchestrate

Delegate work that has a clear question or output and can proceed independently. Handle short or tightly coupled work directly. The primary agent owns scope, user communication, integration, and the final result.

## Briefs and partitioning

- **Keep teams flat:** give each worker its task, relevant pointers, constraints, allowed write paths, acceptance criteria, expected evidence, and a no-delegation instruction. Pass only the context it needs plus valid existing evidence so it does not repeat checks.
- **Partition writers explicitly:** separate file ownership or use isolated worktrees. Tell shared-workspace workers to preserve others' edits and report out-of-scope changes instead of making them.
- **Scale to real unknowns:** respect client concurrency limits and keep working on unrelated tasks while workers run.
- **Client collaboration rules:** use the client's native agent tools within session permissions (do not launch nested CLIs or switch providers as an implicit fallback). In Codex, use `fork_turns: "none"` unless full history is needed; inspect running work via status/messages rather than polling follow-ups; stop or isolate a missing worker before reassigning its files.

## Patterns and roles

- **Parallel coverage, races, audits, and lossless synthesis:** read [swarm patterns](references/swarms.md).
- **Model selection and client syntax:** read [model selection](references/models.md). Preserve explicit user model choices; report unavailable models rather than silently switching.
- **Read-only roles:** [investigator](references/investigator.md) answers a bounded technical question; [reviewer](references/reviewer.md) independently inspects a proposed change.

Use an ordinary worker for implementation. Reuse a worker when its context stays useful; start fresh when independence or a new scope matters. Review worker evidence before integrating; reviewer agreement is supporting evidence, never a substitute for checking the affected behavior.

Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
