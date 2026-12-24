# Architecture review and special passes

Use this when evaluating whether a large feature, branch, or subsystem is overbuilt, auditing durability/verification machinery, or running an explicitly requested pre-production no-legacy pass. A review produces a short memo (what to cut, what replaces it, what the reviewer gives up, and what stays) and stops there unless implementation is also requested.

## Investigate

1. **Pin the scope:** repository, reviewed head, and the real base and merge base for a branch or PR.
2. **Separate requirements from current behavior:** requirements come from the request, repo guidance, external contracts, persisted data, and real consumers.
3. **Inventory major mechanisms:** jobs, queues, state machines, stores, adapters, service boundaries, and dependencies. Cover them all or state what was skipped.
4. **Sketch from zero:** design the smallest solution that meets the requirements as if nothing existed yet, then diff against what exists.
5. **Trace the blast radius:** for each mechanism, ask what breaks if it vanishes, whether an existing owner can absorb it, and what else dies with it (callers, types, endpoints, UI states, tests, docs). Follow callers beyond the diff.
6. **Assign a verdict:** `cut`, `keep` (naming the requirement that needs it), or `your call` (naming the single hinge decision). Keeping is a fine outcome; never manufacture cuts.

## Size estimates

Estimate production lines removed and added per cut (such as `-370 / +180`) from actual files at the reviewed head, not the feature diff. Count shared deletions once, never sum alternatives, and write `?` when unknown. Moving code is not removing it.

## Durability, validation, and agent prompts

Apply this check whenever queues, journals, retries, validation layers, or multi-stage checks dominate the design:

- **Name the concrete failure:** a direct call with ordinary error handling is the default. Keep a queue, journal, receipt, or retry loop only when interruption, duplicate delivery, or uncertain external outcomes actually require it (see [operations and evolution](../../library-first/references/operations-and-evolution.md)).
- **Cut duplicate checks:** validate untrusted boundaries and required authorization once; drop checks and mirror-implementation tests that add no independent guarantee.
- **Audit agent prompts too:** remove mandatory serial proof steps or repeated reproductions that stall progress without reducing risk. Promote recurring checks to shared tooling via [feedback-loops](../../feedback-loops/SKILL.md).
- **Measure latency through useful completion:** offloading work to a slow retry queue can worsen end-to-end latency even if the initial request returns faster.

## Pre-production no-legacy pass

Run **only** when explicitly asked to remove legacy compatibility in pre-production code. First verify no production consumer or persisted shape depends on the old path; preserve any load-bearing path and explain why.

Inspect the branch (including untracked files) for adapters, deprecated aliases, dual reads/writes, old/new flags, and migration shims. Collapse onto the intended implementation and delete the retired flags, docs, and tests together. Judge the pass by retired paths and green checks, not deletion volume.

## Write the memo

For an interactive review page, copy [assets/review.html](../assets/review.html) and replace its bracketed text directly (no build step; keep the tap-to-pin and copy-answers script intact). Show in order: verdict and net lines, before/after flow per subsystem, one card per change (two sentences, one risk, short real diff from the reviewed revision), decisions phrased as concrete choices, and what stays or was skipped.

For a chat memo, use the same sections in plain Markdown (bold labels, no `###` headings, no `---` rules, no em dashes), and walk open calls one at a time via [decisions](../../decisions/SKILL.md).
