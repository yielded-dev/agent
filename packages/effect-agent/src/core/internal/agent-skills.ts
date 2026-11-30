import * as Skill from "effect/ai/Skill";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as PlatformError from "effect/PlatformError";
import * as Schema from "effect/Schema";

import { PinnedTool } from "../ToolExposure.ts";
import { ToolExecutionClass } from "./tool-execution.ts";
import { utf8ByteLength } from "./utf8.ts";

/** Immutable model-readable snapshot captured from a native Effect Skill bundle. */
export interface CapturedSkill {
  readonly name: string;
  readonly description: string;
  readonly compatibility?: string | undefined;
  readonly instructions: string;
  readonly files: Readonly<Record<string, string>>;
}

export const SkillLoadResult = Schema.Struct({
  name: Schema.String,
  instructions: Schema.String,
  compatibility: Schema.optionalKey(Schema.String),
  files: Schema.Array(Schema.String),
});

export const SkillReadResult = Schema.Struct({
  name: Schema.String,
  path: Schema.String,
  content: Schema.String,
  startLine: Schema.Natural,
  endLine: Schema.Natural,
  totalLines: Schema.Natural,
  nextOffset: Schema.NullOr(Schema.Natural),
});

export class SkillLookupError extends Schema.TaggedError<SkillLookupError>()("SkillLookupError", {
  reason: Schema.Literals([
    "SkillNotFound",
    "FileNotFound",
    "UnsupportedFile",
    "InvalidRange",
    "ContentTooLarge",
  ]),
  message: Schema.String,
}) {}

export const SkillTool = Context.Reference<boolean>("@yielded/agent/core/SkillTool", {
  defaultValue: () => false,
});

export const isSkillTool = (tool: Tool.Any): boolean => Context.get(tool.annotations, SkillTool);

const loadParameters = Schema.Struct({ name: Schema.String });

const readParameters = Schema.Struct({
  name: Schema.String,
  path: Schema.String,
  offset: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThan(0))),
  limit: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThan(0))),
});

const loadDescriptionBase =
  "Load the complete instructions and available text-file paths for a named skill.";

const loadDescriptionWithCatalog = (skills: ReadonlyArray<CapturedSkill>): string =>
  `${loadDescriptionBase} When a skill matches the task, call load_skill and follow its instructions within existing permissions. Loading does not execute scripts.\nAvailable skills:\n` +
  JSON.stringify(
    skills.map((skill) => ({
      name: skill.name,
      description: skill.description,
    })),
  );

const makeLoadTool = (description: string) =>
  Tool.make("load_skill", {
    description,
    parameters: loadParameters,
    success: SkillLoadResult,
    failure: SkillLookupError,
    failureMode: "return",
  })
    .annotate(SkillTool, true)
    .annotate(Tool.Readonly, true)
    .annotate(PinnedTool, true)
    .annotate(ToolExecutionClass, "readonly");

const loadTool = makeLoadTool(loadDescriptionBase);

const readTool = Tool.make("read_skill_file", {
  description:
    "Read a skill's text file using a path relative to its root. offset is one-based (default 1); limit caps lines, otherwise return as many complete lines as fit. Continue with nextOffset until null.",
  parameters: readParameters,
  success: SkillReadResult,
  failure: SkillLookupError,
  failureMode: "return",
})
  .annotate(SkillTool, true)
  .annotate(Tool.Readonly, true)
  .annotate(PinnedTool, true)
  .annotate(ToolExecutionClass, "readonly");

export const skillToolkit = Toolkit.make(loadTool, readTool);

export type HasSkills<Skills extends ReadonlyArray<Skill.Skill> | undefined> = [
  Exclude<Skills, undefined>,
] extends [never]
  ? false
  : [Exclude<Skills, undefined>[number]] extends [never]
    ? false
    : true;

export type SkillToolkit<T extends Toolkit.Any, Enabled extends boolean> = Enabled extends true
  ? Toolkit.Toolkit<
      T["tools"] & {
        readonly load_skill: typeof loadTool;
        readonly read_skill_file: typeof readTool;
      }
    >
  : T;

// Internal indexes keep binary path names for UnsupportedFile without retaining binary bytes.
const skillFileLists = new WeakMap<CapturedSkill, ReadonlyArray<string>>();
const skillBinaryPaths = new WeakMap<CapturedSkill, ReadonlySet<string>>();

export const snapshotSkills = (
  skills: ReadonlyArray<Skill.Skill> | undefined,
): ReadonlyArray<CapturedSkill> => {
  const names = new Set<string>();
  const snapshots: Array<CapturedSkill> = [];

  for (const input of skills ?? []) {
    const skill = Schema.decodeSync(Skill.Skill)(input);

    if (names.has(skill.frontmatter.name)) {
      // oxlint-disable-next-line effect/no-untyped-throw -- Agent.make is a synchronous constructor; reject invalid arguments with a tagged error.
      throw new PlatformError.BadArgument({
        module: "Agent",
        method: "make",
        description: `Duplicate skill name: ${skill.frontmatter.name}`,
      });
    }
    names.add(skill.frontmatter.name);
    if (skill.frontmatter["disable-model-invocation"] === true) continue;

    const textFiles: Record<string, string> = {};
    const binaryPaths = new Set<string>();

    for (const [path, value] of Object.entries(skill.files)) {
      if (typeof value === "string") {
        Object.defineProperty(textFiles, path, { value, enumerable: true });
      } else {
        binaryPaths.add(path);
      }
    }

    const snapshot: CapturedSkill = Object.freeze({
      name: skill.frontmatter.name,
      description: skill.frontmatter.description,
      ...(skill.frontmatter.compatibility === undefined
        ? {}
        : { compatibility: skill.frontmatter.compatibility }),
      instructions: skill.instructions,
      files: Object.freeze(textFiles),
    });

    skillFileLists.set(snapshot, Object.freeze(Object.keys(textFiles).sort()));
    if (binaryPaths.size > 0) skillBinaryPaths.set(snapshot, binaryPaths);
    snapshots.push(snapshot);
  }

  return Object.freeze(snapshots);
};

export const withSkillTools = (
  toolkit: Toolkit.Any,
  skills: ReadonlyArray<CapturedSkill>,
  reserveToolNames = skills.length > 0,
): Toolkit.Any => {
  if (!reserveToolNames && skills.length === 0) return toolkit;
  for (const name of [loadTool.name, readTool.name]) {
    if (!Object.hasOwn(toolkit.tools, name)) continue;
    // oxlint-disable-next-line effect/no-untyped-throw -- Agent.make is a synchronous constructor; reject invalid arguments with a tagged error.
    throw new PlatformError.BadArgument({
      module: "Agent",
      method: "make",
      description: `${name} is reserved for Agent skills`,
    });
  }
  if (skills.length === 0) return toolkit;

  return Toolkit.make(
    ...Object.values(toolkit.tools),
    makeLoadTool(loadDescriptionWithCatalog(skills)),
    readTool,
  );
};

const missingSkill = () =>
  SkillLookupError.make({
    reason: "SkillNotFound",
    message: "The requested skill is not available.",
  });

const tooLarge = () =>
  SkillLookupError.make({
    reason: "ContentTooLarge",
    message: "The complete skill content does not fit the configured tool-result limit.",
  });

const encodeLoad = Schema.encodeSync(Schema.fromJsonString(SkillLoadResult));
const encodeRead = Schema.encodeSync(Schema.fromJsonString(SkillReadResult));

export const loadSkill = (
  skills: ReadonlyArray<CapturedSkill>,
  name: string,
  maxBytes: number,
): Effect.Effect<typeof SkillLoadResult.Type, SkillLookupError> =>
  Effect.suspend(() => {
    const skill = skills.find((candidate) => candidate.name === name);

    if (skill === undefined) return Effect.fail(missingSkill());

    const result = {
      name,
      instructions: skill.instructions,
      ...(skill.compatibility === undefined ? {} : { compatibility: skill.compatibility }),
      files: [...(skillFileLists.get(skill) ?? Object.keys(skill.files).sort())],
    };

    return utf8ByteLength(encodeLoad(result)) <= maxBytes
      ? Effect.succeed(result)
      : Effect.fail(tooLarge());
  });

export const readSkillFile = (
  skills: ReadonlyArray<CapturedSkill>,
  request: typeof readParameters.Type,
  maxBytes: number,
): Effect.Effect<typeof SkillReadResult.Type, SkillLookupError> =>
  Effect.suspend(() => {
    const skill = skills.find((candidate) => candidate.name === request.name);

    if (skill === undefined) return Effect.fail(missingSkill());

    const content = Object.hasOwn(skill.files, request.path)
      ? skill.files[request.path]
      : undefined;

    if (content === undefined) {
      if (skillBinaryPaths.get(skill)?.has(request.path)) {
        return Effect.fail(
          SkillLookupError.make({
            reason: "UnsupportedFile",
            message: "Only text skill files can be read.",
          }),
        );
      }

      return Effect.fail(
        SkillLookupError.make({
          reason: "FileNotFound",
          message: "The requested path is not a file in this skill bundle.",
        }),
      );
    }

    const offset = request.offset ?? 1;
    const lines = content.split("\n");

    if (
      !Number.isSafeInteger(offset) ||
      offset < 1 ||
      offset > lines.length ||
      (request.limit !== undefined && (!Number.isSafeInteger(request.limit) || request.limit < 1))
    ) {
      return Effect.fail(
        SkillLookupError.make({
          reason: "InvalidRange",
          message: "Offset and limit must be positive integers selecting an existing line.",
        }),
      );
    }
    const available = Math.min(lines.length - offset + 1, request.limit ?? lines.length);

    // Measure the JSON envelope once (with endLine=0 (1 byte) and nextOffset=null (4 bytes)).
    const fixedBytes =
      utf8ByteLength(
        encodeRead({
          name: request.name,
          path: request.path,
          content: "",
          startLine: offset,
          endLine: 0,
          totalLines: lines.length,
          nextOffset: null,
        }),
      ) - 5;

    const reachesEnd = offset + available > lines.length;
    let contentBytes = 0;
    let fitted = 0;

    for (let count = 1; count <= available; count += 1) {
      const line = lines[offset - 1 + count - 1] ?? "";
      const lineBytes = utf8ByteLength(JSON.stringify(line)) - 2;
      const nextContentBytes = count === 1 ? lineBytes : contentBytes + 2 + lineBytes;
      const endLineBytes = String(offset + count - 1).length;
      const nextOffsetBytes = offset + count <= lines.length ? String(offset + count).length : 4;
      const totalBytes = fixedBytes + endLineBytes + nextOffsetBytes + nextContentBytes;

      contentBytes = nextContentBytes;
      if (totalBytes <= maxBytes) {
        fitted = count;
      } else {
        const minFutureNextOffsetBytes = reachesEnd
          ? Math.min(nextOffsetBytes, 4)
          : nextOffsetBytes;

        if (fixedBytes + endLineBytes + minFutureNextOffsetBytes + nextContentBytes > maxBytes) {
          break;
        }
      }
    }

    if (fitted === 0) {
      return Effect.fail(
        SkillLookupError.make({
          reason: "ContentTooLarge",
          message: "The first requested line does not fit the configured tool-result limit.",
        }),
      );
    }

    return Effect.succeed({
      name: request.name,
      path: request.path,
      content: lines.slice(offset - 1, offset - 1 + fitted).join("\n"),
      startLine: offset,
      endLine: offset + fitted - 1,
      totalLines: lines.length,
      nextOffset: offset + fitted <= lines.length ? offset + fitted : null,
    });
  });
