import { Clock, Effect, Exit, Schema, Stream } from "effect";

import {
  CompactionObservation,
  EvalReport,
  ScenarioReport,
  ToolCallObservation,
  type ScenarioId,
} from "./contracts.ts";
import { makeScenarios, type EvalModelLayer, type SkillsScenario } from "./scenarios.ts";

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Json));

export const runScenario = Effect.fn("SkillsEval.runScenario")(function* <R>(
  scenario: SkillsScenario,
  model: EvalModelLayer<R>,
) {
  const startedAt = yield* Clock.currentTimeMillis;
  const declaredParameters = new Map<string, Schema.Json>();
  const toolCalls: Array<ToolCallObservation> = [];
  const compactions: Array<CompactionObservation> = [];
  let output: Schema.Json | undefined;
  let turns = 0;
  let inputTokens = 0;
  let outputTokens = 0;

  const exit = yield* scenario.runStream(model).pipe(
    Stream.tap((event) =>
      Effect.sync(() => {
        switch (event._tag) {
          case "ToolCallDeclared": {
            declaredParameters.set(event.toolCallId, event.parameters);
            break;
          }
          case "ToolCallSucceeded": {
            toolCalls.push(
              ToolCallObservation.make({
                index: toolCalls.length,
                toolName: event.toolName,
                parameters: declaredParameters.get(event.toolCallId) ?? {},
                succeeded: true,
                afterCompactionCount: compactions.length,
              }),
            );
            break;
          }
          case "ToolCallFailed": {
            toolCalls.push(
              ToolCallObservation.make({
                index: toolCalls.length,
                toolName: event.toolName,
                parameters: declaredParameters.get(event.toolCallId) ?? {},
                succeeded: false,
                afterCompactionCount: compactions.length,
              }),
            );
            break;
          }
          case "CompactionPerformed": {
            compactions.push(
              CompactionObservation.make({
                turn: event.turn,
                kind: event.kind,
                tokensBeforeEstimate: event.tokensBeforeEstimate,
                tokensAfterEstimate: event.tokensAfterEstimate,
              }),
            );
            break;
          }
          case "TurnCompleted": {
            turns = Math.max(turns, event.turn);
            break;
          }
          case "RunCompleted": {
            output = event.output;
            turns = event.turns;
            inputTokens = event.usage?.inputTokens ?? inputTokens;
            outputTokens = event.usage?.outputTokens ?? outputTokens;
            break;
          }
          case "RunFailed": {
            inputTokens = event.usage?.inputTokens ?? inputTokens;
            outputTokens = event.usage?.outputTokens ?? outputTokens;
            break;
          }
          default:
            break;
        }
      }),
    ),
    Stream.runDrain,
    Effect.exit,
  );

  const durationMs = Math.max(0, (yield* Clock.currentTimeMillis) - startedAt);
  const error = Exit.isFailure(exit) ? String(exit.cause) : undefined;
  const checks = scenario.grade({ output, toolCalls, compactions });
  const passed = error === undefined && checks.every((item) => item.passed);

  return ScenarioReport.make({
    scenario: scenario.id,
    passed,
    durationMs,
    turns,
    inputTokens,
    outputTokens,
    toolCalls,
    compactions,
    checks,
    ...(output === undefined ? {} : { output }),
    ...(error === undefined ? {} : { error }),
  });
});

export interface RunEvaluationOptions<R> {
  readonly modelName: string;
  readonly seed: number;
  readonly scenario?: ScenarioId | undefined;
  readonly modelForScenario: (scenario: SkillsScenario) => EvalModelLayer<R>;
}

export const runEvaluation = Effect.fn("SkillsEval.runEvaluation")(function* <R>(
  options: RunEvaluationOptions<R>,
) {
  const scenarios = makeScenarios(options.seed, options.scenario);
  const reports: Array<ScenarioReport> = [];

  for (const scenario of scenarios) {
    const report = yield* runScenario(scenario, options.modelForScenario(scenario));

    reports.push(report);
  }

  return EvalReport.make({
    version: "skills-eval-v1",
    model: options.modelName,
    seed: options.seed,
    passed: reports.every((report) => report.passed),
    scenarios: reports,
  });
});

export const encodeEvalReport = (report: EvalReport): string =>
  encodeJson(Schema.encodeSync(EvalReport)(report) as Schema.Json);
