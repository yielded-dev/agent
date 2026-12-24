# Reducing iteration cost

- **Narrow during iteration, widen for acceptance:** use focused checks, work counts, and profiles while iterating, selecting only affected benchmark cases. State what a quick screen cannot prove, then run the full relevant comparison in the same harness for acceptance.
- **Measure overhead too:** track setup, build, queue, execution, and teardown time alongside the product metric. Fix recurring harness bottlenecks at their owner.
- **Cache safely:** cache expensive fixtures and build inputs outside disposable worktrees, keyed by version/format. Restore clean state and preserve cold vs warm semantics. Bound retries and waits, surface progress, and keep partial results on failure.
- **Isolate before serializing:** give concurrent runs distinct output paths or state keys first. Use [operations and evolution](../../library-first/references/operations-and-evolution.md) only when shared mutable state is genuine.
