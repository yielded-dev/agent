# Test selection

Committed tests are permanent product code, not a reflexive companion to each source file. A feature or fix request does not by itself require new automation.

## Gate before adding or expanding tests

Both must hold (applies to cases, fixtures, mocks, and harnesses too):

1. The user explicitly requested tests/TDD/a test seam, **or** you are reproducing a real regression.
2. You can name the concrete uncovered failure, why existing checks and direct observation miss it, and why it earns its ongoing runtime and maintenance cost.

## Durable-value test

Write a test only when every check passes (otherwise use the cheapest sufficient verification; moving MVP behavior often needs no committed tests):

- Protects stable product behavior, not internal wiring.
- Failure is plausible and costly, observable at a stable public seam.
- Survives likely refactors, with expected output derived independently of the implementation.

Test capabilities, not files. Ignore coverage targets unless explicitly requested. Never swap a skipped unit test for a larger E2E suite, and never add replacement tests just to keep test counts flat. If isolation is needed, state why the real workflow cannot cover it and follow [failure-first development](tdd.md).

## Reuse evidence and prune weak tests

Reuse passing evidence until a relevant input changes; rerun only the affected proof after a fix. When auditing existing tests, delete redundant checks and tests that mirror schemas, constants, types, or internal call order alongside their orphaned fixtures, while keeping independent protection for costly regressions. Never commit a red-only suite; keep time deterministic rather than using wall-clock sleeps.
