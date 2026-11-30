import { Schema } from "effect";

export const SCENARIO_IDS = [
  "empty-window-discovery",
  "paginated-bounds-read",
  "full-window-prune-reload",
  "full-window-rollover-reload",
] as const;

export const ScenarioId = Schema.Literals(SCENARIO_IDS);
export type ScenarioId = typeof ScenarioId.Type;

export const ReasoningEffort = Schema.Literals(["low", "medium", "high"]);
export type ReasoningEffort = typeof ReasoningEffort.Type;

export class SkillsEvalError extends Schema.TaggedError<SkillsEvalError>()("SkillsEvalError", {
  stage: Schema.NonEmptyString,
  message: Schema.NonEmptyString,
}) {}

export class CheckResult extends Schema.Class<CheckResult>("SkillsEval/CheckResult")({
  name: Schema.NonEmptyString,
  passed: Schema.Boolean,
  detail: Schema.String,
}) {}

export class ToolCallObservation extends Schema.Class<ToolCallObservation>(
  "SkillsEval/ToolCallObservation",
)({
  index: Schema.Natural,
  toolName: Schema.NonEmptyString,
  parameters: Schema.Json,
  succeeded: Schema.Boolean,
  afterCompactionCount: Schema.Natural,
}) {}

export class CompactionObservation extends Schema.Class<CompactionObservation>(
  "SkillsEval/CompactionObservation",
)({
  turn: Schema.Int.check(Schema.isGreaterThan(0)),
  kind: Schema.Literals(["clear-tool-results", "summarize", "rollover"]),
  tokensBeforeEstimate: Schema.Natural,
  tokensAfterEstimate: Schema.Natural,
}) {}

export class ScenarioReport extends Schema.Class<ScenarioReport>("SkillsEval/ScenarioReport")({
  scenario: ScenarioId,
  passed: Schema.Boolean,
  durationMs: Schema.Natural,
  turns: Schema.Natural,
  inputTokens: Schema.Natural,
  outputTokens: Schema.Natural,
  toolCalls: Schema.Array(ToolCallObservation),
  compactions: Schema.Array(CompactionObservation),
  checks: Schema.Array(CheckResult),
  output: Schema.optionalKey(Schema.Json),
  error: Schema.optionalKey(Schema.String),
}) {}

export class EvalReport extends Schema.Class<EvalReport>("SkillsEval/EvalReport")({
  version: Schema.Literal("skills-eval-v1"),
  model: Schema.NonEmptyString,
  seed: Schema.Natural,
  passed: Schema.Boolean,
  scenarios: Schema.Array(ScenarioReport),
}) {}
