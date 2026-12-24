# Explain architecture and APIs

Pick the smallest view that makes the change clear, placed beside the short text it supports. Simple changes stay prose-only.

Shape each `show-me` view to the change (skip HTML; GitHub renders Mermaid and fenced code):

- Logic change: pseudocode or a `diff` of it.
- Runtime control flow: a call tree or a `diff` of it.
- UI structure: a component tree with relevant state and module boundaries.
- Broad refactor or file ownership: a shallow file tree or a `diff` of it.
- Ownership, interaction, or data flow: a focused Mermaid chart (`sequenceDiagram` when call order matters). Name real components, show the changed path, and skip routine fixes.
- New or changed APIs: a concrete caller example (request/response or typed call/result with relevant errors). Use a small before/after diff for migrations; show the full call when the API is new.

Match visuals to the final code, use safe fixtures, and separate illustrative output from observed output.

## Performance claims

Support performance claims with a before/after table comparing target-branch baseline and PR candidate, including revisions, workload, conditions, units, and spread. Report measured results; label estimates and never claim speedups without a comparable baseline.
