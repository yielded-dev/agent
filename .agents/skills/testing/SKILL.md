---
name: testing
description: Decide whether committed tests are warranted, design regression tests, or follow explicitly requested TDD.
license: MIT
metadata:
  source: "https://github.com/danieljvdm/dev-kit/tree/2bda762e1573fbfdaf5c5aa6c06abe952d812a0b/skills/testing"
  source_commit: "2bda762e1573fbfdaf5c5aa6c06abe952d812a0b"
  source_skill: "testing"
---

# Testing

Follow repository testing policy and requested scope. **Default to no new committed tests or test infrastructure** while still verifying the change through existing checks and direct observation of the real workflow. Add committed automation only for an explicit test/TDD request or a reproduced regression with a concrete gap existing evidence cannot cover.

- Deciding whether to add, keep, or delete a test: [test selection](references/selection.md).
- Choosing a boundary, substitute, or mock: [test design](references/test-design.md).
- Explicit TDD or a justified isolated test: [failure-first development](references/tdd.md).

Honor explicit testing requests within scope. Derive expectations from the public contract, exercise a stable boundary, never replace a skipped unit test with a heavier E2E suite, reuse valid evidence, and stop once verified.

Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
