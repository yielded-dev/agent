# Verification

Check [test selection](../../../testing/SKILL.md) before adding tests. Default to existing checks and direct requests; treat the scenarios below as targeted verification questions, not a required test matrix. Use failure-first development when an isolated test is warranted.

## Contract tests

- Decode and re-encode representative request, success, and error values.
- Prove branded path/query/header values reject invalid wire input.
- Encode any `Schema.Class` headers as generated clients receive them.
- Assert each expected error carries its intended HTTP status and body encoding.
- Compare or smoke-test generated OpenAPI when the public contract changes.

## Unknown codec audit

- Inventory every `Schema.decodeUnknown*` and `Schema.encodeUnknown*` call in the changed scope and record its untyped-boundary justification (`JSON.parse`, `Response.json`, external message, or persistence API returning `unknown`).
- Replace any call whose input is already the schema's `Encoded` or `Type` with the matching typed `Effect`, `Sync`, `Exit`, `Option`, `Result`, or `Promise` codec.
- Never use an unknown codec to hide a `Schema.Class` or static type mismatch; construct or map the typed value instead. Document any lint suppression locally with the boundary justification.

## Server tests

- Build changed groups through existing static checks and provide deterministic test layers for services and middleware.
- Prove each handler exposes only its endpoint's declared errors; exercise expected reason mapping and unexpected defects separately.
- Exercise success, declared failure, malformed input, middleware rejection, and cross-field boundary invariants (before the workflow runs).
- Exercise raw routes separately to prove middleware-equivalent identity and security parity.
- Use installed `HttpApiTest` or an in-memory `HttpClient` when available, otherwise invoke the built HTTP app directly. Avoid mocking so low that request encoding and response decoding are skipped.

## Client tests

- Derive the client from the same root API as the server.
- Provide every `requiredForClient` middleware via `HttpApiMiddleware.layerClient` and assert request transformation.
- For Atom clients, pick relevant scenarios from [Effect Atom testing](../atom/effect-atom-testing.md) with a deterministic HTTP layer so request encoding, invalidation, and lifecycle stay observable.

## Optional boundary map

Use this map when tracing complex cross-boundary changes to spot unverified outcomes (empty cells do not mandate new tests):

| Contract | Middleware | Handler/service | Client/query/mutation | Tests |
| --- | --- | --- | --- | --- |
| Params, query, headers, payload, success, errors | Scope, provided services, errors | Identifier, invariants, workflow | Typed call shape, identity, cache/invalidation | Round-trip and boundary behavior |
