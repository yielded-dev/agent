# CLI selection and discovery

Use the repository's command entrypoints and installed versions.

## Tool boundaries

- **Alchemy:** Declares resources and manages deploy lifecycles. Update the owning declaration instead of creating a competing resource via CLI.
- **`cf`:** Inspects and operates Cloudflare APIs, including deployed profiling. Works alongside a Wrangler project without migrating it.
- **Wrangler:** Keep using wherever dev, binding types, or release scripts depend on it. Do not migrate a project just to inspect a resource.

See the [CLI overview](https://developers.cloudflare.com/cf/) for `cf`/Wrangler compatibility.

## Discovering `cf` commands

Search once with the action and resource type:

```sh
cf cli search "capture worker CPU profile"
```

- **Anonymous queries:** Never put account IDs, resource names, domains, credentials, or personal data in search queries.
- **Inspect once:** Pick the relevant command and read its `--help`. For generated API commands, replace the leading `cf` with `cf schema` to inspect request fields. Do not walk nested help trees or repeat near-identical searches ([agent command discovery](https://developers.cloudflare.com/cf/agents/)).

## Execution and output

- **Target and auth:** Resolve account, resource, and local vs. remote target before acting. Use existing credentials; `cf` does not inherit a Wrangler login ([authentication guide](https://developers.cloudflare.com/cf/get-started/) covers profiles and token automation).
- **Results and failures:** Parse structured output directly, check pagination for complete lists, and save binary output to an artifact. After a partial failure, inspect the outcome before retrying. Manage temporary-resource ownership and cleanup through [Alchemy's lifecycle](../../alchemy/references/temporary-stacks.md).
