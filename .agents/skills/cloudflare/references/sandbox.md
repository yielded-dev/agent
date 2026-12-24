# Cloudflare Sandbox SDK

Inspect the installed SDK, Worker bindings, container image, and lifecycle owner first. Docker is only required for local container execution, not remote SDK or docs tasks. Preserve host ownership of containers and previews.

## Setup

- **Exports and bindings:** Inspect the Worker entrypoint, Durable Object binding and migrations, container image, and instance settings. Export the `Sandbox` class (or project subclass) as required by the installed SDK, match the binding to that export, and preserve deployed class names and migration history.
- **Versions and image:** Choose image and SDK versions together per the project's lock and image policy, verifying compatibility before upgrading. Add only dependencies the workload needs rather than copying example tags or capacities.
- **Local verification:** Use Docker when exercising local container behavior, preferring the repo's existing local or deployed test route. Report missing capabilities that block verification; do not install infrastructure just to inspect SDK code. Adapt [the SDK getting-started guide](https://developers.cloudflare.com/sandbox/get-started/) and [examples](https://github.com/cloudflare/sandbox-sdk/tree/main/examples) to the target repo.

## Execution and resource ownership

- **Isolation:** Pick a sandbox ID matching user or task isolation. Reusing an ID reuses state; never share one user's files or interpreter context with another.
- **Execution APIs:** Use command execution for shell workloads and interpreter contexts for stateful language execution with structured results. Check installed APIs for timeouts, streaming, cancellation, exit codes, and path semantics, and handle non-zero process failures explicitly (successful transport does not mean a successful command).
- **Lifetimes:** Track processes, contexts, and exposed ports. Clean up temporary resources you own, including on cancellation or partial failure. Keep user-requested persistent sessions alive and never destroy a host-managed or shared sandbox because a single command finished.
- **Ports and previews:** Expose ports only when required and permitted by the host. Treat preview URLs as capabilities, publish them only through the host's approved path, and diagnose exposure issues via the [service exposure guide](https://developers.cloudflare.com/sandbox/guides/expose-services/).
- **Safe retries:** Before retrying a command that may have written data, inspect its outcome or use an idempotent operation. If cleanup or authorization cannot be confirmed, stop and report the exact outstanding resource.
