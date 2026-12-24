# Swarm patterns

Use a swarm when distinct coverage, independent alternatives, or breadth across disjoint angles justifies the coordination cost. Pick the smallest useful group; skip the swarm when a few files or one query settles it.

## Shapes

Declare the completion condition, required slices or selection rule, and expected output before spawning:

- **Coverage:** partition by component, hypothesis, platform, or review lens. Every required slice needs an owner and evidence.
- **Race:** give independent workers the same question and acceptance criteria, withholding sibling conclusions. Declare the selection rule up front (first acceptable, rank all, or best against named criteria).
- **Exploration:** assign distinct approaches to an unresolved design decision in isolated prototypes and compare against the same consumer constraints.
- **Audit (pinned SHA):** pin a commit SHA and fan out read-only workers by lens or area. Let passes overlap: **convergence on the same spot is a strong ranking signal.** Require each worker to try to **disprove** every finding first (guards, tests, comments) and cap output at ~6 findings so nothing pads.

## Briefs and evidence

- Name the exact artifact under review (commit SHA, diff + base, build, or captured output); hold writes or use an isolated snapshot if uncommitted files would drift.
- Require compact worker reports with concrete numbers, `file:line` pointers, and status `PASS`, `ISSUES`, or `BLOCKED` (listing checks actually run, findings, and gaps). Leave raw dumps on disk when large.
- Treat missing required checks or unsupported conclusions as open gaps; never silently count them as `PASS`.

## Synthesis and verification

- **One lossless strong pass:** feed the complete raw cheap-worker reports straight into one strong synthesis pass without pre-filtering or summarizing them, so contradictions survive.
- **Never echo unverified fast-worker claims:** even for a 1-worker lookup, gate numbers, quotes, and comparisons through the strong synthesis pass or direct source inspection before reporting them to the user.
- **Verify interactions and spikes:** when synthesis surfaces load-bearing guesses or risky claims, run a focused check or spike against the real system. Refill slots as independent work finishes instead of waiting on a straggler, stop unneeded race arms early, and verify combined behavior after integrating independent edits.

Return one consolidated answer: the result or selected approach and why, required coverage completed, material findings, and any missing slices or gaps.
