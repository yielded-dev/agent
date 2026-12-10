# Operations and evolution

## Retries, recovery, and concurrent state

Apply this section only when the supported workflow actually requires retries, resumable work, or concurrent writers, or an observed failure demands them. A state-changing operation alone does not justify a recovery system.

- **Resume from observable state:** make partial work recognizable and cleanup ownership explicit so a crash never requires guessing what happened.
- **Real idempotency:** use a stable operation ID and the storage or provider's actual atomicity/dedupe guarantee. A separate read-then-write check does not prevent concurrent retries. If an external call may have succeeded before its response was lost, reconcile its outcome before retrying (or state the remaining uncertainty; never claim exactly-once without provider guarantees).
- **Separate before locking:** first check whether independent runs can own distinct keys, stages, or output paths and combine on read. When a shared invariant is real, enforce it structurally (single writer, transaction, atomic conditional update), not by prose convention.
- **Effect concurrency and errors:** give resources and child fibers an explicit `Scope` rather than detached Promises. Finalizers handle scope closure and interruption, not process loss; an in-memory `Semaphore` does not guard cross-worker storage. Keep expected failures typed, retry only classified safe failures, and preserve defects and interruption (see [Effect errors](../../effect/references/errors.md)).
- **Verify at the public boundary:** add a focused regression test for a reproduced failure rather than a speculative failure-injection matrix. Never turn runtime concurrency needs into a laptop-wide benchmark lock (see [temporary stacks](../../alchemy/references/temporary-stacks.md)).

## Evolving contracts and extracting packages

When a requirement no longer fits, ask what the design would look like if that requirement had existed from day one. Use the answer to pick the right ownership boundary and remove special-case coordination, then deliver the smallest coherent change in scope (this question does not authorize an unrequested rewrite).

- **One implementation:** adopt the library in the current app and delete the replaced duplicate. Fix shared defects in the owning library.
- **Coordinated internal migrations:** when all callers are controlled together, migrate callers and delete the obsolete internal path in the same change.
- **Real external compatibility:** check affected consumers, persisted shapes, wire formats, and rolling deployments before changing public contracts.
- **Milestone-paced verification:** batch dependent edits into checkable milestones and reuse valid evidence rather than running a full suite after every mechanical edit.
- **Extraction handoff:** account for runtime assets and dependencies if moving to another repo later, document usage and non-obvious guarantees beside the API, and follow the repo's publication and merge authorization policy.
