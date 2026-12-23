---
"@yielded/agent": patch
"@yielded/agent-ai-decision": patch
"@yielded/agent-platform-cloudflare": patch
"@yielded/agent-platform-node": patch
"@yielded/agent-pr-review": patch
"@yielded/agent-storage-cloudflare": patch
"@yielded/agent-storage-memory": patch
"@yielded/agent-storage-postgres": patch
"@yielded/agent-storage-sql": patch
"@yielded/agent-storage-sqlite": patch
"@yielded/agent-testing": patch
---

Upgrade to Effect 4.2 (`peerDependencies` now require `effect` `^4.2.0`), preserve tool `modelOutput` through `AgentRuntime` and durable `ToolCallSettled` records, and batch multi-statement SQL operations with `SqlClient.batch`.
