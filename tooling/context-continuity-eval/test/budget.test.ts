import { OpenAiClient } from "@effect/ai-openai";
import { Effect, Exit, Layer, Redacted, Ref, Stream } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { expect, it } from "vite-plus/test";

import { type ModelUsage, type ServiceTier } from "../src/contracts.ts";
import { makeLiveClient } from "../src/live-model.ts";
import { RequestAuditSink } from "../src/request-audit.ts";

const makeCompletionSse = (options: {
  readonly model: string;
  readonly serviceTier: string | undefined;
  readonly inputTokens: number;
  readonly cachedTokens?: number;
  readonly outputTokens: number;
}) => {
  const events = [
    {
      type: "response.completed",
      response: {
        id: "resp_test",
        object: "response",
        model: options.model,
        created_at: 1,
        status: "completed",
        ...(options.serviceTier === undefined ? {} : { service_tier: options.serviceTier }),
        output: [],
        usage: {
          input_tokens: options.inputTokens,
          output_tokens: options.outputTokens,
          total_tokens: options.inputTokens + options.outputTokens,
          input_tokens_details: { cached_tokens: options.cachedTokens ?? 0 },
          output_tokens_details: { reasoning_tokens: 0 },
        },
      },
    },
  ];

  return new Response(
    events
      .map((event, sequence_number) => `data: ${JSON.stringify({ ...event, sequence_number })}\n\n`)
      .join(""),
    { headers: { "content-type": "text/event-stream" } },
  );
};

const runSettledCalls = (options: {
  readonly serviceTier: ServiceTier;
  readonly preflightTokens: number;
  readonly responses: ReadonlyArray<{
    readonly model?: string;
    readonly serviceTier: string | undefined;
    readonly inputTokens: number;
    readonly cachedTokens?: number;
    readonly outputTokens: number;
  }>;
}) => {
  let index = 0;

  const http = HttpClient.make((request) => {
    if (request.url.endsWith("/input_tokens")) {
      return Effect.succeed(
        HttpClientResponse.fromWeb(
          request,
          Response.json({
            object: "response.input_tokens",
            input_tokens: options.preflightTokens,
          }),
        ),
      );
    }

    const reply = options.responses[index++];

    if (reply === undefined) return Effect.die("Unexpected inference call");

    return Effect.succeed(
      HttpClientResponse.fromWeb(request, makeCompletionSse({ model: "gpt-6.1-sol", ...reply })),
    );
  });

  return Effect.runPromise(
    Effect.gen(function* () {
      const phase = yield* Ref.make(1);

      const live = yield* makeLiveClient({
        model: "gpt-6.1-sol",
        serviceTier: options.serviceTier,
        maxCostMicrousd: 10_000_000,
        phase,
      });

      const exits = [];

      for (let i = 0; i < options.responses.length; i++) {
        const exit = yield* live.client
          .createResponseStream({
            model: "gpt-6.1-sol",
            store: false,
            service_tier: options.serviceTier,
            max_output_tokens: 4096,
            input: "hello",
          })
          .pipe(
            Effect.flatMap(([, stream]) => Stream.runDrain(stream)),
            Effect.exit,
          );

        exits.push(exit);
      }

      return { exits, usage: yield* live.snapshot, failure: yield* live.failure };
    }).pipe(
      Effect.provide(
        Layer.merge(
          Layer.succeed(RequestAuditSink, RequestAuditSink.of({ write: () => Effect.void })),
          OpenAiClient.layer({ apiKey: Redacted.make("test") }).pipe(
            Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
          ),
        ),
      ),
    ),
  );
};

it("refuses inference and retry while spending is unresolved", async () => {
  let preflights = 0;
  let inferences = 0;

  const http = HttpClient.make((request) => {
    if (!request.url.endsWith("/input_tokens")) {
      inferences++;

      return Effect.die("No inference should be dispatched");
    }
    preflights++;

    return Effect.succeed(
      HttpClientResponse.fromWeb(
        request,
        Response.json({ object: "response.input_tokens", input_tokens: 16_000 }),
      ),
    );
  });

  const initial: ModelUsage = {
    calls: 30,
    completedCalls: 29,
    inputTokens: 100_000,
    outputTokens: 100_000,
    maxInputTokens: 16_000,
    estimatedCostMicrousd: 9_900_000,
    reservedCostMicrousd: 100_000,
    returnedModels: ["gpt-6-astra"],
  };

  const result = await Effect.runPromise(
    Effect.gen(function* () {
      const phase = yield* Ref.make(4);

      const live = yield* makeLiveClient({
        model: "gpt-6-astra",
        serviceTier: "default",
        maxCostMicrousd: 10_000_000,
        initialUsage: initial,
        phase,
      });

      const request = {
        model: "gpt-6-astra",
        store: false,
        service_tier: "default",
        max_output_tokens: 4096,
        input: "hello",
      } as const;

      const first = yield* live.client.createResponseStream(request).pipe(Effect.exit);
      const second = yield* live.client.createResponseStream(request).pipe(Effect.exit);

      return { first, second, usage: yield* live.snapshot };
    }).pipe(
      Effect.provide(
        Layer.merge(
          Layer.succeed(RequestAuditSink, RequestAuditSink.of({ write: () => Effect.void })),
          OpenAiClient.layer({ apiKey: Redacted.make("test") }).pipe(
            Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
          ),
        ),
      ),
    ),
  );

  expect(Exit.isFailure(result.first)).toBe(true);
  expect(Exit.isFailure(result.second)).toBe(true);
  expect(inferences).toBe(0);
  expect(preflights).toBe(0);
  expect(result.usage).toEqual(initial);
});

it("settles cheaper fallback service tiers and lower input usage within an ultrafast reservation", async () => {
  const result = await runSettledCalls({
    serviceTier: "ultrafast",
    preflightTokens: 1_000,
    responses: [
      { serviceTier: "priority", inputTokens: 900, cachedTokens: 400, outputTokens: 50 },
      { serviceTier: "default", inputTokens: 1_000, cachedTokens: 0, outputTokens: 50 },
    ],
  });

  expect(result.exits.every(Exit.isSuccess)).toBe(true);
  expect(result.failure).toBeNull();
  expect(result.usage).toMatchObject({
    calls: 2,
    completedCalls: 2,
    inputTokens: 1_900,
    outputTokens: 100,
    // priority (2x): (500 * 2.5 + 400 * 0.1 + 50 * 10) * 2 = 3_580
    // default  (1x): 1_000 * 2.5 + 50 * 10 = 3_000
    estimatedCostMicrousd: 6_580,
    reservedCostMicrousd: 0,
  });
});

it("refuses more expensive service tiers and input usage above the preflight reservation", async () => {
  const upgradedTier = await runSettledCalls({
    serviceTier: "default",
    preflightTokens: 1_000,
    responses: [{ serviceTier: "ultrafast", inputTokens: 1_000, outputTokens: 50 }],
  });

  expect(Exit.isFailure(upgradedTier.exits[0]!)).toBe(true);
  expect(upgradedTier.usage.completedCalls).toBe(0);
  expect(upgradedTier.usage.reservedCostMicrousd).toBeGreaterThan(0);
  expect(upgradedTier.failure).toContain("tier=ultrafast/default");

  const higherInput = await runSettledCalls({
    serviceTier: "ultrafast",
    preflightTokens: 1_000,
    responses: [{ serviceTier: "ultrafast", inputTokens: 1_001, outputTokens: 50 }],
  });

  expect(Exit.isFailure(higherInput.exits[0]!)).toBe(true);
  expect(higherInput.usage.completedCalls).toBe(0);
  expect(higherInput.usage.reservedCostMicrousd).toBeGreaterThan(0);
  expect(higherInput.failure).toContain("input=1001/1000");

  const omittedTier = await runSettledCalls({
    serviceTier: "default",
    preflightTokens: 1_000,
    responses: [{ serviceTier: undefined, inputTokens: 999, outputTokens: 50 }],
  });

  expect(Exit.isFailure(omittedTier.exits[0]!)).toBe(true);
  expect(omittedTier.usage.completedCalls).toBe(0);
  expect(omittedTier.usage.reservedCostMicrousd).toBeGreaterThan(0);
  expect(omittedTier.failure).toContain("tier=omitted/default");

  const differentModel = await runSettledCalls({
    serviceTier: "ultrafast",
    preflightTokens: 1_000,
    responses: [
      { model: "gpt-6-astra", serviceTier: "fast", inputTokens: 1_000, outputTokens: 50 },
    ],
  });

  expect(Exit.isFailure(differentModel.exits[0]!)).toBe(true);
  expect(differentModel.usage.completedCalls).toBe(0);
  expect(differentModel.usage.reservedCostMicrousd).toBeGreaterThan(0);
  expect(differentModel.failure).toContain("model=gpt-6-astra/gpt-6.1-sol");
});
