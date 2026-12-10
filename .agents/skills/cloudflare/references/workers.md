# Workers runtime

Follow installed generated types and the repository's command authority.

## Runtime boundaries

- **Request isolation:** Keep request state and I/O within the request or an explicit application lifetime. Share immutable constants only; never let mutable globals leak identity or data across requests.
- **Streams and bounds:** Stream large or unbounded bodies instead of buffering them, preserve cancellation and backpressure, never consume a body twice, and bound work driven by client sizes or upstream responses.
- **Async lifetimes:** Await work required for the response. Use the execution context for permitted post-response work within its lifetime (`void` neither keeps a Promise alive nor handles failure). Use queues or workflows for work that must outlive the request.
- **Boundaries and Effect:** Keep authentication, decoding, and error mapping at the entrypoint. In Effect apps, preserve existing service and Layer ownership instead of forcing plain async patterns into an Effect handler.
- **API checks:** Verify limits and behavior against installed types and the [Workers runtime documentation](https://developers.cloudflare.com/workers/runtime-apis/).

## Configuration

- **Bindings and data:** Use generated binding types and the effective config for the target environment. Prefer service/resource bindings when available, preserve existing database connection ownership, and adopt Hyperdrive only for matching connection needs.
- **Compatibility and secrets:** Add compatibility flags only for dependencies in use, and treat compatibility-date bumps as runtime changes requiring verification. Keep secrets in the configured secret store or binding mechanism.
- **Telemetry scope:** Follow existing error-capture, logging, tracing, sampling, and sensitive-field rules; a narrow Worker change does not warrant a second telemetry system or global sampling changes.
- **Reference checks:** Consult [Workers best practices](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/) for platform questions, validating signatures against the installed toolchain rather than newer external types.

## Review and verification

- **Focused review:** Trace the changed request or event path, its capabilities, and its failure/cancellation paths; inspect config only where it affects that path. Ground every finding in a concrete failure or risk, skip unrelated hardening, and confirm uncertain APIs against installed declarations and docs before flagging violations. Keep audits read-only unless fixes were requested.
- **Runtime check:** Run the repository's commands and exercise the affected handler in its real runtime or existing integration setup (a new Worker does not by itself require a new test suite). Report what ran, observed results, and any unverified runtime behavior.
