# Cloudflare Worker API

Follow [Effect](../../effect/SKILL.md), [Cloudflare](../../cloudflare/SKILL.md), and [Alchemy](../../alchemy/SKILL.md) for their respective boundaries. Read installed or primary Cloudflare docs before picking Wrangler config, compatibility dates, bindings, or local dev commands, and keep bindings owned by Alchemy or the existing deployment config.

## Boundary

- **Host isolation:** Model the Worker as a deployable package with an explicit host boundary. Keep contracts and application services independent of Worker globals.
- **Entrypoint assembly:** Translate bindings, requests, execution context, and platform failures at the entrypoint, then assemble the application layer once.
- **Effect HTTP:** Define shared HTTP contracts before handlers, keep failures typed across the application, and wire the final handler to the Worker adapter. Generate clients or OpenAPI from the same contract when needed.

## Configuration

- **Generated bindings:** Derive binding types from the owning deployment config and include them in package typechecks with no hand-maintained ambient duplicates.
- **Secrets and environments:** Separate secret names from secret values. Scope environment-specific resources in Alchemy or deployment config instead of branching in application code.
- **Commands and skills:** Wire Worker dev, typegen, deploy, and dry-run into the repository's command authority. Add only the narrow Cloudflare skills for products actually used.

## Completion

1. Generate bindings, run repository validation, and build or dry-run the Worker.
2. Exercise one request through the real Worker entrypoint.
3. Verify streaming, request cancellation, background work, observability, and binding failure handling before declaring the API ready.
