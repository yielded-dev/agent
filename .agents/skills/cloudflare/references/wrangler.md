# Wrangler

Use the declared Wrangler version and repository entrypoint (`vp exec wrangler` or the repo task under Vite+). Check scripts, config, and installed `--help` before composing flags, and install a missing tool only when the task needs it.

## Configuration and local development

- **Config and types:** Locate the owning Worker config and environment before editing bindings. Prefer JSONC for new configs when it fits repo conventions; preserve existing formats during unrelated edits. Validate against the installed Wrangler schema and regenerate binding types through the repo's normal command.
- **Compatibility dates:** Keep the current compatibility date on routine edits. When upgrading, review the compatibility changes and verify affected behavior instead of automatically setting today's date.
- **Local dev:** Check local vs. remote binding settings first (enabled remote bindings hit real services during local dev). Keep private temporary servers separate from host-managed previews, and reuse an existing dev process when it exercises the change.
- **Script ownership:** Let repo scripts own ports, environment names, credential loading, and generated paths instead of creating a parallel workflow.

References:

- [Configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/)
- [Local development](https://developers.cloudflare.com/workers/development-testing/)

## Operations

- **Target inspection:** Confirm account, Worker/resource, environment, and local vs. remote target before acting. Environment flags do not guarantee every setting is inherited; inspect the effective config and bindings.
- **Deployments:** Follow the repository's release procedure and checks, keeping any deployment authorization already granted. Dry runs verify packaging and bindings, not runtime behavior or deployment authorization.
- **Destructive changes and rollbacks:** Preview the target and impact of deletions, migrations, or replacements, using existing backup/recovery procedures when needed. Inspect versions before rolling back, as code rollback may not revert data changes.
- **Partial failures:** After a timeout or partial failure, inspect the actual state before retrying and retry only missing work. Stop and report remaining state if access is unavailable, the target is ambiguous, or retrying could duplicate consequential work.
- **Credentials and reporting:** Pass credentials via protected input or the repo's secret integration, preserving existing auth instead of triggering interactive login. Report deployment and resource IDs without leaking secrets or private preview URLs.
