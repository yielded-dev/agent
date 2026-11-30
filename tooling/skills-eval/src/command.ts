import { OpenAiClient, OpenAiLanguageModel } from "@effect/ai-openai";
import { Config, Console, Effect, FileSystem, Layer, Option, Path, Schema } from "effect";
import { Command, Flag } from "effect/cli";
import { FetchHttpClient } from "effect/http";

import { EvalReport, SCENARIO_IDS, SkillsEvalError, type ScenarioId } from "./contracts.ts";
import { runEvaluation } from "./runner.ts";
import { makeScenarios } from "./scenarios.ts";

const openAiClientLayer = OpenAiClient.layerConfig({
  apiKey: Config.Redacted("OPENAI_API_KEY"),
}).pipe(Layer.provide(FetchHttpClient.layer));

const encodeReportPretty = Schema.encodeEffect(Schema.fromJsonString(EvalReport, { space: 2 }));

const ValidationSummary = Schema.Struct({
  version: Schema.Literal("skills-eval-v1"),
  liveEvaluation: Schema.Literal(false),
  seed: Schema.Natural,
  scenarios: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      description: Schema.String,
      skills: Schema.Array(Schema.String),
    }),
  ),
});

const encodeValidationSummary = Schema.encodeEffect(
  Schema.fromJsonString(ValidationSummary, { space: 2 }),
);

export const command = Command.make(
  "skills-eval",
  {
    scenario: Flag.Literals("scenario", [...SCENARIO_IDS, "all"] as const).pipe(
      Flag.withDefault("all"),
      Flag.withDescription("Run one scenario or all scenarios."),
    ),
    model: Flag.String("model").pipe(
      Flag.optional,
      Flag.withDescription("OpenAI model ID, or SKILLS_EVAL_MODEL (default: gpt-6.1-sol)."),
    ),
    effort: Flag.Literals("effort", ["low", "medium", "high"]).pipe(
      Flag.withDefault("low"),
      Flag.withDescription("Reasoning effort sent to OpenAI."),
    ),
    seed: Flag.Int("seed").pipe(
      Flag.withSchema(Schema.Natural.check(Schema.isLessThanOrEqualTo(1_000_000))),
      Flag.withDefault(17),
      Flag.withDescription("Seed for deterministic reference codes."),
    ),
    outputDirectory: Flag.Directory("output-dir").pipe(
      Flag.optional,
      Flag.withDescription("Optional directory to write report.json."),
    ),
    validate: Flag.Boolean("validate").pipe(
      Flag.withDefault(false),
      Flag.withDescription(
        "Validate scenario definitions without credentials or model calls. Not a passing live eval.",
      ),
    ),
  },
  Effect.fn("SkillsEval.command")(function* (options) {
    const selected: ScenarioId | undefined =
      options.scenario === "all" ? undefined : options.scenario;

    if (options.validate) {
      const scenarios = makeScenarios(options.seed, selected);

      const rendered = yield* encodeValidationSummary({
        version: "skills-eval-v1",
        liveEvaluation: false,
        seed: options.seed,
        scenarios: scenarios.map((scenario) => ({
          id: scenario.id,
          description: scenario.description,
          skills: [...scenario.skillNames],
        })),
      });

      yield* Console.log(rendered);

      return;
    }

    const liveEnabled = yield* Config.String("EFFECT_AGENT_LIVE").pipe(
      Config.withDefault(""),
      Effect.map((value) => value === "1"),
    );

    if (!liveEnabled) {
      return yield* SkillsEvalError.make({
        stage: "configuration",
        message: "Set EFFECT_AGENT_LIVE=1 to run paid live model evaluations, or pass --validate.",
      });
    }

    const modelName = Option.isSome(options.model)
      ? options.model.value
      : yield* Config.String("SKILLS_EVAL_MODEL").pipe(Config.withDefault("gpt-6.1-sol"));

    const liveModel = OpenAiLanguageModel.model(modelName, {
      max_output_tokens: 2_048,
      reasoning: { effort: options.effort },
      store: false,
      strictJsonSchema: true,
    });

    const report = yield* runEvaluation({
      modelName,
      seed: options.seed,
      scenario: selected,
      modelForScenario: () => liveModel,
    }).pipe(Effect.provide(openAiClientLayer));

    const formatted = yield* encodeReportPretty(report);

    if (Option.isSome(options.outputDirectory)) {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const dir = options.outputDirectory.value;

      yield* fs.makeDirectory(dir, { recursive: true });
      yield* fs.writeFileString(path.join(dir, "report.json"), `${formatted}\n`);
    }

    yield* Console.log(formatted);

    if (!report.passed) {
      return yield* SkillsEvalError.make({
        stage: "grading",
        message: `Skills evaluation failed: ${report.scenarios
          .filter((scenario) => !scenario.passed)
          .map((scenario) => scenario.scenario)
          .join(", ")}`,
      });
    }
  }),
);
