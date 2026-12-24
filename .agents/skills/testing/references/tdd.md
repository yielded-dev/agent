# Failure-first development

Use for explicitly requested TDD or a justified isolated test after applying [test selection](selection.md).

1. **List concrete cases first:** record relevant inputs, expected outcomes, and observable failure modes in working notes (invalid input, authority, state transitions, partial writes, cancellation, recovery). Skip exhaustive speculative matrices.
2. **Write only missing tests:** map cases to existing proof first. Derive assertions from the public contract and confirm meaningful red failures (not broken setup).
3. **Implement, then refactor green:** write enough to pass, refactor if it improves clarity while keeping the suite green, and reproduce any newly discovered failure mode before fixing it.

A regression justifies a reproducer before the fix, not retrospective unit tests written after the code just to mirror it. For hard boundary/substitute choices, read [test design](test-design.md). An explicit TDD request authorizes the full red-green cycle without asking at each step.
