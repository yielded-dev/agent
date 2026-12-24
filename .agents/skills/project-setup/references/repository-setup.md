# Repository setup

## Inspect

Classify the task as an empty repository, an established repository, or a new package in an established workspace. Read the files that establish:

- Package manager and workspace topology.
- Runtime and deployment targets.
- TypeScript inheritance and module boundaries.
- Formatting, linting, typechecking, tests, builds, and Git hooks.
- CI and release expectations.
- Existing agent instructions and skills.

For an empty repository, initialize Git and package metadata, install the toolchain, and read docs shipped by those dependencies before writing framework code.

## Model

- **Unified design:** Combine requested capabilities into one coherent repository model instead of patching isolated recipes (for example, Worker bindings, Effect compiler settings, generated ignores, and workspace typechecking should converge in the same TypeScript and Vite+ setup).
- **Proportional scope:** Ask about product or deployment choices that change package boundaries; derive routine names, paths, and scripts from local conventions.

## Apply

- **Ordinary files:** Write local, readable config with no generated ownership markers and no persistent preset dependency. Add dependencies only when the repository executes their code.
- **Entry sequence:** In established repos, integrate at natural seams while preserving working conventions. In empty repos, build the smallest runnable vertical slice before auxiliary tooling.
- **Effect setup:** Install via the repository's command authority and version policy. Declare Effect in importing packages (add to root only if root tooling needs it). Keep installed `node_modules/effect/src` and its complete `AGENTS.md` available and require reading them in the repo's agent instructions.
- **Agent instructions:** Derive from live project evidence: record command authority, Effect doc routing when used, and non-obvious boundaries. Omit discoverable script names and directory listings.

## Verify

1. Install through the package manager, run the full command authority, and exercise a runtime or build entrypoint for each new app.
2. Audit the diff for placeholder text, unused dependencies, stale generated paths, Dev Kit imports, and worktree-specific config.
3. Confirm the repository clones and runs without Dev Kit.
