# Audit Effect Architecture

Use installed Effect docs for library APIs; use this guide for application-architecture judgments. Read [service-and-boundary-audit.md](service-and-boundary-audit.md), then:

1. Establish the repository's local architecture and testing rules.
2. Inventory every service, Layer, dependency path, runtime authority, test substitute, and unsafe type boundary in scope.
3. Trace each capability to its owner and composition root.
4. Classify each candidate as a built-in capability, application authority, technology adapter, explicit value, framework boundary, or pass-through abstraction.
5. Report evidence-backed findings and explicit keep decisions. Never propose a wrapper, service, or Schema merely for symmetry.

When asked only to audit or review, stop after the findings. Implement changes only when requested.
