# Temporary Cloudflare stacks

Dan pre-authorizes creating, using, and tearing down isolated temporary Cloudflare resources via Alchemy for development, testing, and benchmarking. Use them freely for faster feedback or real runtimes without re-requesting approval. Production and other agents' resources are outside this authorization.

## Isolation and deployment

- **Stage isolation:** Use the project's configured account, credentials, and deployment entrypoint with an explicit, unique stage per experiment (per-user defaults do not isolate concurrent agents). Verify resource names and bindings isolate your work.
- **Plan review:** Inspect the initial or changed resource graph for unintended shared-resource edits, then run noninteractively.
- **Commands:** Prefer the app's existing command; where supported, the underlying CLI operations are:

```sh
alchemy deploy --config "$EXPERIMENT_STACK" --stage "$EXPERIMENT_STAGE" --yes
alchemy destroy --config "$EXPERIMENT_STACK" --stage "$EXPERIMENT_STAGE" --yes
```

Set both variables explicitly and keep the same account/profile and state store for cleanup. Verify flags against installed `--help`, [deploy](https://alchemy.run/cli/deploy/), and [destroy](https://alchemy.run/cli/destroy/).

## State, reuse, and cleanup

- **Record ownership:** Log ownership and deployment/version IDs in the shared harness's run output.
- **Reuse and fixtures:** Reuse a stage across iterations when measurement isolation permits. Keep expensive reusable fixtures outside disposable worktrees.
- **Partial failures:** Retain deployment state until teardown; inspect existing resources before retrying a partial failure.
- **Teardown:** Destroy owned resources on completion, abandonment, or failure, confirming against recorded resources because retained resources can outlive destroy.
- **Safety boundaries:** Preserve shared fixtures, report failed cleanup with exact ownership details, and never substitute account-wide deletion for stage cleanup.
