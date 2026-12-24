# Review a substantial PR

Use this when taking over a PR, changing lifecycle behavior, or adding public API surface.

- **Verify against the contract, not the PR:** reconstruct intended behavior from the issue, base code, repo conventions, and maintainer feedback. Treat passing tests in the PR as a proposal to verify.
- **Question every addition:** check whether each added public API, helper, comment, and test is needed for the observable contract. Prefer a local guard over a new public mechanism.
- **Test the boundary and the regression:** avoid spies/counters tied to one implementation. Where practical, verify a new regression test actually fails without the fix.
- **Check non-happy paths:** verify edge cases supported by the contract (such as unmounted or one-shot reads) and note consumer-visible behavior changes.
- **Report actionable findings:** tie findings to behavior or scope, then reread the revised diff and checks after fixes.
