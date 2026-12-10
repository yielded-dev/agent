# Entrypoints and testing

Separate command definition from execution so importing a command module never parses `process.argv`, starts fibers, or exits the process. For a fixed CI or automation script with no public command syntax, export its Effect workflow and provide platform Layers in a thin executable entrypoint using the same `runMain`, typed failure, platform service, and import-safety rules (no artificial `Command` tree needed).

```ts
// src/cli/command.ts
export const command = root.pipe(Command.withSubcommands([deploy, status]));

// src/bin/acme.ts
import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Effect } from "effect";
import { Command } from "effect/cli";
import { command } from "../cli/command";

const program = Command.run(command, { version: VERSION }).pipe(
  Effect.scoped,
  Effect.provide(ApplicationLive),
  Effect.provide(NodeServices.layer),
);

NodeRuntime.runMain(program, { disableErrorReporting: true });
```

- Pair `BunRuntime` with `BunServices` when Bun owns the executable.
- Let `runMain` own signals, interruption, and process exit; never call `Effect.runPromise`, `process.exit`, or runtime globals inside command handlers.
- For custom expected-error formatting, catch and render immediately before `runMain` while preserving CLI control-flow errors (such as help output).

## Choose a verification boundary

Pick only the boundary matching the changed behavior (not a mandatory three-part suite):

1. **Application services:** test directly with deterministic Layers for domain success, expected failure, interruption, and plan/apply separation without argument parsing.
2. **Command handlers:** test through their services when input mapping or output-mode selection carries real logic.
3. **Real executable:** spawn via Effect child-process APIs with explicit `cwd`, captured stdout/stderr, controlled env, and the repo's real launcher (bypassing the declared entrypoint does not prove user-facing behavior). Select relevant cases:
   - root and changed-command `--help`;
   - representative valid arguments and flags;
   - missing or invalid input returning a non-zero exit;
   - one expected operational failure with an actionable message;
   - exact JSON stdout with no prose contamination;
   - dry-run proving no writes occurred;
   - interactive and non-interactive confirmation behavior.

## Completion checks

- Include every executable TypeScript entrypoint in a checked project.
- Run the repository's formatter, linter, typechecker, and relevant tests.
- Run `--help` and a harmless dry-run or read-only command through the real entrypoint outside the source module.
- Verify non-zero exits for parse errors and expected operational failures.
