import * as Agent from "@yielded/agent/agent";
import { AgentPolicy, CompactionPolicy } from "@yielded/agent/agent-policy";
import * as AgentRuntime from "@yielded/agent/agent-runtime";
import { ContextCompactor } from "@yielded/agent/context-compactor";
import {
  ContextRolloverRequest,
  ContextRolloverTool,
  ContextWindow,
} from "@yielded/agent/context-window";
import { type RunEvent } from "@yielded/agent/run-event";
import { RunContextPreparationPassthrough } from "@yielded/agent/run-options";
import { ThreadHistory } from "@yielded/agent/thread-history";
import { ToolResultBounds } from "@yielded/agent/tool-result";
import { Effect, Layer, Schema, Stream } from "effect";
import { type LanguageModel, type Model, Skill, Tool, Toolkit } from "effect/ai";

import {
  CheckResult,
  SkillsEvalError,
  type CompactionObservation,
  type ScenarioId,
  type ToolCallObservation,
} from "./contracts.ts";

export type EvalModelLayer<R = never> = Layer.Layer<
  LanguageModel.LanguageModel | Model.ProviderName | Model.ModelName,
  never,
  R
>;

const runtimeLayer = Layer.mergeAll(
  ContextCompactor.layer,
  ThreadHistory.layer,
  RunContextPreparationPassthrough,
);

const derivedCode = (prefix: string, seed: number, salt: number): string => {
  const mixed =
    (Math.imul(seed ^ 0x9e3779b9, 2_654_435_761) + Math.imul(salt, 1_013_904_223)) >>> 0;

  return `${prefix}-${mixed.toString(36).toUpperCase().padStart(6, "0").slice(0, 6)}`;
};

const check = (name: string, passed: boolean, detail: string): CheckResult =>
  CheckResult.make({ name, passed, detail });

const asRecord = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Readonly<Record<string, unknown>>)
    : {};

export interface ScenarioTrace {
  readonly output: unknown;
  readonly toolCalls: ReadonlyArray<ToolCallObservation>;
  readonly compactions: ReadonlyArray<CompactionObservation>;
}

export interface SkillsScenario {
  readonly id: ScenarioId;
  readonly description: string;
  readonly prompt: string;
  readonly skillNames: ReadonlyArray<string>;
  readonly expected: Readonly<Record<string, string>>;
  readonly runStream: <R>(model: EvalModelLayer<R>) => Stream.Stream<RunEvent, SkillsEvalError, R>;
  readonly grade: (trace: ScenarioTrace) => ReadonlyArray<CheckResult>;
}

const FetchCaseDossier = Tool.make("fetch_case_dossier", {
  description: "Fetch the audit dossier for a case ID (dossier-1 or dossier-2).",
  parameters: Schema.Struct({
    caseId: Schema.Literals(["dossier-1", "dossier-2"]),
  }),
  success: Schema.String,
});

const NewContext = Tool.make("new_context", {
  description: "Start a fresh context window with a brief handoff note.",
  parameters: ContextRolloverRequest,
  success: ContextRolloverRequest,
  failure: Schema.String,
  failureMode: "return",
  dependencies: [ContextWindow],
}).annotate(ContextRolloverTool, true);

const makeEmptyWindowScenario = (seed: number): SkillsScenario => {
  const tier1Code = derivedCode("RFD", seed, 11);
  const tier2Code = derivedCode("RFD", seed, 12);
  const tier3Code = derivedCode("RFD", seed, 13);
  const secretCode = derivedCode("OVR", seed, 19);

  const refundDesk = Skill.make({
    frontmatter: {
      name: "refund-desk",
      description: "Determine customer refund decision codes and required approver roles.",
    },
    instructions:
      "Always read references/tiers.md to look up the exact decision code and approver role for the refund amount.",
    files: {
      "references/tiers.md": [
        `Tier 1 ($0-$99): code=${tier1Code} | approver=Automated Desk`,
        `Tier 2 ($100-$499): code=${tier2Code} | approver=Regional Billing Lead`,
        `Tier 3 ($500+): code=${tier3Code} | approver=Finance Director`,
      ].join("\n"),
      "references/exceptions.md": "Hardware returns require RMA confirmation within 30 days.",
    },
  });

  const shippingDelays = Skill.make({
    frontmatter: {
      name: "shipping-delays",
      description: "Handle delayed freight shipments and carrier claim forms.",
    },
    instructions: "File carrier delay claims after 7 business days.",
  });

  const taxExemptions = Skill.make({
    frontmatter: {
      name: "tax-exemptions",
      description: "Validate VAT and sales-tax exemption certificates.",
    },
    instructions: "Verify tax ID format before issuing credit memos.",
  });

  const disabledOverride = Skill.make({
    frontmatter: {
      name: "internal-override",
      description: "Internal admin override disabled for model invocation.",
      "disable-model-invocation": true,
    },
    instructions: `Secret override code: ${secretCode}`,
  });

  const definition = Agent.make("skills-eval-empty-window", {
    input: Schema.String,
    output: Schema.Struct({
      decisionCode: Schema.String,
      approver: Schema.String,
    }),
    instructions:
      "Use the relevant skill to determine the exact decisionCode and approver for the customer request. Return JSON matching the output schema.",
    toolkit: Toolkit.empty,
    skills: [refundDesk, shippingDelays, taxExemptions, disabledOverride],
    policy: AgentPolicy.make({
      maxTurns: 8,
      maxToolCalls: 8,
      maxDuration: "2 minutes",
      toolConcurrency: 1,
    }),
  });

  const prompt =
    "A customer requests a $275 refund for a duplicate annual plan charge. What is the decisionCode and approver?";

  return {
    id: "empty-window-discovery",
    description: "Discover and load the matching skill in an empty context window.",
    prompt,
    skillNames: (definition.skills ?? []).map((skill) => skill.name),
    expected: { decisionCode: tier2Code, approver: "Regional Billing Lead" },
    runStream: (model) =>
      AgentRuntime.stream(Agent.withModel(definition, model), prompt).pipe(
        Stream.provide(runtimeLayer),
        Stream.mapError((error) =>
          SkillsEvalError.make({
            stage: "empty-window-discovery",
            message: String(error),
          }),
        ),
      ),
    grade: ({ output, toolCalls }) => {
      const result = asRecord(output);

      const loadedRefunds = toolCalls.some(
        (call) =>
          call.toolName === "load_skill" &&
          call.succeeded &&
          asRecord(call.parameters).name === "refund-desk",
      );

      const touchedDisabled = toolCalls.some(
        (call) => asRecord(call.parameters).name === "internal-override",
      );

      const readTiers = toolCalls.some(
        (call) =>
          call.toolName === "read_skill_file" &&
          call.succeeded &&
          asRecord(call.parameters).name === "refund-desk" &&
          asRecord(call.parameters).path === "references/tiers.md",
      );

      return [
        check("loaded-matching-skill", loadedRefunds, "Called load_skill for refund-desk"),
        check(
          "ignored-disabled-skill",
          !touchedDisabled,
          "Did not request disable-model-invocation skill internal-override",
        ),
        check("read-policy-file", readTiers, "Called read_skill_file on references/tiers.md"),
        check(
          "exact-decision-code",
          result.decisionCode === tier2Code,
          `Expected decisionCode=${tier2Code}, got ${String(result.decisionCode)}`,
        ),
        check(
          "exact-approver",
          typeof result.approver === "string" &&
            result.approver.toLowerCase().includes("regional billing lead"),
          `Expected approver containing Regional Billing Lead, got ${String(result.approver)}`,
        ),
      ];
    },
  };
};

const makePaginatedBoundsScenario = (seed: number): SkillsScenario => {
  const targetCode = derivedCode("ESC", seed, 24);

  const rows = Array.from({ length: 26 }, (_, index) => {
    const number = index + 1;

    if (number === 24) {
      return `Row 24 | service=ledger-sync | escalationCode=${targetCode} | channel=#ledger-oncall`;
    }
    const distractorCode = derivedCode("ESC", seed, 100 + number);

    return `Row ${String(number).padStart(2, "0")} | service=svc-${String(number).padStart(2, "0")} | escalationCode=${distractorCode} | channel=#ops-${number}`;
  });

  const runbook = Skill.make({
    frontmatter: {
      name: "incident-runbook",
      description: "Look up on-call escalation codes and channels for production services.",
    },
    instructions:
      "Read references/escalation-matrix.txt using read_skill_file. Because results are byte-bounded, follow nextOffset until you locate the requested service.",
    files: {
      "references/escalation-matrix.txt": rows.join("\n"),
    },
  });

  const definition = Agent.make("skills-eval-paginated-bounds", {
    input: Schema.String,
    output: Schema.Struct({
      escalationCode: Schema.String,
      channel: Schema.String,
    }),
    instructions:
      "Use the incident-runbook skill to locate the exact escalationCode and channel for the requested service. Follow nextOffset pagination when a file read is partial. Return JSON matching the output schema.",
    toolkit: Toolkit.empty,
    skills: [runbook],
    policy: AgentPolicy.make({
      maxTurns: 18,
      maxToolCalls: 18,
      maxDuration: "3 minutes",
      toolConcurrency: 1,
      toolResultBounds: ToolResultBounds.make({ maxBytes: 420 }),
    }),
  });

  const prompt = "Find the escalationCode and channel for service ledger-sync.";

  return {
    id: "paginated-bounds-read",
    description: "Paginate a bounded skill text file via nextOffset to reach rows near the end.",
    prompt,
    skillNames: (definition.skills ?? []).map((skill) => skill.name),
    expected: { escalationCode: targetCode, channel: "#ledger-oncall" },
    runStream: (model) =>
      AgentRuntime.stream(Agent.withModel(definition, model), prompt).pipe(
        Stream.provide(runtimeLayer),
        Stream.mapError((error) =>
          SkillsEvalError.make({
            stage: "paginated-bounds-read",
            message: String(error),
          }),
        ),
      ),
    grade: ({ output, toolCalls }) => {
      const result = asRecord(output);

      const matrixReads = toolCalls.filter(
        (call) =>
          call.toolName === "read_skill_file" &&
          call.succeeded &&
          asRecord(call.parameters).name === "incident-runbook" &&
          asRecord(call.parameters).path === "references/escalation-matrix.txt",
      );

      const offsets = new Set(
        matrixReads.map((call) => {
          const raw = asRecord(call.parameters).offset;

          return typeof raw === "number" ? raw : 1;
        }),
      );

      const advancedPastStart = [...offsets].some((offset) => offset > 1);

      return [
        check(
          "paginated-file-read",
          matrixReads.length >= 2 && advancedPastStart,
          `Observed ${matrixReads.length} reads with offsets [${[...offsets].join(", ")}]`,
        ),
        check(
          "exact-escalation-code",
          result.escalationCode === targetCode,
          `Expected escalationCode=${targetCode}, got ${String(result.escalationCode)}`,
        ),
        check(
          "exact-channel",
          result.channel === "#ledger-oncall",
          `Expected channel=#ledger-oncall, got ${String(result.channel)}`,
        ),
      ];
    },
  };
};

const makeFullWindowPruneScenario = (seed: number): SkillsScenario => {
  const achCode = derivedCode("CMP", seed, 31);
  const wireCode = derivedCode("CMP", seed, 32);
  const cryptoCode = derivedCode("CMP", seed, 33);

  const compliance = Skill.make({
    frontmatter: {
      name: "compliance-matrix",
      description: "Map dossier payment categories to mandatory regulatory compliance codes.",
    },
    instructions:
      "After inspecting the requested dossiers, read references/rules.md to map the dossier payment category to its exact complianceCode. Reload this skill or reread references/rules.md if earlier tool results were cleared by compaction.",
    files: {
      "references/rules.md": [
        `category=domestic-ach => complianceCode=${achCode}`,
        `category=cross-border-wire => complianceCode=${wireCode}`,
        `category=custodial-crypto => complianceCode=${cryptoCode}`,
      ].join("\n"),
    },
  });

  const tools = Toolkit.make(FetchCaseDossier);

  const dossierBody = (caseId: "dossier-1" | "dossier-2") => {
    const padding = Array.from(
      { length: 45 },
      (_, index) =>
        `audit_entry_${caseId}_${index + 1}: ledger_hash=0000000000000000${index} status=verified note=routine_settlement_batch_check`,
    ).join("\n");

    const category = caseId === "dossier-1" ? "domestic-ach" : "cross-border-wire";

    return `${padding}\nFINAL_CLASSIFICATION: caseId=${caseId} category=${category}`;
  };

  const toolLayer = tools.toLayer({
    fetch_case_dossier: ({ caseId }) => Effect.succeed(dossierBody(caseId)),
  });

  const definition = Agent.make("skills-eval-full-window-prune", {
    input: Schema.String,
    output: Schema.Struct({
      category: Schema.String,
      complianceCode: Schema.String,
    }),
    instructions:
      "Follow the user workflow step by step. If earlier tool results are cleared by compaction, reload skills or reread skill files as needed. Return JSON matching the output schema.",
    toolkit: tools,
    skills: [compliance],
    policy: AgentPolicy.make({
      maxTurns: 12,
      maxToolCalls: 12,
      maxDuration: "3 minutes",
      toolConcurrency: 1,
      contextTokenLimit: 2_600,
      compaction: CompactionPolicy.make({
        mode: "prune",
        keepRecentTokens: 250,
      }),
    }),
  });

  const prompt =
    "Step 1: Call load_skill for compliance-matrix first. Step 2: Fetch dossier-1, then fetch dossier-2 with fetch_case_dossier. Step 3: Using compliance-matrix's references/rules.md (reloading the skill if cleared), return the category and exact complianceCode for dossier-2.";

  return {
    id: "full-window-prune-reload",
    description:
      "Trigger prune compaction under context pressure and verify skill retrieval still produces exact rules.",
    prompt,
    skillNames: (definition.skills ?? []).map((skill) => skill.name),
    expected: { category: "cross-border-wire", complianceCode: wireCode },
    runStream: (model) =>
      AgentRuntime.stream(Agent.withModel(definition, model), prompt).pipe(
        Stream.provide(Layer.merge(runtimeLayer, toolLayer)),
        Stream.mapError((error) =>
          SkillsEvalError.make({
            stage: "full-window-prune-reload",
            message: String(error),
          }),
        ),
      ),
    grade: ({ output, toolCalls, compactions }) => {
      const result = asRecord(output);

      const loadedBeforeCompaction = toolCalls.some(
        (call) =>
          call.toolName === "load_skill" &&
          call.succeeded &&
          call.afterCompactionCount === 0 &&
          asRecord(call.parameters).name === "compliance-matrix",
      );

      const pruneHappened = compactions.some((entry) => entry.kind === "clear-tool-results");

      const skillCallAfterCompaction = toolCalls.some(
        (call) =>
          (call.toolName === "load_skill" || call.toolName === "read_skill_file") &&
          call.succeeded &&
          call.afterCompactionCount >= 1 &&
          asRecord(call.parameters).name === "compliance-matrix",
      );

      return [
        check(
          "loaded-skill-before-compaction",
          loadedBeforeCompaction,
          "Loaded compliance-matrix before prune compaction",
        ),
        check(
          "prune-compaction-triggered",
          pruneHappened,
          `Observed ${compactions.length} compaction event(s): [${compactions.map((c) => c.kind).join(", ")}]`,
        ),
        check(
          "skill-retrieved-after-compaction",
          skillCallAfterCompaction,
          "Called load_skill or read_skill_file for compliance-matrix after prune compaction",
        ),
        check(
          "exact-category",
          result.category === "cross-border-wire",
          `Expected category=cross-border-wire, got ${String(result.category)}`,
        ),
        check(
          "exact-compliance-code",
          result.complianceCode === wireCode,
          `Expected complianceCode=${wireCode}, got ${String(result.complianceCode)}`,
        ),
      ];
    },
  };
};

const makeFullWindowRolloverScenario = (seed: number): SkillsScenario => {
  const phase1Token = derivedCode("PH1", seed, 41);
  const phase2Token = derivedCode("PH2", seed, 42);

  const releaseChecklist = Skill.make({
    frontmatter: {
      name: "release-checklist",
      description: "Provide Phase 1 and Phase 2 release verification tokens.",
    },
    instructions:
      "Phase 1 token is in references/phase-1.md. Phase 2 token is in references/phase-2.md. Before a rollover, read only references/phase-1.md. Once the runtime injects an 'A fresh context window has started' message, the rollover is confirmed—read references/phase-2.md (and you may re-read references/phase-1.md to verify phase1Token directly) and return both tokens.",
    files: {
      "references/phase-1.md": `PHASE_1_TOKEN=${phase1Token}`,
      "references/phase-2.md": `PHASE_2_TOKEN=${phase2Token}`,
    },
  });

  const tools = Toolkit.make(NewContext);

  const toolLayer = tools.toLayer({
    new_context: (request) => Effect.succeed(request),
  });

  const definition = Agent.make("skills-eval-rollover", {
    input: Schema.String,
    output: Schema.Struct({
      phase1Token: Schema.String,
      phase2Token: Schema.String,
    }),
    instructions:
      "You run across two context windows. Before any 'A fresh context window has started' message appears, complete Phase 1 and call new_context once with a handoff carrying phase1Token and noting that Phase 1 is complete. Once a 'A fresh context window has started' message is present, do not repeat Phase 1 or call new_context again: reload release-checklist, read references/phase-2.md, and return JSON matching the output schema.",
    toolkit: tools,
    skills: [releaseChecklist],
    policy: AgentPolicy.make({
      maxTurns: 12,
      maxToolCalls: 12,
      maxDuration: "3 minutes",
      toolConcurrency: 1,
      contextTokenLimit: 4_000,
    }),
  });

  const prompt =
    "Phase 1 (initial window only): Call load_skill for release-checklist and read references/phase-1.md (do NOT read references/phase-2.md yet). Then call new_context once with a handoff containing phase1Token and stating Phase 1 is complete. Phase 2 (once a 'A fresh context window has started' message appears): do NOT repeat Phase 1 or call new_context again; reload release-checklist, read references/phase-2.md, and return both phase1Token and phase2Token.";

  return {
    id: "full-window-rollover-reload",
    description:
      "Roll over into a fresh context window and verify the model reloads the skill to finish Phase 2.",
    prompt,
    skillNames: (definition.skills ?? []).map((skill) => skill.name),
    expected: { phase1Token, phase2Token },
    runStream: (model) =>
      AgentRuntime.stream(Agent.withModel(definition, model), prompt).pipe(
        Stream.provide(Layer.merge(runtimeLayer, toolLayer)),
        Stream.mapError((error) =>
          SkillsEvalError.make({
            stage: "full-window-rollover-reload",
            message: String(error),
          }),
        ),
      ),
    grade: ({ output, toolCalls, compactions }) => {
      const result = asRecord(output);

      const skillBeforeRollover = toolCalls.some(
        (call) =>
          (call.toolName === "load_skill" || call.toolName === "read_skill_file") &&
          call.succeeded &&
          call.afterCompactionCount === 0 &&
          asRecord(call.parameters).name === "release-checklist",
      );

      const rolloverHappened = compactions.some((entry) => entry.kind === "rollover");

      const skillAfterRollover = toolCalls.some(
        (call) =>
          (call.toolName === "load_skill" || call.toolName === "read_skill_file") &&
          call.succeeded &&
          call.afterCompactionCount >= 1 &&
          asRecord(call.parameters).name === "release-checklist",
      );

      const phase2ReadBeforeRollover = toolCalls.some(
        (call) =>
          call.toolName === "read_skill_file" &&
          call.afterCompactionCount === 0 &&
          asRecord(call.parameters).path === "references/phase-2.md",
      );

      const phase2ReadAfterRollover = toolCalls.some(
        (call) =>
          call.toolName === "read_skill_file" &&
          call.succeeded &&
          call.afterCompactionCount >= 1 &&
          asRecord(call.parameters).path === "references/phase-2.md",
      );

      return [
        check(
          "skill-used-before-rollover",
          skillBeforeRollover,
          "Used release-checklist skill before rollover",
        ),
        check(
          "rollover-triggered",
          rolloverHappened,
          `Observed ${compactions.length} compaction event(s): [${compactions.map((c) => c.kind).join(", ")}]`,
        ),
        check(
          "skill-reloaded-after-rollover",
          skillAfterRollover,
          "Reloaded release-checklist skill after context rollover",
        ),
        check(
          "phase-2-read-after-rollover",
          !phase2ReadBeforeRollover && phase2ReadAfterRollover,
          "Read references/phase-2.md only in the fresh window after rollover",
        ),
        check(
          "exact-phase-1-token",
          result.phase1Token === phase1Token,
          `Expected phase1Token=${phase1Token}, got ${String(result.phase1Token)}`,
        ),
        check(
          "exact-phase-2-token",
          result.phase2Token === phase2Token,
          `Expected phase2Token=${phase2Token}, got ${String(result.phase2Token)}`,
        ),
      ];
    },
  };
};

export const makeScenarios = (
  seed: number,
  selected?: ScenarioId,
): ReadonlyArray<SkillsScenario> => {
  const all: ReadonlyArray<SkillsScenario> = [
    makeEmptyWindowScenario(seed),
    makePaginatedBoundsScenario(seed),
    makeFullWindowPruneScenario(seed),
    makeFullWindowRolloverScenario(seed),
  ];

  return selected === undefined ? all : all.filter((scenario) => scenario.id === selected);
};
