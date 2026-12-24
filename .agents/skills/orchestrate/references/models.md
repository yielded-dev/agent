# Model selection

Personal orchestration defaults. Select only models and effort levels offered by the current client.

| Work | OpenAI model | Effort |
| --- | --- | --- |
| Bounded search or mechanical inspection | `gpt-6.1-sol` | `low` |
| Implementation, diagnosis, or review | `gpt-6.1-sol` | `high` |
| Difficult reasoning or interacting constraints | `gpt-6-astra` | `xhigh` |
| Hardest problems requiring deeper reasoning | `gpt-6-astra` | `max` |

Choose by problem difficulty, not role name. Honor explicit task-specific user choices; if the client cannot express the choice, report the limit and use an accepted option.

- **Codex:** custom-agent files omit model fields so spawn-time overrides work. Pass `fork_turns: "none"` with a focused brief when overriding. If overrides are unavailable, inherit the parent model unless that conflicts with an explicit task choice. Service tier follows the root session.
- **Grok:** use `model` and `reasoning_effort` spawn fields (`gpt-6.1-sol`, `gpt-6-astra`).
- **OpenCode 2:** use `provider/model#variant` (such as `openai/gpt-6.1-sol#high`) when available.

Sources: [Codex custom agents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [OpenCode 2 agents](https://opencode.ai/v2/docs/agents/), and `~/.grok/docs/user-guide/16-subagents.md`. Checked 2026-10-15.
