# Durable Objects

Identify the object's identity, coordination scope, durable state, and callers first. Preserve existing class names and storage migration history.

## State and concurrency

- **Coordination boundary:** Scope each object to the entities that must coordinate. Split independent entities as scale requires, but evaluate traffic and responsibilities before calling a bounded singleton a bottleneck.
- **Durable storage:** Persist any acknowledged state that must survive eviction or failure; memory is cache only. Prefer SQLite for new objects, keep migration history intact, and plan schema migrations explicitly for deployed classes (checking existing data and partially completed upgrades).
- **Atomicity and gates:** Know the input/output gate behavior of your storage API ([rules of Durable Objects](https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/)). Synchronous SQLite ops without intervening awaits differ from async-separated ops; wrap required atomic units in a transaction rather than assuming every `await` breaks atomicity.
- **`blockConcurrencyWhile`:** Keep it short and scoped to initialization or a concrete invariant, with no external network calls. Reconstruct needed state after eviction and keep initialization safe to repeat.

## Calls and lifecycle

- **Transport and identity:** Prefer typed RPC for service calls; keep HTTP for transports that require it (such as incoming WebSocket upgrades). Enforce authentication and authorization at the trust boundary. Route repeat calls to the same identity and persist mappings for opaque generated IDs, since changing names or namespaces routes to a different object and storage.
- **Alarms:** Each object holds one alarm time; setting a new one replaces the previous one. Store multiple deadlines in durable state and schedule the next due time. Keep alarm handlers retry- and interruption-safe, with explicit deduplication for external side effects ([alarm docs](https://developers.cloudflare.com/durable-objects/api/alarms/)).
- **Hibernating WebSockets:** Reconstruct connection metadata from durable state or supported attachments on wake. Never rely on constructors, in-memory maps, or ordinary timers surviving eviction, and handle close/error paths so presence never goes stale ([WebSocket docs](https://developers.cloudflare.com/durable-objects/best-practices/websockets/)).

## Verification

- **Environment:** Reuse the existing Worker test setup and generated bindings; do not add a parallel standalone test config. Check runtime helpers against installed versions and [Cloudflare's testing guidance](https://developers.cloudflare.com/durable-objects/testing/).
- **Coverage:** Verify the changed behavior (RPC responses/failures, durable state across a fresh instance, retry-safe alarms, post-hibernation connection state) with real migrations when schemas change. In-memory mocks alone do not prove platform storage or lifecycle semantics. Exercise the running app if tests are not added, and state explicitly when eviction, retries, or multi-request coordination remain unverified.
