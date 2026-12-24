# Processes and platform services

Use Effect platform services inside CLI workflows. Keep direct `node:*`, Bun globals, `process`, filesystem calls, and shell execution inside explicit boundary adapters, and use Effect platform runtime/service APIs at the executable edge.

## Own subprocess behavior in a service

```ts
import { Context, Effect, Layer, Schema, String } from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";

export class ToolError extends Schema.TaggedError<ToolError>()("ToolError", {
  command: Schema.String,
  cause: Schema.Defect(),
}) {}

export class Tools extends Context.Service<
  Tools,
  {
    readonly gitVersion: Effect.Effect<string, ToolError>;
    changedFiles(baseRef: string): Effect.Effect<ReadonlyArray<string>, ToolError>;
  }
>()("app/Tools") {
  static readonly layer = Layer.effect(
    Tools,
    Effect.gen(function* () {
      const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const gitVersion = spawner.string(ChildProcess.make("git", ["--version"])).pipe(
        Effect.map(String.trim),
        Effect.mapError((cause) => new ToolError({ command: "git --version", cause })),
      );
      const changedFiles = Effect.fn("Tools.changedFiles")(function* (baseRef: string) {
        return yield* spawner
          .lines(ChildProcess.make("git", ["diff", "--name-only", `${baseRef}...HEAD`]))
          .pipe(
            Effect.mapError(
              (cause) =>
                new ToolError({ command: `git diff --name-only ${baseRef}...HEAD`, cause }),
            ),
          );
      });

      return Tools.of({ changedFiles, gitVersion });
    }),
  );
}
```

- **Safe invocation.** Pass executable and arguments separately to `ChildProcess.make`; never build a shell command from user input. Set `cwd` explicitly when repository identity matters, pass `env` narrowly, and choose `extendEnv` deliberately so tests and CI do not inherit ambient machine state.
- **Choose the narrowest spawner operation:**
  - `string`: bounded complete output.
  - `lines`: bounded line-oriented output.
  - `spawn` with a scoped handle: streaming, interactive, or exit-code-sensitive work.
  - `ChildProcess.pipeTo`: pipelines without invoking a shell.
- **Scoped handles and typed errors.** With `spawn`, drain stdout/stderr to avoid deadlocks, inspect `handle.exitStatus` to distinguish exit codes from signals, and wrap the lifetime in `Effect.scoped`. Map platform failures once into an operation-specific error rather than leaking a generic subprocess error.

## Keep the runtime choice at the edge

Application services may require `FileSystem`, `Path`, `Terminal`, or `ChildProcessSpawner`, but must not import `NodeServices` or `BunServices`. Provide the platform Layer only in the executable entrypoint so workflows stay reusable and testable with deterministic substitutes.
