---
name: show-me
description: Help the user understand the current topic visually with concise diagrams, code-shape sketches, and focused HTML artifacts.
metadata:
  source: "https://github.com/humanlayer/skills/tree/3c2629142c5d437428269b1b722b08c0b87f574d/plugins/show-me/skills/show-me"
  source_commit: "3c2629142c5d437428269b1b722b08c0b87f574d"
  source_skill: "show-me"
---

# Show me

Explain the current topic visually. Skip preamble, keep prose brief, and pick the smallest view that lands the point (a simple answer may need no visual).

- Logic or algorithms: pseudocode.
- Runtime control flow: a call tree.
- UI structure: a component tree showing relevant state and module boundaries.
- File ownership or broad refactor: a shallow file tree.
- Component interaction or data flow: Mermaid (`sequenceDiagram` when call order matters; keep ≤12 nodes for readability).
- Change to an existing shape: a small `diff` (show the full block when mostly new or when the user needs a copyable target).

Read [examples](references/examples.md) when shaping a view. Strip unrelated calls, files, props, and states; pair each visual with the short text it supports without repeating the diagram in prose.

For rich layouts or interactive comparisons, use an inline artifact if supported or one focused HTML file matching the product's visual language with realistic labels, then open/link it using whatever preview tool the environment provides.

Match destination rendering: use plain chat Markdown in chat (bold labels, no `###`, no `---`, no em dashes) and Mermaid/fenced code in GitHub PRs (see [PR explanation](../pull-requests/references/explanation.md)). Distinguish proposed behavior from running code, and never present invented numbers as measurements.
