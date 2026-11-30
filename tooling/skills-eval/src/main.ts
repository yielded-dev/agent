import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Console, Effect, Schema } from "effect";
import { Command } from "effect/cli";

import { command } from "./command.ts";
import { SkillsEvalError } from "./contracts.ts";

const program = Command.run(command, { version: "1.0.0" }).pipe(
  Effect.tapError((error) =>
    Console.error(
      Schema.is(SkillsEvalError)(error)
        ? `${error.stage}: ${error.message}`
        : `Skills evaluation failed (${error._tag}). Check --help and required environment variables.`,
    ),
  ),
  Effect.scoped,
  Effect.provide(NodeServices.layer),
);

NodeRuntime.runMain(program, { disableErrorReporting: true });
