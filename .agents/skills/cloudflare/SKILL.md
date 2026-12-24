---
name: cloudflare
description: Build, review, or operate Cloudflare Workers, Durable Objects, and Sandbox SDK applications, including CLI operations and deployed observability.
license: Apache-2.0
metadata:
  source: "https://github.com/danieljvdm/dev-kit/tree/2bda762e1573fbfdaf5c5aa6c06abe952d812a0b/skills/cloudflare-workers"
  source_commit: "2bda762e1573fbfdaf5c5aa6c06abe952d812a0b"
  source_skill: "cloudflare-workers"
---

# Cloudflare Workers

Follow the repository's architecture, commands, installed types, and compatibility settings. Use current docs to check APIs, not as a reason to upgrade dependencies or compatibility dates during maintenance.

## References

- **Handlers, streams, bindings, and verification:** [Workers](references/workers.md).
- **Identity, storage, alarms, and WebSockets:** [Durable Objects](references/durable-objects.md).
- **Wrangler commands, environments, deploy, and secrets:** [Wrangler](references/wrangler.md).
- **Choosing `cf`, Wrangler, or Alchemy, and API discovery:** [CLI selection](references/cli.md).
- **Tracing, CPU profiling, and deployed measurements:** [observability](../o11y/SKILL.md) and its [Cloudflare reference](../o11y/references/cloudflare.md).
- **Effect HTTP services and bindings:** [Effect integration](../effect/references/api/cloudflare-workers.md).
- **Infrastructure declarations and lifecycle:** [Alchemy](../alchemy/SKILL.md).
- **Apps using `@cloudflare/sandbox`:** [Sandbox SDK](references/sandbox.md) (not needed for ordinary commands inside an agent sandbox).
- **Critical-path performance:** [measure-performance](../measure-performance/SKILL.md).

## Safety boundaries

- **Target resolution:** Confirm account, environment, and local vs. remote target before any mutation.
- **Preservation:** Keep deployed storage migrations, existing authorization, and host ownership of task containers, previews, authentication, and capability URLs intact.
- **Verification:** Exercise changed behavior at its actual runtime boundary.

Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
