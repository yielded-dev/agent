# API and domain design

Six lenses for designing or auditing an API, module boundary, or domain model. A weak design usually lights up under several lenses at once; that overlap is the signal. Examples use TypeScript, and the principles hold in any language.

## Six lenses

**1. Single source of truth**

Store each fact once and derive everything else. *Test:* if the inputs change later, should this value change too? Yes: compute it. No: it is a historical fact (the price on a past receipt), so store it. A private rebuildable cache is fine.

```ts
// Before: total can disagree with items
type Cart = { items: Item[]; total: number }

// After: derived on demand; the receipt freezes what was charged
type Cart = { items: Item[] }
const total = (cart: Cart) => cart.items.reduce((sum, i) => sum + i.price * i.qty, 0)
type Receipt = { items: Item[]; paid: number }
```

**2. Pure decisions, explicit effectful boundaries**

Keep complex stateless rules pure (inputs in, decision value out, I/O at the edge) so tests and simulations are cheap. Keep trivial glue as it is. In Effect code, effectful domain workflows still belong in Effect services with explicit error and service requirements and Layers composed at the owning boundary; do not replace Effect services with callback bags or nested runtimes just to force purity.

```ts
// Before: rule requires a DB, clock, and mailer to run
async function remind(id: string) {
  const inv = await db.invoices.get(id)
  if (inv.paid || Date.now() < inv.dueAt) return
  await mailer.send(inv.email, Date.now() < inv.dueAt + 7 * DAY ? "nudge" : "final")
}

// After: pure decision, thin shell
const reminder = (inv: Invoice, now: number): "none" | "nudge" | "final" =>
  inv.paid || now < inv.dueAt ? "none" : now < inv.dueAt + 7 * DAY ? "nudge" : "final"
```

**3. Make illegal states unrepresentable (Parse, don't validate)**

Model the real states the current use case needs as a discriminated union instead of synchronized booleans. Parse untrusted data once at the boundary into authoritative schemas or branded types (only where mixing primitives is a real error), and derive types and transport variants from that schema. Types prove shape, not authorization, freshness, or race freedom; enforce those at the authoritative boundary when required.

```ts
// Before: 8 combinations, 3 legal; every caller re-checks email
type Signup = { loading: boolean; user?: User; error?: string }
declare function invite(email: string): void

// After: only legal states exist; holding Email proves it parsed
type Signup = { state: "loading" } | { state: "done"; user: User } | { state: "failed"; error: string }
type Email = string & { readonly __brand: "Email" }
declare function parseEmail(raw: string): Email | undefined
declare function invite(email: Email): void
```

**4. Declarative replace over incremental mutation**

Say what the state *is* rather than the steps to reach it. When one owner holds the full state, replacing the whole value makes retries safe, undo trivial, and half-applied states impossible. When concurrent writers contribute (counters, spend, logs), send idempotent deltas or events deduplicated by stable ID.

```ts
// Before: retry inserts twice; crash leaves half a change
await layout.insert(dashboard, 1, chart)
await layout.remove(dashboard, 3)

// After (single owner): replace whole value
await layout.set(dashboard, [header, chart, table])

// After (concurrent writers): idempotent event by stable id
await spend.record({ id: chargeId, account, cents: 500 })
```

**5. Orthogonality**

Keep independent axes independent. Complecting shows up as sibling handlers copy-pasted per combination, two concerns braided into one flag, or a positional boolean tail. Prefer one explicit, composable call shape over convenience wrappers.

```ts
// Before: combinatorial siblings and boolean tails
exportUsersCsv(); exportUsersJson(); exportOrdersCsv()
exportData("orders", true, false)

// After: one named field per axis
exportData({ table: "orders", format: "csv", gzip: true })
```

**6. Encapsulation**

Each module hides one changeable decision (storage, wire format, key layout, TTL, retry policy). *Test:* change that decision and count external callers that must change; each one is a leak. A module that hides nothing is a fake seam: delete it.

```ts
// Before: every caller knows store, key layout, encoding, and TTL
await redis.set(`session:${user.id}`, JSON.stringify(session), "EX", 3600)

// After: all four can change inside one module
await sessions.save(user.id, session)

// Fake seam: hides nothing, delete it
const getUser = (id: string) => userClient.getUser(id)
```

Group code around the domain rules it owns rather than splitting load, validate, transform, and save across files that all must know the same invariants. Consumers import public exports, including inside the same repo. In Effect code, follow [effect](../../effect/SKILL.md) and keep runtime execution (`Effect.run*`) at integration edges.

## Workflows

**Designing with the user (call-site first):**
- Start from real call sites with real data before writing implementation or type scaffolding.
- List real use cases including failure and timeout cases. Peel apart **What** (rule), **Who** (role/product), **When/Where** (timing, concurrency, storage), and **How** (mechanism).
- Adjust one thing at a time until every use case reads cleanly at the call site. Stop there; implement when asked.

**Auditing an existing codebase:**
- Pin a commit SHA and fan out read-only workers via [orchestrate](../../orchestrate/SKILL.md), slicing by lens or area. Overlap is useful: convergence on the same spot ranks severity.
- Require each worker to verify in real code, try to **disprove** every finding first (guards, tests, or comments making it intentional), and cap at ~6 findings so nothing pads.
- Run one strong synthesis pass over the complete worker reports to drop false positives and group survivors into small, focused refactors citing `file:line` at the pinned SHA.
