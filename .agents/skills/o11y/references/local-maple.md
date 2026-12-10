# Local tracing with Maple

Use Maple for local OTLP collection and trace inspection (checked against Maple 0.0.22; verify flags with `maple --help`).

## Collector and application

Check for a running collector with `maple whoami --local` and reuse it. If none is running, start one via the project's dev workflow or an owned terminal:

```sh
MAPLE_TELEMETRY=off maple start --host 127.0.0.1 --port 4318 --offline
```

- **Flags:** `--offline` serves the bundled UI; `MAPLE_TELEMETRY=off` disables Maple's own telemetry without affecting app ingest. Keep the loopback bind, and preserve the existing store/history unless a task needs an isolated port or store ([Maple Local](https://maple.dev/docs/local-mode/)).
- **App environment:** Configure via the app's existing env mechanism:

```sh
export OTEL_EXPORTER_OTLP_ENDPOINT="http://127.0.0.1:4318"
export OTEL_SERVICE_NAME="my-api"
export OTEL_TRACES_EXPORTER="otlp"
export OTEL_LOGS_EXPORTER="otlp"
```

`OTEL_EXPORTER_OTLP_ENDPOINT` is an OTLP/HTTP base URL. Signal-specific URLs end in `/v1/traces` or `/v1/logs`; check existing overrides so paths are not doubled. Env vars alone do not instrument an app; see [Effect OTLP](effect-otlp.md) for wiring.

## Query a focused operation

```sh
maple services --local --since 10m
maple traces --local --service my-api --since 10m --limit 10
maple trace --local "$TRACE_ID"
maple logs --local --trace-id "$TRACE_ID" --since 10m --limit 20
```

- **Query discipline:** Set `TRACE_ID` from the target trace. Keep `--local` explicit so a stored hosted login cannot select another backend. Output is JSON by default; narrow by service, time, and trace before expanding ([CLI reference](https://maple.dev/docs/reference/cli/)).
- **Troubleshooting and cleanup:** Exercise the real operation, then inspect its trace tree and logs. For missing data, verify endpoint, service, exporter enablement, and flush lifecycle before re-running. Stop only collectors this task owns (via its terminal or `maple stop` with the matching data directory). Local traces explain work; local timings do not measure deployed Cloudflare performance.
