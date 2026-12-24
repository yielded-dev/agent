# Default TypeScript repository

Use this baseline (originating from Dev Kit) for the stack's default Vite+ foundation while preserving explicit user choices and existing repository conventions.

## Foundation

- **Package manager:** Use Bun and pin its version via `packageManager`.
- **Command authority:** Use Vite+ for install, format, lint, tests, typecheck, builds, and repository tasks; check its installed docs before picking config keys or commands.
- **Local ownership:** Keep `vite.config.ts`, TypeScript configs, lint plugins, ignore patterns, and task composition local and repository-owned. Put generated files and vendored source in explicit tool ignores.
- **Validation parity:** Expose distinct format, lint, test, and pure typecheck commands composed into one full validation task, and invoke the exact same commands in CI.

## TypeScript

- **Config hierarchy:** Base the root config on actual runtime targets and the workspace graph. Child packages inherit shared strictness and declare only environment-specific libraries, paths, and emit settings. Place compiler plugins only where their file globs match.
- **Effect TypeScript-Go:** Install the commit-matched compiler and language service per installed Effect guidance (the copied Dev Kit baseline was `@effect/tsgo@0.48.1` with `typescript@7.0.2`; resolve current compatible versions from installed guidance instead of pinning that snapshot). Materialize any required patch helper into a repo-owned script so installs never depend on Dev Kit.
- **Language-service diagnostics:** Enable `preferTypedSchemaDecoder` at `"warning"` so already-typed inputs use the typed Schema decoder. Set `unknownRuleName` to `"error"` and these simplification diagnostics to `"warning"` (warnings block the compiler check by default):

```json
{
  "unknownRuleName": "error",
  "catchAllTagDispatchToCatchTag": "warning",
  "catchConditionalRefailToCatchIf": "warning",
  "catchIfTagToCatchTag": "warning",
  "catchRefailToTapError": "warning",
  "provideLayerSucceedToProvideService": "warning",
  "allOfMapToForEach": "warning",
  "flatMapConditionalToFilterOrFail": "warning",
  "flatMapIgnoredParamToAndThen": "warning",
  "optionMatchToFromOption": "warning",
  "timeoutCatchTagToTimeoutOrElse": "warning",
  "runOfExitToRunExit": "warning"
}
```

- **Diagnostic limits:** Keep smaller simplification rules at default suggestion severity, leave `schemaSync` off, do not enable the global strict diagnostic preset, and retain `unsafeEffectTypeAssertion` as a warning. Apply suggested rewrites only when they preserve failure, interruption, and resource semantics.
- **Unstable APIs:** Keep `unstableApiUsage` and `experimentalApiUsage` at default warning severity. Review reported APIs before adding project exceptions to `allowedUnstableApis` or `allowedExperimentalApis`, scoping each entry to an intentional module/subtree or `package/module#export`. Keep both lists empty in shared defaults so each consumer opts in explicitly.

## Workspaces

Create a package only for a real deployable, reusable boundary, or independently validated unit. Give each package a narrow public surface and a pure typecheck task, and ensure root validation runs every workspace rather than hiding failures behind a root-only compiler pass.

## Completion

Run full Vite+ validation plus at least one real build or startup path. Confirm zero imports from `@danieljvdm/dev-kit` and zero commands requiring the Dev Kit executable.
