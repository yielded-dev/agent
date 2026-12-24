# Open or update the PR

Create requested PRs **ready for review** unless the user asked for a draft or there is a real readiness blocker. Routine CI and preview automation are not blockers; a general "do not merge or deploy" rule restricts agent-initiated merges and deployments, not normal PR checks.

Check authenticated push access first, then:

1. Check the base for conflicts and inspect the branch diff and working tree for stray edits. Reuse valid review and checks already run for unchanged inputs.
2. Use Conventional Commits for commits and PR title. Commit and push intended changes cleanly.
3. Open or update the PR with a terse body, useful visuals, and existing evidence. Pass multiline bodies with `gh pr create --body-file`.
4. Verify base/head, title, and body once with `gh pr view`. Run remaining local checks alongside CI on the pushed commit rather than delaying PR creation; fix and push failures as found.
5. Finish required local checks for the final revision before calling the work complete.

For critical-path changes, complete [measure-performance](../../measure-performance/SKILL.md) before calling the PR ready. When asked to "open" or "ready" an existing draft PR, transition it with `gh pr ready`. Opening a PR never authorizes merging it.

## Address review feedback

Assess findings with [review feedback](review-feedback.md). After edits, reread the diff, rerun affected checks, and update the title/body if scope moved. Keep authorized review replies self-contained.
