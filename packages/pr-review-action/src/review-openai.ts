import * as OpenAiClient from "@effect/ai-openai/OpenAiClient";
import * as OpenAiSchema from "@effect/ai-openai/OpenAiSchema";
import {
  type ReviewCostControl,
  ReviewCostSnapshot,
  type ReviewRequest,
  ReviewUsage,
} from "@yielded/agent-pr-review/review";
import * as AiError from "effect/ai/AiError";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as HttpBody from "effect/http/HttpBody";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Option from "effect/Option";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as Semaphore from "effect/Semaphore";
import * as Stream from "effect/Stream";

export const reviewModel = Config.schema(Schema.Trim.check(Schema.isNonEmpty()), "PR_REVIEW_MODEL");

export const ReviewReasoningEffort = Schema.Literals(["low", "medium", "high", "xhigh", "max"]);

export const reviewReasoningEffort = Config.schema(ReviewReasoningEffort, "PR_REVIEW_EFFORT").pipe(
  Config.withDefault("medium"),
);

export const ReviewServiceTier = Schema.Literals(["default", "fast", "ultrafast"]);
export type ReviewServiceTier = typeof ReviewServiceTier.Type;

export const reviewPriority = Config.schema(
  Schema.Union([Schema.Literal(""), ReviewServiceTier]),
  "PR_REVIEW_PRIORITY",
).pipe(Config.withDefault(""));

export const reviewWebSearch = Config.Boolean("PR_REVIEW_WEB_SEARCH").pipe(
  Config.withDefault(false),
);

/** Bound hosted actions while allowing search, page opens, and finds in one response. */
export const REVIEW_WEB_SEARCH_MAX_TOOL_CALLS = 8;

const ReviewCostUsd = Schema.Finite.check(Schema.isBetween({ minimum: 0.01, maximum: 100 }));

export const reviewBaseCostUsd = Config.schema(ReviewCostUsd, "PR_REVIEW_BASE_COST_USD").pipe(
  Config.withDefault(1),
);

/** Maximum per attempt; the actual allowance scales with the admitted review input. */
export const reviewMaxCostUsd = Config.schema(ReviewCostUsd, "PR_REVIEW_MAX_COST_USD").pipe(
  Config.withDefault(2.5),
);

const ReviewCostLimitMicrousd = Schema.Int.check(
  Schema.isBetween({ minimum: 1, maximum: 100_000_000 }),
);

/** Configured base plus $1 per 100,000 patch/feedback characters, up to the configured cap. */
export const reviewCostLimitMicrousd = (
  request: Pick<ReviewRequest, "changes" | "followUps" | "discussion">,
  maxCostUsd: number,
  baseCostUsd = 1,
): number => {
  const characters =
    request.changes.reduce((total, change) => total + change.patch.length, 0) +
    (request.followUps ?? []).reduce((total, followUp) => total + followUp.description.length, 0) +
    (request.discussion === undefined ? 0 : JSON.stringify(request.discussion).length);

  return characters === 0
    ? 0
    : Math.min(
        Math.floor(maxCostUsd * 1_000_000),
        Math.floor(baseCostUsd * 1_000_000) + characters * 10,
      );
};

const MAX_INPUT_TOKENS = 128_000;
// Search context is not total billed input. Reserve the complete supported price band.
// https://developers.openai.com/api/docs/pricing
const MAX_PRICED_INPUT_TOKENS = 272_000;
const MAX_OUTPUT_TOKENS = 32_000;
// Responses web search bills $0.01 per search, at every tier.
// https://developers.openai.com/api/docs/pricing#built-in-tools
const WEB_SEARCH_COST_MICROUSD = 10_000;
const PRICING_VERSION = "openai-2026-11-30";

interface Pricing {
  readonly label: string;
  readonly url: string;
  readonly input: number;
  readonly read: number;
  readonly write: number;
  readonly output: number;
}

// Hundredths of a microdollar per token. Direct OpenAI, standard tier, <=272k input.
// https://developers.openai.com/api/docs/pricing
const modelPricing: Readonly<Record<string, Pricing>> = {
  "gpt-6-astra": {
    label: "GPT-6 Astra",
    url: "https://developers.openai.com/api/docs/models/gpt-6-astra",
    input: 1_000,
    read: 100,
    write: 1_250,
    output: 5_000,
  },
  "gpt-6.2-sol": {
    label: "GPT-6.2 Sol",
    url: "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
    input: 200,
    read: 10,
    write: 250,
    output: 1_000,
  },
  "gpt-6.1-sol": {
    label: "GPT-6.1 Sol",
    url: "https://developers.openai.com/api/docs/models/gpt-6.1-sol",
    input: 200,
    read: 10,
    write: 250,
    output: 1_000,
  },
  "gpt-6-sol": {
    label: "GPT-6 Sol",
    url: "https://developers.openai.com/api/docs/models/gpt-6-sol",
    input: 200,
    read: 20,
    write: 250,
    output: 1_000,
  },
  "gpt-6-luna": {
    label: "GPT-6 Luna",
    url: "https://developers.openai.com/api/docs/models/gpt-6-luna",
    input: 10,
    read: 1,
    write: 12.5,
    output: 50,
  },
};

const ULTRAFAST_MODELS = new Set(["gpt-6-astra", "gpt-6.2-sol", "gpt-6.1-sol"]);

export const reviewModelPricing = (
  model: string,
  tier: ReviewServiceTier = "default",
): Pricing | undefined => {
  const standard = Object.hasOwn(modelPricing, model) ? modelPricing[model] : undefined;

  if (standard === undefined || tier === "default") return standard;
  if (tier === "ultrafast" && !ULTRAFAST_MODELS.has(model)) return undefined;
  // Reserve Fast at 2x Standard and Ultrafast at the 6x post-promotional cap (3x through 2027-02-28 for GPT-6.2 Sol).
  const multiplier = tier === "ultrafast" ? 6 : 2;

  return {
    ...standard,
    input: standard.input * multiplier,
    read: standard.read * multiplier,
    write: standard.write * multiplier,
    output: standard.output * multiplier,
  };
};

const CacheBreakpoint = Schema.Struct({ mode: Schema.Literal("explicit") });

const CacheOptions = Schema.Struct({
  mode: Schema.Literal("explicit"),
  ttl: Schema.Literal("30m"),
});

const InputTokenCount = Schema.Struct({
  object: Schema.Literal("response.input_tokens"),
  input_tokens: Schema.Natural,
});

const ChargedUsage = Schema.Struct({
  input_tokens: Schema.Natural,
  output_tokens: Schema.Natural,
  total_tokens: Schema.Natural,
  input_tokens_details: Schema.Struct({
    cached_tokens: Schema.Natural,
    cache_write_tokens: Schema.Natural,
  }),
}).check(
  Schema.makeFilter(
    (usage) =>
      usage.input_tokens + usage.output_tokens === usage.total_tokens &&
      usage.input_tokens_details.cached_tokens + usage.input_tokens_details.cache_write_tokens <=
        usage.input_tokens,
    { title: "Disjoint, complete provider usage" },
  ),
);

const decodeReasoningUsage = Schema.decodeUnknownOption(
  Schema.Struct({ reasoning_tokens: Schema.Natural }),
);

const decodeWebSearchAction = Schema.decodeUnknownOption(
  Schema.Struct({ type: Schema.Literals(["search", "open_page", "find_in_page"]) }),
);

type Payload = typeof OpenAiSchema.CreateResponse.Encoded;
const breakpoint = CacheBreakpoint.make({ mode: "explicit" });

const cacheContent = (content: string | ReadonlyArray<OpenAiSchema.InputContent>, mark = true) => {
  const parts =
    typeof content === "string" ? [{ type: "input_text" as const, text: content }] : content;

  return parts.map((part, index) =>
    mark && index === parts.length - 1 ? { ...part, prompt_cache_breakpoint: breakpoint } : part,
  );
};

/**
 * The native client serializes its payload without stripping extra fields.
 * Decorate that supported boundary; keep upstream message/tool encoding and SSE decoding.
 * Breakpoints stay on earlier messages as history grows.
 */
export const withReviewPromptCache = (payload: Payload, key: string) => ({
  ...payload,
  prompt_cache_key: key,
  prompt_cache_options: CacheOptions.make({ mode: "explicit", ttl: "30m" }),
  input:
    typeof payload.input === "string"
      ? [{ role: "user" as const, content: cacheContent(payload.input) }]
      : payload.input?.map((item, index, items) => {
          if ("role" in item && item.role !== "assistant") {
            return { ...item, content: cacheContent(item.content) };
          }
          if (item.type === "function_call_output") {
            // One boundary per committed batch keeps earlier useful boundaries
            // inside the provider's breakpoint lookup window on wide batches.
            return {
              ...item,
              output: cacheContent(item.output, items[index + 1]?.type !== "function_call_output"),
            };
          }

          return item;
        }),
});

const admissionError = (description: string) =>
  AiError.make({
    module: "ReviewOpenAi",
    method: "admit",
    reason: AiError.InvalidRequestError.make({ description }),
  });

// Only the provider's bounded correlation header may leave its HTTP context.
const RequestId = Schema.Trimmed.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,256}$/));

const requestId = (value: unknown) =>
  Option.getOrUndefined(Schema.decodeUnknownOption(RequestId)(value));

// Only documented public codes may enter logs; arbitrary code strings can contain private data.
// https://developers.openai.com/api/reference/resources/responses/streaming-events#response.failed
const ProviderErrorCode = Schema.Literals([
  "server_error",
  "rate_limit_exceeded",
  "invalid_prompt",
  "data_residency_mismatch",
  "bio_policy",
  "misalignment_policy_violation",
  "vector_store_timeout",
  "invalid_image",
  "invalid_image_format",
  "invalid_base64_image",
  "invalid_image_url",
  "image_too_large",
  "image_too_small",
  "image_parse_error",
  "image_content_policy_violation",
  "invalid_image_mode",
  "image_file_too_large",
  "unsupported_image_media_type",
  "empty_image_file",
  "failed_to_download_image",
  "image_file_not_found",
]);

const decodeProviderErrorEvent = Schema.decodeUnknownOption(
  Schema.Union([
    Schema.Struct({ type: Schema.Literal("error"), code: ProviderErrorCode }),
    Schema.Struct({
      type: Schema.Literal("response.failed"),
      response: Schema.Struct({ error: Schema.Struct({ code: ProviderErrorCode }) }),
    }),
  ]),
);

const logProviderFailure = (
  phase: "create-response" | "open-stream" | "read-stream",
  modelCall: number,
  error: AiError.AiError,
  response?: HttpClientResponse.HttpClientResponse,
) => {
  const http = "http" in error.reason ? error.reason.http?.response : undefined;

  return Effect.logWarning("Review provider failed", {
    phase,
    modelCall,
    failureType: error._tag,
    reason: error.reason._tag,
    ...(error.reason._tag === "NetworkError" ? { networkReason: error.reason.reason } : {}),
    status: http?.status ?? response?.status,
    requestId: requestId(http?.headers["x-request-id"] ?? response?.headers["x-request-id"]),
  });
};

interface Reservation {
  readonly id: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly microusd: number;
  readonly outputLimitedByCost: boolean;
  readonly webToolCalls: number;
}

interface Spending {
  readonly stopped: boolean;
  readonly inputLimitExceeded: boolean;
  readonly stopReason: string | undefined;
  readonly closed: boolean;
  readonly modelCalls: number;
  readonly pending: ReadonlyMap<number, Reservation>;
  readonly input: number;
  readonly read: number;
  readonly write: number;
  readonly output: number;
  readonly webSearchCalls: number;
  readonly cost: number;
}

const reservedCost = (state: Spending) =>
  [...state.pending.values()].reduce((total, item) => total + item.microusd, 0);

/** Capture the provided client for one review's spending ledger. Never share it between attempts. */
export const makeReviewOpenAi = Effect.fnUntraced(function* (options: {
  readonly model: string;
  readonly serviceTier?: ReviewServiceTier | "auto";
  readonly cacheKey: string;
  readonly costLimitMicrousd: number;
}) {
  const native = yield* OpenAiClient.OpenAiClient;

  const costLimitMicrousd = yield* Schema.decodeEffect(ReviewCostLimitMicrousd)(
    options.costLimitMicrousd,
  ).pipe(
    Effect.mapError(() =>
      admissionError(
        "The review spending limit must be a positive integer of at most 100,000,000 microdollars.",
      ),
    ),
  );

  const serviceTier =
    options.serviceTier === "auto" ? undefined : (options.serviceTier ?? "default");

  // Omitted API tiers inherit project settings, which may enable Fast mode.
  const reservedServiceTier = serviceTier ?? "fast";
  const standardPricing = reviewModelPricing(options.model);
  const fastPricing = reviewModelPricing(options.model, "fast");
  const pricing = reviewModelPricing(options.model, reservedServiceTier);

  if (pricing === undefined || standardPricing === undefined) {
    return yield* admissionError("The review model has no verified price for the selected tier.");
  }

  const state = yield* Ref.make<Spending>({
    stopped: false,
    inputLimitExceeded: false,
    stopReason: undefined,
    closed: false,
    modelCalls: 0,
    pending: new Map(),
    input: 0,
    read: 0,
    write: 0,
    output: 0,
    webSearchCalls: 0,
    cost: 0,
  });

  const admissions = yield* Semaphore.make(1);
  const close = Ref.update(state, (current) => ({ ...current, closed: true }));

  const refuse = Effect.fnUntraced(function* (message: string) {
    yield* Ref.update(state, (current) => ({
      ...current,
      closed: true,
      stopReason: current.stopReason ?? message,
    }));
    // These messages are fixed host diagnostics, never provider text or causes.
    yield* Effect.logWarning("Review request refused", { reason: message });

    return yield* admissionError(message);
  });

  const countAttempt = Effect.fnUntraced(function* (payload: Payload) {
    // This endpoint does no inference. Count the exact outgoing token-affecting
    // fields, without truncation or mutable server-side conversation.
    const response = yield* native.client.post("/responses/input_tokens", {
      body: HttpBody.jsonUnsafe({
        model: payload.model,
        input: payload.input,
        instructions: payload.instructions,
        tools: payload.tools,
        tool_choice: payload.tool_choice,
        reasoning: payload.reasoning,
        text: payload.text,
        truncation: "disabled",
      }),
    });

    return (yield* HttpClientResponse.schemaBodyJson(InputTokenCount)(response)).input_tokens;
  }, Effect.timeout("10 seconds"));

  const transientCountFailure = (error: Effect.Error<ReturnType<typeof countAttempt>>): boolean =>
    error._tag === "TimeoutError" ||
    (HttpClientError.isHttpClientError(error) &&
      (error.reason._tag === "TransportError" ||
        [408, 429, 500, 502, 503, 504].includes(error.response?.status ?? 0)));

  const count = Effect.fnUntraced(function* (payload: Payload) {
    let attempt = 0;

    return yield* Effect.suspend(() => {
      attempt += 1;

      return countAttempt(payload).pipe(
        Effect.tapError((error) =>
          Effect.logWarning("Review preflight failed", {
            phase: "input-token-count",
            attempt,
            failureType: error._tag,
            ...(HttpClientError.isHttpClientError(error)
              ? {
                  reason: error.reason._tag,
                  status: error.response?.status,
                  requestId: requestId(error.response?.headers["x-request-id"]),
                }
              : {}),
            retrying: attempt === 1 && transientCountFailure(error),
          }),
        ),
      );
    }).pipe(Effect.retry({ times: 1, while: transientCountFailure }));
  });

  const admit = Effect.fnUntraced(function* (original: Payload) {
    const hasWebSearch = original.tools?.some((tool) => tool.type === "web_search") === true;

    if (
      original.model !== options.model ||
      original.service_tier !== serviceTier ||
      original.store !== false ||
      original.conversation !== undefined ||
      original.previous_response_id !== undefined ||
      original.background === true ||
      original.modalities !== undefined ||
      original.tools?.some((tool) => tool.type !== "function" && tool.type !== "web_search") ||
      (hasWebSearch && original.max_tool_calls !== REVIEW_WEB_SEARCH_MAX_TOOL_CALLS) ||
      !Number.isSafeInteger(original.max_output_tokens) ||
      (original.max_output_tokens ?? 0) < 16 ||
      (original.max_output_tokens ?? 0) > MAX_OUTPUT_TOKENS
    ) {
      return yield* refuse("The review request is outside the verified pricing contract.");
    }
    const before = yield* Ref.get(state);

    if (before.closed) return yield* refuse("Review spending admission has already stopped.");
    const balance = costLimitMicrousd - before.cost - reservedCost(before);

    const payload: Payload = withReviewPromptCache(
      {
        ...original,
        truncation: "disabled",
      },
      options.cacheKey,
    );

    const inputTokens = yield* count(payload).pipe(
      Effect.catch(() => refuse("Unable to count the review input before paid inference.")),
    );

    if (inputTokens > MAX_INPUT_TOKENS) {
      yield* Ref.update(state, (current) => ({ ...current, inputLimitExceeded: true }));
      yield* Effect.logInfo("Review input-token limit reached before dispatch", {
        modelCalls: before.modelCalls,
        inputTokens,
        inputTokenLimit: MAX_INPUT_TOKENS,
      });

      return yield* refuse("The counted review input exceeds the 128,000-token request limit.");
    }
    const requestedOutputTokens = original.max_output_tokens ?? MAX_OUTPUT_TOKENS;

    // Finalization selects an exact function and cannot invoke hosted tools.
    const canSearch =
      hasWebSearch &&
      original.tool_choice !== "none" &&
      !(typeof original.tool_choice === "object" && original.tool_choice.type === "function");

    const webToolCalls = canSearch ? REVIEW_WEB_SEARCH_MAX_TOOL_CALLS : 0;
    const searchCost = webToolCalls * WEB_SEARCH_COST_MICROUSD;
    // Hosted retrieval adds input after preflight. Reserve the supported price
    // band's full input allowance, then settle only observed tokens and searches.
    const reservedInputTokens = canSearch ? MAX_PRICED_INPUT_TOKENS : inputTokens;

    const outputTokens = Math.min(
      requestedOutputTokens,
      Math.floor(
        ((balance - searchCost) * 100 - reservedInputTokens * pricing.write) / pricing.output,
      ),
    );

    if (outputTokens < 16) {
      yield* Ref.update(state, (current) => ({ ...current, stopped: true }));
      yield* Effect.logInfo("Review spending limit reached before dispatch", {
        modelCalls: before.modelCalls,
        inputTokens,
        remainingCostMicrousd: balance,
        minimumRequestCostMicrousd:
          Math.ceil((reservedInputTokens * pricing.write + 16 * pricing.output) / 100) + searchCost,
        costLimitMicrousd,
      });

      return yield* refuse("No paid request fits; deliver recorded findings without inference.");
    }
    // A smaller output allowance still permits research. Only a refused request or a
    // response truncated by this cost limit stops the review; tool choice stays native.
    const outputLimitedByCost = outputTokens < requestedOutputTokens;

    const microusd =
      Math.ceil((reservedInputTokens * pricing.write + outputTokens * pricing.output) / 100) +
      searchCost;

    const reservation: Reservation = {
      id: before.modelCalls + 1,
      inputTokens: reservedInputTokens,
      outputTokens,
      microusd,
      outputLimitedByCost,
      webToolCalls,
    };

    const current = yield* Ref.get(state);

    if (current.closed || current.cost + reservedCost(current) + microusd > costLimitMicrousd) {
      return yield* refuse("The review's remaining spending allowance changed before dispatch.");
    }
    yield* Ref.update(state, (current) => ({
      ...current,
      modelCalls: reservation.id,
      pending: new Map([...current.pending, [reservation.id, reservation]]),
    }));
    yield* Effect.logInfo("Review request admitted", {
      modelCall: reservation.id,
      model: payload.model,
      reasoningEffort: payload.reasoning?.effort,
      toolDefinitions: payload.tools?.length ?? 0,
      inputTokens,
      reservedInputTokens,
      webToolCalls,
      requestedMaxOutputTokens: requestedOutputTokens,
      maxOutputTokens: outputTokens,
      outputLimitedByCost,
      reservedCostMicrousd: microusd,
      remainingCostMicrousd: balance - microusd,
      costLimitMicrousd,
      cacheMode: "explicit",
      serviceTier: serviceTier ?? "auto",
      reservedServiceTier,
      pricingVersion: PRICING_VERSION,
    });

    return { payload: { ...payload, max_output_tokens: outputTokens }, reservation };
  }, admissions.withPermit);

  const settle = Effect.fnUntraced(function* (
    reservation: Reservation,
    response: OpenAiSchema.Response,
  ) {
    const usage = yield* Schema.decodeUnknownEffect(ChargedUsage)(response.usage).pipe(
      Effect.catch(() =>
        refuse("Provider usage is missing or invalid; retain its full reservation."),
      ),
    );

    // Settle at the reported tier, allowing cheaper processing and the Fast alias.
    // Keep the more expensive pre-dispatch reservation until usage is verified.
    const chargedPricing =
      response.service_tier === "default"
        ? standardPricing
        : reservedServiceTier !== "default" &&
            (response.service_tier === "fast" || response.service_tier === "priority")
          ? fastPricing
          : reservedServiceTier === "ultrafast" && response.service_tier === "ultrafast"
            ? pricing
            : undefined;

    const webCalls = response.output.filter((item) => item.type === "web_search_call");

    // Missing or unknown actions are charged as searches, regardless of status.
    // Page/find actions have no search fee; their tokens remain metered below.
    const webSearchCalls = webCalls.filter(
      (item) =>
        !Option.exists(decodeWebSearchAction(item.action), (action) => action.type !== "search"),
    ).length;

    if (
      response.model !== options.model ||
      chargedPricing === undefined ||
      usage.output_tokens > reservation.outputTokens ||
      webSearchCalls > reservation.webToolCalls ||
      (reservation.webToolCalls === 0 && webCalls.length > 0)
    ) {
      yield* Effect.logWarning("Review provider accounting mismatch", {
        modelMatches: response.model === options.model,
        serviceTierRecognized: chargedPricing !== undefined,
        inputTokens: usage.input_tokens,
        reservedInputTokens: reservation.inputTokens,
        outputTokens: usage.output_tokens,
        reservedOutputTokens: reservation.outputTokens,
        webToolCalls: webCalls.length,
        webSearchCalls,
        reservedWebToolCalls: reservation.webToolCalls,
      });

      return yield* refuse("Provider response violated the counted model and tier price contract.");
    }
    if (usage.input_tokens > reservation.inputTokens) {
      return yield* refuse(
        `Provider input usage (${String(usage.input_tokens)} tokens) exceeded the reserved ${String(reservation.inputTokens)}-token pricing allowance.`,
      );
    }
    const read = usage.input_tokens_details.cached_tokens;
    const write = usage.input_tokens_details.cache_write_tokens;
    const ordinary = usage.input_tokens - read - write;

    const cost =
      Math.ceil(
        (ordinary * chargedPricing.input +
          read * chargedPricing.read +
          write * chargedPricing.write +
          usage.output_tokens * chargedPricing.output) /
          100,
      ) +
      webSearchCalls * WEB_SEARCH_COST_MICROUSD;

    if (cost > reservation.microusd)
      return yield* refuse("Provider cost exceeded its reservation; retain its full reservation.");

    if (webCalls.length > reservation.webToolCalls)
      yield* Effect.logWarning("Review provider exceeded the requested hosted action cap", {
        webToolCalls: webCalls.length,
        webSearchCalls,
        requestedMaxToolCalls: reservation.webToolCalls,
      });

    const outputLimitReached =
      reservation.outputLimitedByCost &&
      response.incomplete_details?.reason === "max_output_tokens";

    const updated = yield* Ref.modify(state, (current) => {
      if (!current.pending.has(reservation.id)) return [false, current] as const;
      const pending = new Map(current.pending);

      pending.delete(reservation.id);

      return [
        true,
        {
          ...current,
          pending,
          stopped: current.stopped || outputLimitReached,
          closed: current.closed || outputLimitReached,
          input: current.input + usage.input_tokens,
          read: current.read + read,
          write: current.write + write,
          output: current.output + usage.output_tokens,
          webSearchCalls: current.webSearchCalls + webSearchCalls,
          cost: current.cost + cost,
        },
      ] as const;
    });

    if (!updated) return;
    const totals = yield* Ref.get(state);

    yield* Effect.logInfo("Review model usage", {
      modelCall: reservation.id,
      model: response.model,
      incompleteReason: response.incomplete_details?.reason,
      serviceTier: response.service_tier,
      functionCalls: response.output.filter((item) => item.type === "function_call").length,
      completionCalls: response.output.filter(
        (item) => item.type === "function_call" && item.name === "submit_review",
      ).length,
      inputTokens: usage.input_tokens,
      uncachedInputTokens: ordinary,
      cachedInputTokens: read,
      cacheWriteInputTokens: write,
      outputTokens: usage.output_tokens,
      webSearchCalls,
      reasoningTokens: Option.getOrUndefined(
        decodeReasoningUsage(response.usage?.output_tokens_details),
      )?.reasoning_tokens,
      outputLimitReached,
      cacheHitRatio: usage.input_tokens === 0 ? 0 : read / usage.input_tokens,
      estimatedCostMicrousd: cost,
      cumulativeCostMicrousd: totals.cost,
      reservedCostMicrousd: reservedCost(totals),
      remainingCostMicrousd: costLimitMicrousd - totals.cost - reservedCost(totals),
    });
  });

  const costControl: ReviewCostControl = {
    snapshot: Effect.map(Ref.get(state), (current) =>
      ReviewCostSnapshot.make({
        stopped: current.stopped,
        ...(current.inputLimitExceeded ? { inputLimitExceeded: true } : {}),
        ...(current.stopReason === undefined ? {} : { stopReason: current.stopReason }),
        modelCalls: current.modelCalls,
        usage: ReviewUsage.make({
          inputTokens: current.input,
          uncachedInputTokens: current.input - current.read - current.write,
          cachedInputTokens: current.read,
          cacheWriteInputTokens: current.write,
          outputTokens: current.output,
          webSearchCalls: current.webSearchCalls,
          estimatedCostMicrousd: current.cost,
          reservedCostMicrousd: reservedCost(current),
        }),
      }),
    ),
  };

  const client = OpenAiClient.OpenAiClient.of({
    ...native,
    createResponse: Effect.fnUntraced(
      function* (original) {
        const { payload, reservation } = yield* admit(original);

        const result = yield* native.createResponse(payload).pipe(
          Effect.tapError((error) => logProviderFailure("create-response", reservation.id, error)),
          Effect.catch(() => refuse("OpenAI request failed; retain its full reservation.")),
        );

        yield* settle(reservation, result[0]);

        return result;
      },
      Effect.onExit((exit) => (Exit.isFailure(exit) ? close : Effect.void)),
    ),
    createResponseStream: Effect.fnUntraced(
      function* (original) {
        const { payload, reservation } = yield* admit(original);

        const [response, stream] = yield* native.createResponseStream(payload).pipe(
          Effect.tapError((error) => logProviderFailure("open-stream", reservation.id, error)),
          Effect.catch(() => refuse("OpenAI request failed; retain its full reservation.")),
        );

        return [
          response,
          stream.pipe(
            Stream.tapError((error) =>
              logProviderFailure("read-stream", reservation.id, error, response),
            ),
            Stream.tap(
              Effect.fnUntraced(function* (event) {
                if (event.type === "error" || event.type === "response.failed")
                  yield* Effect.logWarning("Review provider error event", {
                    phase: "read-stream",
                    modelCall: reservation.id,
                    eventType: event.type,
                    providerErrorCode: Option.match(decodeProviderErrorEvent(event), {
                      onNone: () => "unrecognized",
                      onSome: (error) =>
                        error.type === "error" ? error.code : error.response.error.code,
                    }),
                    status: response.status,
                    requestId: requestId(response.headers["x-request-id"]),
                  });
                if (
                  event.type !== "response.completed" &&
                  event.type !== "response.incomplete" &&
                  event.type !== "response.failed"
                )
                  return;

                return yield* Schema.decodeUnknownEffect(OpenAiSchema.Response)(
                  event.response,
                ).pipe(
                  Effect.catch(() =>
                    refuse("Invalid provider completion; retain its reservation."),
                  ),
                  Effect.flatMap((completed) => settle(reservation, completed)),
                );
              }),
            ),
            Stream.catch(() =>
              Stream.fromEffect(refuse("OpenAI stream failed; retain any unsettled reservation.")),
            ),
            Stream.ensuring(
              Effect.flatMap(Ref.get(state), (current) =>
                current.pending.has(reservation.id) ? close : Effect.void,
              ),
            ),
          ),
        ] as const;
      },
      Effect.onExit((exit) => (Exit.isFailure(exit) ? close : Effect.void)),
    ),
  });

  return { client, costControl };
});
