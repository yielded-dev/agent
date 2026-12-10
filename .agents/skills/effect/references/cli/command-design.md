# Command design

Model the CLI's public surface as a typed contract: small root command, shared parent flags, focused subcommands, and Effect handlers.

```ts
import { Effect } from "effect";
import { Argument, Command, Flag } from "effect/cli";

const workspace = Flag.String("workspace").pipe(
  Flag.withAlias("w"),
  Flag.withDescription("Workspace to operate on"),
  Flag.withDefault("personal"),
);

const root = Command.make("acme").pipe(
  Command.withSharedFlags({
    workspace,
    verbose: Flag.Boolean("verbose").pipe(
      Flag.withAlias("v"),
      Flag.withDescription("Print diagnostic output"),
    ),
  }),
  Command.withDescription("Operate Acme projects"),
);

const deploy = Command.make(
  "deploy",
  {
    environment: Argument.String("environment").pipe(
      Argument.withDescription("Target environment"),
    ),
    dryRun: Flag.Boolean("dry-run").pipe(
      Flag.withDescription("Show the deployment plan without applying it"),
    ),
    json: Flag.Boolean("json").pipe(Flag.withDescription("Print machine-readable JSON")),
  },
  Effect.fn("deployCommand")(function* ({ dryRun, environment, json }) {
    const shared = yield* root;
    const deployments = yield* Deployments;
    const plan = yield* deployments.plan({ environment, workspace: shared.workspace });

    if (dryRun) return yield* renderPlan(plan, { json });

    const result = yield* deployments.apply(plan);
    return yield* renderDeployment(result, { json });
  }),
).pipe(
  Command.withDescription("Deploy a workspace"),
  Command.withExamples([
    {
      command: "acme --workspace team deploy production --dry-run",
      description: "Preview a production deployment",
    },
  ]),
);

export const command = root.pipe(Command.withSubcommands([deploy]));
```

## Input and help

- Use arguments for essential positional identity and named flags for optional or ambiguous inputs.
- Document public commands, arguments, and non-obvious flags; add examples for quoting, shared flags, or non-obvious combinations.
- Put cross-command inputs in `Command.withSharedFlags` and yield the parent command instead of re-parsing or reading globals.
- Use `Flag.Literals` for closed vocabularies and schemas for structured JSON, file, or environment values.
- Keep aliases additive and never reuse a short flag for two concepts along one command path.

## Interactive and automated use

- Make every required value supplyable non-interactively; a fallback `Prompt` must never be the sole input path.
- Prompt only when deterministic discovery cannot choose safely, summarizing detected state and the exact mutation before asking.
- Pair destructive commands with a real plan/apply split so `--dry-run` runs real discovery and planning while skipping writes.
- Require explicit `--yes` (or an equivalent authorization flag) for non-interactive destructive paths that cannot prompt.

## Output contract

- Render human and machine output through separate renderers over the same result.
- In `--json` mode, write one documented schema-encoded value to stdout with no headings, spinners, progress, or warnings.
- Send diagnostics and failures to stderr, keeping human output concise and self-explanatory.
- Hide stack traces for expected failures; preserve causes for logs and tests, and render an actionable message at the executable edge.
