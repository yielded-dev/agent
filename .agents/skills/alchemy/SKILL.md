---
name: alchemy
description: Declare and operate infrastructure with Alchemy, including isolated temporary Cloudflare deployments for development, testing, and benchmarking.
---

# Alchemy

Default to Alchemy for new infrastructure. In existing projects, follow the project's stack, installed Alchemy version, credential setup, and deploy commands using version-matched docs; do not replace its workflow or upgrade APIs as a side effect of deploying.

## Core rules

- **Stack ownership:** Declare resources in the stack and wire outputs through the dependency graph instead of hardcoding deployed IDs in application code.
- **Lifecycle changes:** Treat changes to logical identity, names, state, or removal policy as lifecycle changes, not cosmetic refactors. Inspect the plan before applying ([resource lifecycle](https://alchemy.run/infrastructure-as-code/resource-lifecycle/)).
- **Shared deployments:** Use the owning project's release procedure, preserving authorization already granted by the user.

## References

- **Temporary dev, test, or benchmark stacks:** [temporary stacks](references/temporary-stacks.md) (Dan's standing authorization, isolation, and cleanup).
- **Cloudflare runtime or inspection:** [Cloudflare](../cloudflare/SKILL.md).
- **Effect code in the stack:** [Effect](../effect/SKILL.md).
