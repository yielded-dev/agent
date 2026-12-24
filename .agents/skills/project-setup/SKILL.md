---
name: project-setup
description: Set up TypeScript repositories or workspace packages and integrate their tooling, Effect services, and Cloudflare deployment boundaries.
metadata:
  source: "https://github.com/danieljvdm/dev-kit/tree/2bda762e1573fbfdaf5c5aa6c06abe952d812a0b/skills/dev-kit"
  source_commit: "2bda762e1573fbfdaf5c5aa6c06abe952d812a0b"
  source_skill: "dev-kit"
---

# Project setup

Start from the existing repository, package boundaries, and commands, leaving ordinary repository-owned files. Dan's defaults for new backend work are Cloudflare and Effect, Alchemy for infrastructure, and Vite+ for TypeScript tooling; preserve established choices unless changing them is in scope.

## References

- **Scaffold a repository or add a workspace package:** [repository setup](references/repository-setup.md).
- **Vite+ and TypeScript foundation:** [TypeScript defaults](references/default-typescript-repository.md).
- **Worker API setup:** [Cloudflare API setup](references/cloudflare-worker-api.md).
- **Effect implementation:** [Effect](../effect/SKILL.md).
- **Infrastructure or temporary test stacks:** [Alchemy](../alchemy/SKILL.md).
- **Reusable capabilities:** [library-first](../library-first/SKILL.md).
- **Shared validation and benchmark commands:** [feedback-loops](../feedback-loops/SKILL.md).

## Standalone rule

Generated projects must run independently of this skill catalog and the Dev Kit CLI. Keep version-sensitive API guidance in installed dependencies, and verify changed entrypoints using the project's own commands.
