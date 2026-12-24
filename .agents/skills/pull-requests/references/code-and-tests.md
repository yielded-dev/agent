# Code and test practices

Apply to library contributions while implementing, revising, and reviewing.

## Precise code

- Model distinct inputs and outcomes explicitly; keep required data required and preserve distinctions between absent, null, incomplete, failed, and completed states.
- Reuse existing types, schemas, and literals instead of duplicating definitions.
- Check sibling paths implementing the same contract (such as streaming vs complete responses) and fix matching bugs together.
- Prefer a local change over a new abstraction when both express the contract clearly; cut redundant scaffolding and narration.

## Focused tests

- Pick representative cases for distinct outcomes; expand to a matrix only when dimensions genuinely interact.
- Exercise the failing public boundary including malformed inputs, without prescribing one internal implementation.
- Keep real lifecycle event sequences when they matter; prune incidental duplicate assertions.
- Preserve type tests whenever inference, narrowing, or optionality changes.
