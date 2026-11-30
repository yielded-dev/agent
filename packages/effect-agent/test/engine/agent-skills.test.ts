import { expect, layer } from "@effect/vitest";
import * as Agent from "@yielded/agent/agent";
import { AgentPolicy, CompactionPolicy } from "@yielded/agent/agent-policy";
import * as AgentRuntime from "@yielded/agent/agent-runtime";
import { ContextCompactor } from "@yielded/agent/context-compactor";
import {
  ContextRolloverRequest,
  ContextRolloverTool,
  ContextWindow,
} from "@yielded/agent/context-window";
import { IdGenerator } from "@yielded/agent/id-generator";
import { RunId, ThreadId, TurnId } from "@yielded/agent/identifiers";
import { RunContextPreparationPassthrough } from "@yielded/agent/run-options";
import * as Subagent from "@yielded/agent/subagent";
import { SubagentPolicy } from "@yielded/agent/subagent";
import { SubagentReservationsMemoryLive } from "@yielded/agent/subagent-reservations";
import { ThreadHistory } from "@yielded/agent/thread-history";
import { RunToolVisibility } from "@yielded/agent/tool-exposure";
import { ToolResultBounds } from "@yielded/agent/tool-result";
import * as AiError from "effect/ai/AiError";
import * as LanguageModel from "effect/ai/LanguageModel";
import * as Model from "effect/ai/Model";
import type * as Prompt from "effect/ai/Prompt";
import type * as Response from "effect/ai/Response";
import * as Skill from "effect/ai/Skill";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as PlatformError from "effect/PlatformError";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";

import * as InternalRuntime from "../../src/engine/internal/agent-runtime.ts";
import { CLEARED_TOOL_RESULT, estimatePromptTokens } from "../../src/engine/internal/compaction.ts";

let threadSequence = 0;

const identifiers = Layer.succeed(IdGenerator, {
  nextThreadId: Effect.sync(() => ThreadId.make(`skills-thread-${++threadSequence}`)),
  nextRunId: Effect.succeed(RunId.make("skills-run")),
  nextTurnId: Effect.succeed(TurnId.make("skills-turn")),
});

const emptyUsage = { inputTokens: {}, outputTokens: {} };

const usageOf = (input: number, output: number) => ({
  inputTokens: { total: input },
  outputTokens: { total: output },
});

const callParts = (
  id: string,
  name: string,
  params: Record<string, unknown>,
  usage: typeof emptyUsage | ReturnType<typeof usageOf> = emptyUsage,
): ReadonlyArray<Response.StreamPartEncoded> => [
  { type: "tool-call", id, name, params, providerExecuted: false },
  { type: "finish", reason: "tool-calls", usage },
];

const finalJson = (
  value: unknown,
  usage: typeof emptyUsage | ReturnType<typeof usageOf> = emptyUsage,
): ReadonlyArray<Response.StreamPartEncoded> => [
  { type: "text-start", id: "answer" },
  { type: "text-delta", id: "answer", delta: JSON.stringify(value) },
  { type: "text-end", id: "answer" },
  { type: "finish", reason: "stop", usage },
];

const finalText = (
  value: string,
  usage: typeof emptyUsage | ReturnType<typeof usageOf> = emptyUsage,
): ReadonlyArray<Response.StreamPartEncoded> => finalJson(value, usage);

interface CapturedTool {
  readonly name: string;
  readonly description: string;
}

interface CapturedRequest {
  readonly prompt: Prompt.Prompt;
  readonly tools: ReadonlyArray<string>;
  readonly toolDeclarations: ReadonlyArray<CapturedTool>;
}

type ScriptEntry = ReadonlyArray<Response.StreamPartEncoded> | { readonly fail: string };

const scriptedModel = (script: ReadonlyArray<ScriptEntry>, name = "skills") => {
  const requests: Array<CapturedRequest> = [];

  const model = Model.make(
    "test",
    name,
    Layer.effect(
      LanguageModel.LanguageModel,
      LanguageModel.make({
        generateText: () => Effect.succeed([]),
        streamText: (request) => {
          const index = Math.min(requests.length, script.length - 1);

          requests.push({
            prompt: request.prompt,
            tools: request.tools.map((tool) => tool.name),
            toolDeclarations: request.tools.map((tool) => ({
              name: tool.name,
              description: Tool.getDescription(tool) ?? "",
            })),
          });
          const entry = script[index];

          if (entry === undefined) return Stream.empty;
          if ("fail" in entry) {
            return Stream.fail(
              AiError.AiError.make({
                module: "test",
                method: "streamText",
                reason: AiError.UnknownError.make({ description: entry.fail }),
              }),
            );
          }

          return Stream.fromIterable(entry);
        },
      }),
    ),
  );

  return { model, requests };
};

const promptText = (prompt: Prompt.Prompt): string =>
  prompt.content
    .map((message) =>
      typeof message.content === "string"
        ? message.content
        : message.content
            .map((part) => ("text" in part && typeof part.text === "string" ? part.text : ""))
            .join(""),
    )
    .join("\n");

const loadSkillDescription = (request: CapturedRequest): string =>
  request.toolDeclarations.find((tool) => tool.name === "load_skill")?.description ?? "";

const toolResultsFor = (prompt: Prompt.Prompt, name: string): ReadonlyArray<unknown> =>
  prompt.content.flatMap((message) =>
    message.role !== "tool" || typeof message.content === "string"
      ? []
      : message.content.flatMap((part) =>
          part.type === "tool-result" && part.name === name ? [part.result as unknown] : [],
        ),
  );

const basePolicy = {
  maxTurns: 12,
  maxToolCalls: 12,
  maxDuration: "1 minute",
  toolConcurrency: 1,
  runStatus: "off",
} as const;

const refundsSkill = Skill.make({
  frontmatter: {
    name: "refunds",
    description: "Check refund eligibility and approval thresholds.",
    compatibility: "Requires billing policy v2.",
  },
  instructions: "Read references/policy.md before approving any refund.",
  files: {
    "references/z-notes.md": "Escalations go to Finance Ops.",
    "references/policy.md": [
      "Line 1: Standard refunds under $100 auto-approve.",
      "Line 2: Refunds $100-$500 require manager approval.",
      "Line 3: Refunds over $500 require VP approval.",
      "Line 4: Digital goods are non-refundable after download.",
    ].join("\n"),
    "assets/logo.bin": new Uint8Array([0, 1, 2, 3]),
  },
});

const billingSkill = Skill.make({
  frontmatter: {
    name: "billing-codes",
    description: "Look up invoice adjustment codes.",
  },
  instructions: "Use code ADJ-42 for duplicate charges.",
});

const disabledSkill = Skill.make({
  frontmatter: {
    name: "internal-audit",
    description: "Hidden skill unavailable to model invocation.",
    "disable-model-invocation": true,
  },
  instructions: "SECRET-AUDIT-INSTRUCTIONS",
});

class ChildDelegationFailed extends Schema.TaggedError<ChildDelegationFailed>()(
  "ChildDelegationFailed",
  {
    childErrorTag: Schema.String,
  },
) {}

const testLayer = Layer.mergeAll(
  identifiers,
  ContextCompactor.layer,
  ThreadHistory.layer,
  RunContextPreparationPassthrough,
  SubagentReservationsMemoryLive,
);

layer(testLayer)("Agent skills", (it) => {
  it.effect(
    "empty context window: advertises enabled skills on load_skill, supports direct paginated reads, load_skill, and recoverable errors",
    () =>
      Effect.gen(function* () {
        const agent = Agent.make("billing-empty-window", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Help with billing inquiries.",
          toolkit: Toolkit.empty,
          skills: [refundsSkill, billingSkill, disabledSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            repeatedFailureLimit: 6,
          }),
        });

        const { model, requests } = scriptedModel([
          // Read a file BEFORE calling load_skill, paginated 2 lines at a time.
          callParts("r1", "read_skill_file", {
            name: "refunds",
            path: "references/policy.md",
            offset: 1,
            limit: 2,
          }),
          callParts("r2", "read_skill_file", {
            name: "refunds",
            path: "references/policy.md",
            offset: 3,
            limit: 2,
          }),
          // Load full skill instructions and sorted text-only file list.
          callParts("l1", "load_skill", { name: "refunds" }),
          // Exercise recoverable errors: disabled skill, missing file, binary file, invalid range.
          callParts("e1", "load_skill", { name: "internal-audit" }),
          callParts("e2", "read_skill_file", { name: "refunds", path: "references/missing.md" }),
          callParts("e3", "read_skill_file", { name: "refunds", path: "assets/logo.bin" }),
          callParts("e4", "read_skill_file", {
            name: "refunds",
            path: "references/policy.md",
            offset: 99,
          }),
          finalText("verified"),
        ]);

        const events = yield* AgentRuntime.stream(
          Agent.withModel(agent, model),
          "Refund $250?",
        ).pipe(Stream.runCollect);

        const completed = events.find((event) => event._tag === "RunCompleted");

        expect(completed).toBeDefined();
        expect(completed?._tag === "RunCompleted" ? completed.output : undefined).toBe("verified");

        // Initial empty-window request advertises enabled skills only on load_skill and exposes both skill tools.
        const firstRequest = requests[0]!;

        expect(firstRequest.tools).toContain("load_skill");
        expect(firstRequest.tools).toContain("read_skill_file");
        const catalog = loadSkillDescription(firstRequest);

        expect(catalog).toContain('"name":"refunds"');
        expect(catalog).toContain('"name":"billing-codes"');
        expect(catalog).not.toContain("internal-audit");
        expect(catalog).not.toContain("SECRET-AUDIT-INSTRUCTIONS");

        const succeeded = events.filter((event) => event._tag === "ToolCallSucceeded");
        const failed = events.filter((event) => event._tag === "ToolCallFailed");

        expect(succeeded).toMatchObject([
          {
            toolName: "read_skill_file",
            result: {
              name: "refunds",
              path: "references/policy.md",
              startLine: 1,
              endLine: 2,
              totalLines: 4,
              nextOffset: 3,
              content:
                "Line 1: Standard refunds under $100 auto-approve.\nLine 2: Refunds $100-$500 require manager approval.",
            },
          },
          {
            toolName: "read_skill_file",
            result: {
              name: "refunds",
              path: "references/policy.md",
              startLine: 3,
              endLine: 4,
              totalLines: 4,
              nextOffset: null,
              content:
                "Line 3: Refunds over $500 require VP approval.\nLine 4: Digital goods are non-refundable after download.",
            },
          },
          {
            toolName: "load_skill",
            result: {
              name: "refunds",
              instructions: "Read references/policy.md before approving any refund.",
              compatibility: "Requires billing policy v2.",
              files: ["references/policy.md", "references/z-notes.md"],
            },
          },
        ]);

        // Recoverable lookup failures are returned to the model without aborting the Run.
        expect(failed).toHaveLength(4);
        expect(failed.every((event) => event.errorTag === "SkillLookupError")).toBe(true);
        expect(failed.every((event) => event.failureMode === "return")).toBe(true);

        const finalPrompt = requests.at(-1)!.prompt;

        const failureReasons = finalPrompt.content.flatMap((message) =>
          message.role !== "tool" || typeof message.content === "string"
            ? []
            : message.content.flatMap((part) =>
                part.type === "tool-result" && part.isFailure
                  ? [(part.result as { readonly reason?: string }).reason]
                  : [],
              ),
        );

        expect(failureReasons).toEqual([
          "SkillNotFound",
          "FileNotFound",
          "UnsupportedFile",
          "InvalidRange",
        ]);
      }),
  );

  it.effect(
    "hidden tools regression: does not advertise skills or load_skill when host visibility hides skill tools",
    () =>
      Effect.gen(function* () {
        const agent = Agent.make("skills-hidden-tools", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Answer directly.",
          toolkit: Toolkit.empty,
          skills: [refundsSkill],
          policy: AgentPolicy.make(basePolicy),
        });

        const { model, requests } = scriptedModel([finalText("no-tools-answer")]);

        const result = yield* AgentRuntime.run(Agent.withModel(agent, model), "Refund $250?").pipe(
          Effect.provideService(RunToolVisibility, {
            visible: () => Effect.succeed([]),
          }),
        );

        expect(result.output).toBe("no-tools-answer");
        expect(requests).toHaveLength(1);
        expect(requests[0]!.tools).toEqual([]);
        const renderedPrompt = promptText(requests[0]!.prompt);

        expect(renderedPrompt).not.toContain("refunds");
        expect(renderedPrompt).not.toContain("load_skill");
        expect(renderedPrompt).not.toContain("Available skills");
      }),
  );

  it.effect(
    "full context window (prune compaction): clears earlier skill results while preserving catalog for reload",
    () =>
      Effect.gen(function* () {
        const FetchLog = Tool.make("fetch_log", {
          parameters: Schema.Struct({ page: Schema.Int }),
          success: Schema.String,
        });

        const tools = Toolkit.make(FetchLog);

        const toolLayer = tools.toLayer({
          fetch_log: ({ page }) => Effect.succeed(`LOG-${page}:${"x".repeat(3_600)}`),
        });

        const agent = Agent.make("skills-prune", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Check logs and follow refund policy.",
          toolkit: tools,
          skills: [refundsSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            contextTokenLimit: 1_600,
            compaction: CompactionPolicy.make({
              mode: "prune",
              keepRecentTokens: 200,
            }),
          }),
        });

        const { model, requests } = scriptedModel([
          callParts("l1", "load_skill", { name: "refunds" }, usageOf(150, 10)),
          callParts("f1", "fetch_log", { page: 1 }, usageOf(900, 10)),
          callParts("f2", "fetch_log", { page: 2 }, usageOf(1_400, 10)),
          // After prune clears earlier tool results, reload the skill.
          callParts("l2", "load_skill", { name: "refunds" }, usageOf(900, 10)),
          finalText("reloaded-after-prune"),
        ]);

        const events = yield* AgentRuntime.stream(
          Agent.withModel(agent, model),
          "Audit refund after reading logs",
        ).pipe(Stream.runCollect, Effect.provide(toolLayer));

        const compactions = events.filter((event) => event._tag === "CompactionPerformed");

        expect(compactions.length).toBeGreaterThanOrEqual(1);
        expect(compactions.some((event) => event.kind === "clear-tool-results")).toBe(true);

        // Request 4 (turn 4) sees the earlier load_skill cleared while keeping the skill catalog.
        const prunedRequest = requests[3]!;

        expect(loadSkillDescription(prunedRequest)).toContain('"name":"refunds"');
        expect(toolResultsFor(prunedRequest.prompt, "load_skill")).toEqual([CLEARED_TOOL_RESULT]);

        // Request 5 (after reload) receives fresh full instructions in the newest load_skill result.
        const reloadedResults = toolResultsFor(requests[4]!.prompt, "load_skill");

        expect(reloadedResults.at(-1)).toMatchObject({
          name: "refunds",
          instructions: refundsSkill.instructions,
        });
      }),
  );

  it.effect(
    "full context window (summarize & overflow retry): preserves skill catalog across summary replacement and reload",
    () =>
      Effect.gen(function* () {
        const FetchDoc = Tool.make("fetch_doc", {
          parameters: Schema.Struct({ id: Schema.String }),
          success: Schema.String,
        });

        const tools = Toolkit.make(FetchDoc);

        const toolLayer = tools.toLayer({
          fetch_doc: ({ id }) => Effect.succeed(`DOC-${id}:${"y".repeat(3_200)}`),
        });

        const agent = Agent.make("skills-summarize-overflow", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Inspect documents and follow refund policy.",
          toolkit: tools,
          skills: [refundsSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            contextTokenLimit: 2_500,
            compaction: CompactionPolicy.make({
              mode: "summarize",
              keepRecentTokens: 250,
            }),
          }),
        });

        const { model, requests } = scriptedModel([
          callParts("l1", "load_skill", { name: "refunds" }, usageOf(150, 10)),
          callParts("d1", "fetch_doc", { id: "a" }, usageOf(900, 10)),
          // Simulate provider context overflow right before turn 3; runtime compacts and retries.
          { fail: "context_length_exceeded: prompt is too long" },
          // Retried turn 3 sees compacted view, reloads skill.
          callParts("l2", "load_skill", { name: "refunds" }, usageOf(400, 10)),
          finalText("reloaded-after-overflow-summary"),
        ]);

        const events = yield* InternalRuntime.stream(
          Agent.withModel(agent, model),
          "Summarize and apply refund rules",
        ).pipe(
          Stream.runCollect,
          Effect.provide(toolLayer),
          Effect.provideService(ContextCompactor, {
            estimate: estimatePromptTokens,
            compact: () =>
              Stream.succeed({
                kind: "summarize",
                through: 4,
                summary: "Earlier skill load and doc A were summarized.",
              }),
          }),
        );

        const completed = events.find((event) => event._tag === "RunCompleted");

        expect(completed?._tag === "RunCompleted" ? completed.output : undefined).toBe(
          "reloaded-after-overflow-summary",
        );

        // Request 3 (index 3) is the post-overflow retry: earlier load_skill was dropped into summary,
        // while the load_skill tool still advertises the skill catalog.
        const retriedRequest = requests[3]!;

        expect(loadSkillDescription(retriedRequest)).toContain('"name":"refunds"');
        expect(toolResultsFor(retriedRequest.prompt, "load_skill")).toHaveLength(0);

        // Request 4 sees the reloaded skill instructions.
        expect(toolResultsFor(requests[4]!.prompt, "load_skill")).toMatchObject([
          { name: "refunds", instructions: refundsSkill.instructions },
        ]);
      }),
  );

  it.effect(
    "full context window (context rollover): retains skill catalog across fresh windows and allows reload",
    () =>
      Effect.gen(function* () {
        const NewContext = Tool.make("new_context", {
          parameters: ContextRolloverRequest,
          success: ContextRolloverRequest,
          failure: Schema.String,
          failureMode: "return",
          dependencies: [ContextWindow],
        }).annotate(ContextRolloverTool, true);

        const tools = Toolkit.make(NewContext);

        const toolLayer = tools.toLayer({
          new_context: (request) => Effect.succeed(request),
        });

        const agent = Agent.make("skills-rollover", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Use skills and roll over context when moving to the next phase.",
          toolkit: tools,
          skills: [refundsSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            contextTokenLimit: 2_000,
          }),
        });

        const { model, requests } = scriptedModel([
          callParts("l1", "load_skill", { name: "refunds" }, usageOf(150, 10)),
          callParts(
            "nc1",
            "new_context",
            { reason: "start clean phase", handoff: "Reload refunds policy in new window." },
            usageOf(300, 10),
          ),
          callParts("l2", "load_skill", { name: "refunds" }, usageOf(200, 10)),
          finalText("reloaded-after-rollover"),
        ]);

        const events = yield* AgentRuntime.stream(
          Agent.withModel(agent, model),
          "Process refund across rollover",
        ).pipe(Stream.runCollect, Effect.provide(toolLayer));

        const completed = events.find((event) => event._tag === "RunCompleted");

        expect(completed?._tag === "RunCompleted" ? completed.output : undefined).toBe(
          "reloaded-after-rollover",
        );

        const compactions = events.filter((event) => event._tag === "CompactionPerformed");

        expect(compactions.some((event) => event.kind === "rollover")).toBe(true);

        // After rollover (request index 2), earlier load_skill left the window, but catalog stayed.
        const freshWindowRequest = requests[2]!;

        expect(loadSkillDescription(freshWindowRequest)).toContain('"name":"refunds"');
        expect(toolResultsFor(freshWindowRequest.prompt, "load_skill")).toHaveLength(0);

        // Request index 3 has the reloaded skill in the new window.
        expect(toolResultsFor(requests[3]!.prompt, "load_skill")).toMatchObject([
          { name: "refunds", instructions: refundsSkill.instructions },
        ]);
      }),
  );

  it.effect(
    "multi-run persistent thread: compacts prior run history while preserving skill catalog and reload",
    () =>
      Effect.gen(function* () {
        const threadId = ThreadId.make("skills-multi-run-thread");

        const Fill = Tool.make("fill", {
          parameters: Schema.Struct({}),
          success: Schema.String,
        });

        const tools = Toolkit.make(Fill);

        const toolLayer = tools.toLayer({
          fill: () => Effect.succeed("z".repeat(3_500)),
        });

        const agent = Agent.make("skills-multi-run", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Apply refund policy on every turn.",
          toolkit: tools,
          skills: [refundsSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            contextTokenLimit: 1_500,
            compaction: CompactionPolicy.make({
              mode: "summarize",
              keepRecentTokens: 200,
            }),
          }),
        });

        const run1 = scriptedModel([
          callParts("r1-l1", "load_skill", { name: "refunds" }, usageOf(120, 10)),
          finalText("run-1-done", usageOf(200, 10)),
        ]);

        const firstResult = yield* AgentRuntime.run(
          Agent.withModel(agent, run1.model),
          "First question",
          { threadId },
        ).pipe(Effect.provide(toolLayer));

        expect(firstResult.output).toBe("run-1-done");

        const run2 = scriptedModel([
          callParts("r2-fill", "fill", {}, usageOf(500, 10)),
          callParts("r2-l1", "load_skill", { name: "refunds" }, usageOf(400, 10)),
          finalText("run-2-done", usageOf(400, 10)),
        ]);

        let compactionCalls = 0;

        const secondResult = yield* InternalRuntime.run(
          Agent.withModel(agent, run2.model),
          "Second question",
          { threadId },
        ).pipe(
          Effect.provide(toolLayer),
          Effect.provideService(ContextCompactor, {
            estimate: estimatePromptTokens,
            compact: (request) => {
              compactionCalls += 1;

              return Stream.succeed({
                kind: "summarize",
                through: request.source.content.length - 2,
                summary: "Run 1 history summarized.",
              });
            },
          }),
        );

        expect(compactionCalls).toBeGreaterThanOrEqual(1);
        expect(secondResult.output).toBe("run-2-done");
        // After Run 1 history is summarized away during Run 2, Run 2 still sees the skill catalog
        // on load_skill and successfully loads the skill again.
        const finalRequest = run2.requests.at(-1)!;

        expect(loadSkillDescription(finalRequest)).toContain('"name":"refunds"');
        expect(toolResultsFor(finalRequest.prompt, "load_skill").at(-1)).toMatchObject({
          name: "refunds",
          instructions: refundsSkill.instructions,
        });
      }),
  );

  it.effect(
    "tight toolResultBounds: rejects oversized instructions with ContentTooLarge and paginates file reads by exact byte limit",
    () =>
      Effect.gen(function* () {
        const lines = Array.from(
          { length: 8 },
          (_, index) => `Row ${index + 1}: "quoted\\path" € ${"A".repeat(32)}`,
        );

        const oversizedSkill = Skill.make({
          frontmatter: {
            name: "tight-bounds",
            description: "Skill used to test toolResultBounds byte limits.",
          },
          instructions: "I".repeat(500),
          files: {
            "references/table.txt": lines.join("\n"),
            "references/wide-line.txt": "W".repeat(400),
          },
        });

        const agent = Agent.make("skills-bounded", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Read bounded skill files.",
          toolkit: Toolkit.empty,
          skills: [oversizedSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            toolResultBounds: ToolResultBounds.make({ maxBytes: 320 }),
          }),
        });

        const { model, requests } = scriptedModel([
          // Instructions exceed 320 bytes -> recoverable ContentTooLarge.
          callParts("l1", "load_skill", { name: "tight-bounds" }),
          // First line alone exceeds 320 bytes -> recoverable ContentTooLarge.
          callParts("w1", "read_skill_file", {
            name: "tight-bounds",
            path: "references/wide-line.txt",
          }),
          // Multi-line file auto-chunks complete lines within 320 bytes without explicit limit.
          callParts("p1", "read_skill_file", {
            name: "tight-bounds",
            path: "references/table.txt",
            offset: 1,
          }),
          callParts("p2", "read_skill_file", {
            name: "tight-bounds",
            path: "references/table.txt",
            offset: 4,
          }),
          callParts("p3", "read_skill_file", {
            name: "tight-bounds",
            path: "references/table.txt",
            offset: 7,
          }),
          finalText("bounded-ok"),
        ]);

        const events = yield* AgentRuntime.stream(
          Agent.withModel(agent, model),
          "Read table under tight bounds",
        ).pipe(Stream.runCollect);

        const failed = events.filter((event) => event._tag === "ToolCallFailed");

        expect(failed).toHaveLength(2);
        expect(failed.every((event) => event.errorTag === "SkillLookupError")).toBe(true);

        const boundedFailureReasons = requests
          .at(-1)!
          .prompt.content.flatMap((message) =>
            message.role !== "tool" || typeof message.content === "string"
              ? []
              : message.content.flatMap((part) =>
                  part.type === "tool-result" && part.isFailure
                    ? [(part.result as { readonly reason?: string }).reason]
                    : [],
                ),
          );

        expect(boundedFailureReasons).toEqual(["ContentTooLarge", "ContentTooLarge"]);

        const readResults = events
          .filter((event) => event._tag === "ToolCallSucceeded")
          .map(
            (event) =>
              event.result as {
                readonly content: string;
                readonly startLine: number;
                readonly endLine: number;
                readonly totalLines: number;
                readonly nextOffset: number | null;
              },
          );

        expect(readResults).toHaveLength(3);
        // Every page fits strictly within 320 UTF-8 bytes including JSON escaping and UTF-8 chars.
        for (const page of readResults) {
          expect(new TextEncoder().encode(JSON.stringify(page)).byteLength).toBeLessThanOrEqual(
            320,
          );
          expect(page.totalLines).toBe(8);
          expect(page.endLine).toBeGreaterThanOrEqual(page.startLine);
        }
        expect(readResults[0]!.startLine).toBe(1);
        expect(readResults[0]!.endLine).toBe(3);
        expect(readResults[0]!.nextOffset).toBe(4);
        expect(readResults[1]!.startLine).toBe(4);
        expect(readResults[1]!.endLine).toBe(6);
        expect(readResults[1]!.nextOffset).toBe(7);
        expect(readResults[2]!.startLine).toBe(7);
        expect(readResults[2]!.endLine).toBe(8);
        expect(readResults[2]!.nextOffset).toBeNull();
        expect(readResults.map((page) => page.content).join("\n")).toBe(lines.join("\n"));
      }),
  );

  it.effect(
    "enforces definition invariants, text-only snapshot, toolExposure pinning, and subagent isolation",
    () =>
      Effect.gen(function* () {
        // 1. Duplicate skill names are rejected synchronously.
        expect(() =>
          Agent.make("dup-skills", {
            input: Schema.String,
            output: Schema.String,
            instructions: "test",
            toolkit: Toolkit.empty,
            skills: [billingSkill, billingSkill],
          }),
        ).toThrow(PlatformError.BadArgument);

        // 2. Reserved tool names are rejected when at least one enabled skill exists.
        const LoadCollision = Tool.make("load_skill", {
          parameters: Schema.Struct({}),
          success: Schema.String,
        });

        expect(() =>
          Agent.make("reserved-load", {
            input: Schema.String,
            output: Schema.String,
            instructions: "test",
            toolkit: Toolkit.make(LoadCollision),
            skills: [billingSkill],
          }),
        ).toThrow(PlatformError.BadArgument);

        // 3. When all skills have disable-model-invocation: true, skill tools are not added
        //    and reserved skill tool names remain unavailable to application tools.
        const onlyDisabled = Agent.make("only-disabled", {
          input: Schema.String,
          output: Schema.String,
          instructions: "test",
          toolkit: Toolkit.empty,
          skills: [disabledSkill],
        });

        expect(onlyDisabled.skills).toHaveLength(0);
        expect(Object.keys(onlyDisabled.toolkit.tools)).toEqual([]);

        expect(() =>
          Agent.make("only-disabled-collision", {
            input: Schema.String,
            output: Schema.String,
            instructions: "test",
            toolkit: Toolkit.make(LoadCollision),
            skills: [disabledSkill],
          }),
        ).toThrow(PlatformError.BadArgument);

        // 3b. Valid file name "__proto__" is preserved as an own property and remains readable.
        const protoFiles: Record<string, string> = {};

        Object.defineProperty(protoFiles, "__proto__", { value: "proto-policy", enumerable: true });

        const protoSkill = Skill.make({
          frontmatter: { name: "proto-skill", description: "Skill with __proto__ file." },
          instructions: "Read __proto__.",
          files: protoFiles,
        });

        const protoAgent = Agent.make("proto-agent", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Read file.",
          toolkit: Toolkit.empty,
          skills: [protoSkill],
          policy: AgentPolicy.make(basePolicy),
        });

        const protoRun = scriptedModel([
          callParts("pl1", "load_skill", { name: "proto-skill" }),
          callParts("pr1", "read_skill_file", { name: "proto-skill", path: "__proto__" }),
          finalText("proto-ok"),
        ]);

        const protoEvents = yield* AgentRuntime.stream(
          Agent.withModel(protoAgent, protoRun.model),
          "read proto",
        ).pipe(Stream.runCollect);

        const protoSucceeded = protoEvents.filter((event) => event._tag === "ToolCallSucceeded");

        expect(protoSucceeded).toMatchObject([
          { toolName: "load_skill", result: { files: ["__proto__"] } },
          { toolName: "read_skill_file", result: { path: "__proto__", content: "proto-policy" } },
        ]);

        // 3c. Terminal-envelope shrink: a final page with nextOffset: null fits even when its
        //     preceding prefix with a 7-digit nextOffset exceeds maxBytes by 1 byte.
        const longFile = `${"\n".repeat(999_999)}${"x".repeat(256)}\n`;

        const longSkill = Skill.make({
          frontmatter: { name: "long-skill", description: "Terminal envelope shrink test." },
          instructions: "Read end of file.",
          files: { "big.txt": longFile },
        });

        const terminalResult = {
          name: "long-skill",
          path: "big.txt",
          content: `${"x".repeat(256)}\n`,
          startLine: 1_000_000,
          endLine: 1_000_001,
          totalLines: 1_000_001,
          nextOffset: null,
        };

        const exactTerminalBytes = new TextEncoder().encode(
          JSON.stringify(terminalResult),
        ).byteLength;

        const longAgent = Agent.make("long-agent", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Read tail.",
          toolkit: Toolkit.empty,
          skills: [longSkill],
          policy: AgentPolicy.make({
            ...basePolicy,
            toolResultBounds: ToolResultBounds.make({ maxBytes: exactTerminalBytes }),
          }),
        });

        const longRun = scriptedModel([
          callParts("lr1", "read_skill_file", {
            name: "long-skill",
            path: "big.txt",
            offset: 1_000_000,
          }),
          finalText("tail-ok"),
        ]);

        const longEvents = yield* AgentRuntime.stream(
          Agent.withModel(longAgent, longRun.model),
          "read tail",
        ).pipe(Stream.runCollect);

        expect(longEvents.filter((event) => event._tag === "ToolCallSucceeded")).toMatchObject([
          { toolName: "read_skill_file", result: terminalResult },
        ]);

        // 4. Snapshot captures only model-readable text files (binary blobs are not retained).
        const snapAgent = Agent.make("snap-agent", {
          input: Schema.String,
          output: Schema.String,
          instructions: "test",
          toolkit: Toolkit.empty,
          skills: [refundsSkill],
        });

        const captured = snapAgent.skills?.[0];

        expect(captured?.files).toEqual({
          "references/policy.md": refundsSkill.files["references/policy.md"],
          "references/z-notes.md": refundsSkill.files["references/z-notes.md"],
        });
        expect("assets/logo.bin" in (captured?.files ?? {})).toBe(false);

        // 5. toolExposure pinning: load_skill and read_skill_file stay exposed even with empty initialToolNames.
        const Extra = Tool.make("extra", {
          parameters: Schema.Struct({}),
          success: Schema.String,
        });

        const pinnedAgent = Agent.make("pinned-skills", {
          input: Schema.String,
          output: Schema.String,
          instructions: "test",
          toolkit: Toolkit.make(Extra),
          skills: [billingSkill],
          toolExposure: { initialToolNames: [] },
        });

        const pinnedRun = scriptedModel([finalText("ok")]);

        yield* AgentRuntime.run(Agent.withModel(pinnedAgent, pinnedRun.model), "hi").pipe(
          Effect.provide(Toolkit.make(Extra).toLayer({ extra: () => Effect.succeed("x") })),
        );

        expect(pinnedRun.requests[0]!.tools.slice().sort()).toEqual([
          "load_skill",
          "read_skill_file",
        ]);

        // 6. Subagent isolation: child without skills does NOT inherit parent skills or skill tools.
        const childDefinition = Agent.make("child-no-skills", {
          input: Schema.Struct({ question: Schema.String }),
          output: Schema.Struct({ answer: Schema.String }),
          instructions: "Child instructions.",
          toolkit: Toolkit.empty,
          policy: AgentPolicy.make(basePolicy),
        });

        const childRun = scriptedModel([finalJson({ answer: "child-done" })]);
        const childModelAgent = Agent.withModel(childDefinition, childRun.model);

        const delegation = Subagent.make("ask_child", {
          description: "Delegate to child agent.",
          target: childDefinition,
          parameters: Schema.Struct({ question: Schema.String }),
          success: Schema.Struct({ answer: Schema.String }),
          failure: ChildDelegationFailed,
          prepareInput: ({ question }) => Effect.succeed({ question }),
          projectResult: (output) => Effect.succeed(output),
          policy: SubagentPolicy.make({
            maxChildren: 1,
            maxConcurrency: 1,
            maxTurns: 4,
            maxToolCalls: 4,
            maxDuration: "30 seconds",
          }),
        });

        const parentAgent = Agent.make("parent-with-skills", {
          input: Schema.String,
          output: Schema.String,
          instructions: "Delegate to child.",
          toolkit: Toolkit.make(delegation.tool),
          skills: [refundsSkill],
          policy: AgentPolicy.make(basePolicy),
        });

        const parentRun = scriptedModel([
          callParts("sub1", "ask_child", { question: "Check something" }),
          finalText("parent-done"),
        ]);

        const parentResult = yield* AgentRuntime.run(
          Agent.withModel(parentAgent, parentRun.model),
          "Start",
        ).pipe(
          Effect.provide(
            Subagent.layer(delegation, childModelAgent, {
              mapChildFailure: (failure) =>
                ChildDelegationFailed.make({ childErrorTag: failure._tag }),
            }),
          ),
        );

        expect(parentResult.output).toBe("parent-done");
        expect(parentRun.requests[0]!.tools).toContain("load_skill");
        expect(loadSkillDescription(parentRun.requests[0]!)).toContain('"name":"refunds"');
        // Child sees neither parent's skill tools nor parent's skill catalog.
        expect(childRun.requests[0]!.tools).not.toContain("load_skill");
        expect(childRun.requests[0]!.tools).not.toContain("read_skill_file");
        expect(promptText(childRun.requests[0]!.prompt)).not.toContain("refunds");
      }),
  );
});
