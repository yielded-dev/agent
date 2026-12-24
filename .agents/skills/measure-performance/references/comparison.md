# Comparable measurements

Record revision, environment, workload, model/settings, concurrency, and cold vs warm state. Measure before changing the path, reuse a matching baseline, or recover one from the prior revision in the same harness; a missing baseline stays an explicit gap.

## Compare complete behavior

- **Use enough samples to beat noise:** a single run is a smoke check; deterministic work counts expose extra work but do not prove latency. Interleave runs when load or cache drift matters.
- **Verify real completion:** keep failures, retries, timeouts, slow samples, and completed-work counts in the comparison. Report typical values and spread (including tails when sample count supports them).
- **Judge end-to-end work:** a microbenchmark win cannot justify a slower critical path. Sanity-check surprising gains against the component's share of total time.
- **CI cache/concurrency claims:** include setup and transfer cost, check invalidation and nested concurrency, and compare fresh hosted cold vs cached runners.

## Evidence and decision

Before calling a critical-path change ready to land, report baseline vs candidate numbers in a compact table (revisions, workload, samples, spread, evidence links). Keep reusable benchmark code in the repo and compact raw run data in artifacts.

Fix or drop material regressions; bring unavoidable regressions to the user with the quantified tradeoff. Never relabel reduced work as a demonstrated speedup, and revert ineffective optimizations without another stated benefit.
