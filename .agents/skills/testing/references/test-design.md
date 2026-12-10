# Test design

- **Assert at the owning public boundary:** derive expected results from the requirement, a worked example, or an independent fixture, never by repeating the implementation's calculation.
- **Prefer the real workflow:** use real storage/migrations for persistence bugs and a browser for UI interaction bugs. Avoid mocking internal collaborators that only verify current wiring, and never add an abstraction solely for mocking.
- **Control nondeterminism cleanly:** use repo clock controls instead of wall-clock sleeps. Keep partial substitutes local; any shared fake must faithfully implement everything its name promises.
- **Keep evidence lean:** record replay command, environment, expected vs observed output only when needed to reproduce. Keep secrets out of retained artifacts, and audit callers before removing shared test helpers.
