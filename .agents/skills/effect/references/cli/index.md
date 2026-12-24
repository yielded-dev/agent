# Effect scripts and CLIs

Use Effect for new executable TypeScript scripts in an Effect repository. Small maintenance edits to an existing script do not require converting it to Effect; migrate only when requested or needed. A help-text-only edit only requires checking the declared entrypoint and help output.

## Choose the reference

- Public arguments, flags, or subcommands: [command design](command-design.md).
- Files, environment, terminal, subprocesses, or runtime differences: [processes and platform](processes-and-platform.md).
- Executable startup, import safety, or verification: [entrypoints and testing](entrypoints-and-testing.md).

## Boundaries

- **Platform services and simplicity.** Use Effect platform services for capabilities, isolating any missing runtime call in a typed Effect adapter. Fixed scripts with no public command syntax need no command tree.
- **Layer ownership.** Arguments and flags own CLI input; schemas own structured I/O; handlers adapt input and presentation; services own behavior; Layers supply capabilities; one executable edge owns runtime, signals, and nonzero failure exits with typed expected failures.
- **Automation-safe I/O.** Keep stdout clean for machine-readable output and send diagnostics to stderr. Every required input must be passable non-interactively; prompt only on intentionally interactive paths, and expose a preview or dry-run for consequential mutations while honoring existing authorization.
- **Entrypoint verification.** Verify changed behavior through the declared entrypoint.
