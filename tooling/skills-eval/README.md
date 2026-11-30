# Agent skills evaluation

Evaluates native Effect `Skill` discovery, progressive instruction loading, bounded file pagination,
and skill reloading across empty and pressured/compacted context windows against a live OpenAI
model. All grading is deterministic and programmatic (no judge model); reference codes are derived
from `--seed` so they cannot be recalled from training data.

## Scenarios

| Scenario                      | Context condition                              | What it verifies                                                                                                                                                                   |
| ----------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `empty-window-discovery`      | Empty context window                           | Selects matching skill among distractors, ignores `disable-model-invocation: true`, calls `load_skill` and `read_skill_file`, returns exact seed-derived policy code and approver. |
| `paginated-bounds-read`       | Tight `toolResultBounds` (`420` bytes)         | Follows `nextOffset` across multiple `read_skill_file` pages to reach rules near the bottom of a multi-line file.                                                                  |
| `full-window-prune-reload`    | Tight `contextTokenLimit` + `prune` compaction | Synthetic tool pressure triggers `clear-tool-results` compaction evicting earlier skill output; model still retrieves and applies exact skill rules.                               |
| `full-window-rollover-reload` | Explicit `new_context` rollover                | Model loads a skill before rollover, rolls into a fresh context window, reloads the skill/file after rollover, and returns exact codes from both phases.                           |

## Usage

Validate scenario definitions without credentials or model calls:

```sh
vp run skills-eval --validate
```

Run the live evaluation suite (requires `EFFECT_AGENT_LIVE=1` and `OPENAI_API_KEY`):

```sh
EFFECT_AGENT_LIVE=1 vp run skills-eval --model gpt-6.1-sol --effort low --output-dir .skills-eval/run-1
```

Run one scenario:

```sh
EFFECT_AGENT_LIVE=1 vp run skills-eval --scenario full-window-rollover-reload --model gpt-6.1-sol
```

Run deterministic harness tests:

```sh
vp run -F @yielded/agent-example-skills-eval test
```
