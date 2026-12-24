# Designing the shared harness

Start with the owning repository's existing harness. Exercise the real public interface and share scenario setup, measurement, and result definitions across agent commands, tests, and CI with thin entrypoints.

- **Start concrete:** support one real operation, selected workloads, explicit revisions/settings, reproducible fixtures, and machine-readable results plus a short human summary. Defer generic runners and plugin systems until repeated use demands them.
- **Separate determinism from live timing:** seeded inputs and operation counts isolate runtime work; measure network latency and live model behavior separately when they are the question. Calibrate timing gates to observed variance and report inconclusive runs explicitly.
- **Effect workloads:** exercise real services through repo test Layers and controlled `Clock` for deterministic checks (never wall-clock sleeps); use real elapsed time for timing benchmarks and real storage/adapters when transactions or lifecycle are under test.
- **Encode recurring mistakes in tooling:** turn repeated mechanical corrections into a type, schema, lint rule, runtime invariant, or focused check at the owner instead of repeating prompt warnings. Every new check must catch a real failure and earn its runtime cost.
