---
name: effect
description: Build Effect UI components and React Atom clients, set up Effect, implement HTTP APIs and CLIs, and review architecture and error handling.
metadata:
  source: "https://github.com/danieljvdm/dev-kit/tree/2bda762e1573fbfdaf5c5aa6c06abe952d812a0b/skills/effect-development"
  source_commit: "2bda762e1573fbfdaf5c5aa6c06abe952d812a0b"
  source_skill: "effect-development"
---

# Effect development

Read the repository's `node_modules/effect/AGENTS.md` completely before writing or evaluating Effect code, then follow its relevant links. Installed declarations own version-sensitive APIs; examples below target Effect 4.2.0.

## Choose a reference

For client work, check imports and the entrypoint to identify the host before choosing a guide.

- React components using `@effect/atom-react`: [Effect Atom](references/atom/index.md).
- `effect/ui` components, queries, commands, Atom interop, or browser hydration: [Effect UI](references/ui.md).
- HTTP contracts, handlers, middleware, or server runtimes: [HTTP APIs](references/api/index.md).
- Scripts, CI automation, or command-line applications: [CLIs](references/cli/index.md).
- Error propagation, recovery, reporting, or cleanup failures: [error handling](references/errors.md).
- Trace/log instrumentation and OTLP export: [observability](../o11y/SKILL.md) and [Effect OTLP snippets](../o11y/references/effect-otlp.md).
- Requested architecture review or service-boundary refactor: [architecture](references/architecture/index.md).
- Adding Effect dependencies or agent guidance: [setup](references/setup.md).

## Scope rules

- **Build minimum behavior.** Use Effect's existing primitives; do not add policy layers, recovery machinery, or configuration for hypothetical uses.
- **Treat references as boundary guides, not checklists.** A component edit does not justify a server rewrite, architecture audit, or new committed test.
- **Cross-cutting work.** Use [library-first](../library-first/SKILL.md) for reusable contracts and [measure-performance](../measure-performance/SKILL.md) for critical-path changes or performance claims.
