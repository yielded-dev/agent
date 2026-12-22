import * as Prompt from "effect/ai/Prompt";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";

import { utf8ByteLength } from "../../core/internal/utf8.ts";

const ToolModelOutputSchema = Schema.Array(Prompt.ToolModelOutputPart);

export const EncodedToolModelOutputSchema = Schema.Array(
  Schema.toEncoded(Prompt.ToolModelOutputPart),
);

export type EncodedToolModelOutput = typeof EncodedToolModelOutputSchema.Type;

const encodeToolModelOutput = Schema.encodeEffect(ToolModelOutputSchema);
const decodeEncodedToolModelOutput = Schema.decodeUnknownEffect(EncodedToolModelOutputSchema);
const restoreFilePart = Schema.decodeSync(Prompt.FilePart);

export const restoreToolModelOutput = (
  parts: EncodedToolModelOutput,
): ReadonlyArray<Prompt.ToolModelOutputPart> =>
  parts.map((part) => (part.type === "file" ? restoreFilePart(part) : Prompt.textPart(part)));

export interface BoundedToolModelOutput {
  readonly parts: ReadonlyArray<Prompt.ToolModelOutputPart>;
  readonly encoded: EncodedToolModelOutput;
}

const fitTextPart = (text: string, suffix: string, maxBytes: number): string | undefined => {
  const measure = (candidate: string): number => {
    const encoded = Schema.encodeSync(ToolModelOutputSchema)([
      Prompt.textPart({ text: candidate }),
    ]);

    return utf8ByteLength(JSON.stringify(encoded));
  };

  if (measure(suffix) > maxBytes) return undefined;

  let low = 0;
  let high = text.length;

  while (low < high) {
    const mid = Math.ceil((low + high) / 2);

    const end =
      mid > 0 &&
      mid < text.length &&
      text.charCodeAt(mid - 1) >= 0xd800 &&
      text.charCodeAt(mid - 1) <= 0xdbff
        ? mid - 1
        : mid;

    if (measure(`${text.slice(0, end)}${suffix}`) <= maxBytes) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  const end =
    low > 0 &&
    low < text.length &&
    text.charCodeAt(low - 1) >= 0xd800 &&
    text.charCodeAt(low - 1) <= 0xdbff
      ? low - 1
      : low;

  return `${text.slice(0, end)}${suffix}`;
};

/**
 * Own and bound model-facing tool output parts under `toolResultBounds.maxBytes`.
 * Unserializable parts fail closed to `undefined` so the bounded `encodedResult` applies.
 * Oversized outputs collapse via `Prompt.toolModelOutputToText` into a bounded text part.
 */
export const boundToolModelOutput = (
  parts: ReadonlyArray<Prompt.ToolModelOutputPart>,
  maxBytes: number,
): Effect.Effect<BoundedToolModelOutput | undefined> =>
  encodeToolModelOutput(parts).pipe(
    Effect.flatMap((encoded) => {
      let jsonText: string | undefined;

      try {
        jsonText = JSON.stringify(encoded);
      } catch {
        return Effect.succeed(undefined);
      }
      if (jsonText === undefined) return Effect.succeed(undefined);

      if (utf8ByteLength(jsonText) <= maxBytes) {
        let reparsed: unknown;

        try {
          reparsed = JSON.parse(jsonText);
        } catch {
          return Effect.succeed(undefined);
        }

        return decodeEncodedToolModelOutput(reparsed).pipe(
          Effect.map((owned): BoundedToolModelOutput => ({
            parts: restoreToolModelOutput(owned),
            encoded: owned,
          })),
        );
      }

      const fallbackText = Prompt.toolModelOutputToText(parts);
      const suffix = `\n[tool modelOutput truncated to fit ${maxBytes} byte limit]`;

      const fitted =
        fitTextPart(fallbackText, suffix, maxBytes) ?? fitTextPart(fallbackText, "", maxBytes);

      if (fitted === undefined) return Effect.succeed(undefined);

      const clippedParts: ReadonlyArray<Prompt.ToolModelOutputPart> = [
        Prompt.textPart({ text: fitted }),
      ];

      return encodeToolModelOutput(clippedParts).pipe(
        Effect.map((encodedClipped): BoundedToolModelOutput => ({
          parts: clippedParts,
          encoded: encodedClipped,
        })),
      );
    }),
    Effect.orElseSucceed(() => undefined),
  );
