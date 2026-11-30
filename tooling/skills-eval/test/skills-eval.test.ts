import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Stream } from "effect";
import { LanguageModel, Model, type Response } from "effect/ai";

import { runEvaluation, runScenario } from "../src/runner.ts";
import { makeScenarios, type SkillsScenario } from "../src/scenarios.ts";

const usage = (input: number, output: number) => ({
  inputTokens: { total: input },
  outputTokens: { total: output },
});

const toolCall = (
  id: string,
  name: string,
  params: Record<string, unknown>,
  tokens = usage(150, 20),
): ReadonlyArray<Response.StreamPartEncoded> => [
  { type: "tool-call", id, name, params, providerExecuted: false },
  { type: "finish", reason: "tool-calls", usage: tokens },
];

const finalJson = (
  value: unknown,
  tokens = usage(200, 30),
): ReadonlyArray<Response.StreamPartEncoded> => [
  { type: "text-start", id: "answer" },
  { type: "text-delta", id: "answer", delta: JSON.stringify(value) },
  { type: "text-end", id: "answer" },
  { type: "finish", reason: "stop", usage: tokens },
];

const scripted = (
  steps: ReadonlyArray<ReadonlyArray<Response.StreamPartEncoded>>,
  name: string,
) => {
  let turn = 0;

  return Model.make(
    "scripted",
    name,
    Layer.effect(
      LanguageModel.LanguageModel,
      LanguageModel.make({
        generateText: () => Effect.succeed([]),
        streamText: () => Stream.fromIterable(steps[Math.min(turn++, steps.length - 1)] ?? []),
      }),
    ),
  );
};

const scriptFor = (scenario: SkillsScenario) => {
  switch (scenario.id) {
    case "empty-window-discovery":
      return scripted(
        [
          toolCall("c1", "load_skill", { name: "refund-desk" }),
          toolCall("c2", "read_skill_file", {
            name: "refund-desk",
            path: "references/tiers.md",
          }),
          finalJson({
            decisionCode: scenario.expected.decisionCode,
            approver: scenario.expected.approver,
          }),
        ],
        scenario.id,
      );
    case "paginated-bounds-read":
      return scripted(
        [
          toolCall("p1", "load_skill", { name: "incident-runbook" }),
          toolCall("p2", "read_skill_file", {
            name: "incident-runbook",
            path: "references/escalation-matrix.txt",
            offset: 1,
          }),
          toolCall("p3", "read_skill_file", {
            name: "incident-runbook",
            path: "references/escalation-matrix.txt",
            offset: 22,
          }),
          finalJson({
            escalationCode: scenario.expected.escalationCode,
            channel: scenario.expected.channel,
          }),
        ],
        scenario.id,
      );
    case "full-window-prune-reload":
      return scripted(
        [
          toolCall("f1", "load_skill", { name: "compliance-matrix" }, usage(200, 20)),
          toolCall("f2", "fetch_case_dossier", { caseId: "dossier-1" }, usage(1_400, 20)),
          toolCall("f3", "fetch_case_dossier", { caseId: "dossier-2" }, usage(2_400, 20)),
          toolCall(
            "f4",
            "read_skill_file",
            { name: "compliance-matrix", path: "references/rules.md" },
            usage(1_500, 20),
          ),
          finalJson(
            {
              category: scenario.expected.category,
              complianceCode: scenario.expected.complianceCode,
            },
            usage(900, 30),
          ),
        ],
        scenario.id,
      );
    case "full-window-rollover-reload":
      return scripted(
        [
          toolCall("r1", "load_skill", { name: "release-checklist" }),
          toolCall("r2", "read_skill_file", {
            name: "release-checklist",
            path: "references/phase-1.md",
          }),
          toolCall("r3", "new_context", {
            reason: "move to phase 2",
            handoff: `Phase 1 token: ${scenario.expected.phase1Token}`,
          }),
          toolCall("r4", "load_skill", { name: "release-checklist" }),
          toolCall("r5", "read_skill_file", {
            name: "release-checklist",
            path: "references/phase-2.md",
          }),
          finalJson({
            phase1Token: scenario.expected.phase1Token,
            phase2Token: scenario.expected.phase2Token,
          }),
        ],
        scenario.id,
      );
  }
};

describe("skills-eval harness", () => {
  it.effect("passes all four scenarios against compliant scripted models", () =>
    Effect.gen(function* () {
      const report = yield* runEvaluation({
        modelName: "scripted-skills-model",
        seed: 17,
        modelForScenario: scriptFor,
      });

      expect(report.scenarios).toHaveLength(4);
      for (const scenario of report.scenarios) {
        expect(scenario.error).toBeUndefined();
        expect(scenario.checks.filter((item) => !item.passed)).toEqual([]);
        expect(scenario.passed).toBe(true);
      }
      expect(report.passed).toBe(true);

      const pruneScenario = report.scenarios.find(
        (scenario) => scenario.scenario === "full-window-prune-reload",
      );

      expect(pruneScenario?.compactions.some((c) => c.kind === "clear-tool-results")).toBe(true);

      const rolloverScenario = report.scenarios.find(
        (scenario) => scenario.scenario === "full-window-rollover-reload",
      );

      expect(rolloverScenario?.compactions.some((c) => c.kind === "rollover")).toBe(true);
    }),
  );

  it.effect(
    "fails grading when the model guesses without loading the skill or skips rollover reload",
    () =>
      Effect.gen(function* () {
        const [emptyScenario] = makeScenarios(17, "empty-window-discovery");
        const [rolloverScenario] = makeScenarios(17, "full-window-rollover-reload");

        const guessedReport = yield* runScenario(
          emptyScenario!,
          scripted(
            [finalJson({ decisionCode: "RFD-GUESSED", approver: "Regional Billing Lead" })],
            "guesser",
          ),
        );

        expect(guessedReport.passed).toBe(false);
        expect(guessedReport.checks.find((c) => c.name === "loaded-matching-skill")?.passed).toBe(
          false,
        );
        expect(guessedReport.checks.find((c) => c.name === "exact-decision-code")?.passed).toBe(
          false,
        );

        const skippedReloadReport = yield* runScenario(
          rolloverScenario!,
          scripted(
            [
              toolCall("r1", "load_skill", { name: "release-checklist" }),
              toolCall("r2", "read_skill_file", {
                name: "release-checklist",
                path: "references/phase-1.md",
              }),
              toolCall("r3", "read_skill_file", {
                name: "release-checklist",
                path: "references/phase-2.md",
              }),
              toolCall("r4", "new_context", {
                reason: "rollover",
                handoff: "already read both",
              }),
              finalJson({
                phase1Token: rolloverScenario!.expected.phase1Token,
                phase2Token: rolloverScenario!.expected.phase2Token,
              }),
            ],
            "skip-reload",
          ),
        );

        expect(skippedReloadReport.passed).toBe(false);
        expect(
          skippedReloadReport.checks.find((c) => c.name === "skill-reloaded-after-rollover")
            ?.passed,
        ).toBe(false);
        expect(
          skippedReloadReport.checks.find((c) => c.name === "phase-2-read-after-rollover")?.passed,
        ).toBe(false);

        const invalidOutputReport = yield* runScenario(
          emptyScenario!,
          scripted([finalJson("not-an-object", usage(345, 67))], "invalid-output"),
        );

        expect(invalidOutputReport.passed).toBe(false);
        expect(invalidOutputReport.error).toBeDefined();
        expect(invalidOutputReport.inputTokens).toBe(345);
        expect(invalidOutputReport.outputTokens).toBe(67);
      }),
  );
});
