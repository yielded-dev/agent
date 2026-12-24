---
name: decisions
description: "Walk the user through open decisions strictly one per message in plain Markdown: pick at the top, spaced prose, concrete visuals, no question widgets or trigger boilerplate."
---

# Decisions

Walk the user through open decisions **strictly one per message** so they build the mental model fast and decide in their own words (by keyboard or voice, in a terminal or on a phone).

For a status summary before making calls, use [catch-up](../catch-up/SKILL.md). When the decision is about a pull request or branch to review or merge, brief it first with [PR brief](../pull-requests/references/brief.md).

## The loop

1. **Order simplest to biggest** (or most time-sensitive first).
2. **Send one decision per message.** Never bundle two unrelated calls into one turn.
3. **Act on the answer right away.** Confirm what you did in one short line, then move to the next open decision.
4. **Never re-ask** a decision the user already settled, and never reach for a multiple-choice question widget.

## The shape

Every decision message follows the same comprehension-first structure:

1. **Spacious three-line opener** (blank lines between each line so it breathes in terminal panes and on phones):
   - Line 1: `*Decision N of M*` (omit if there is only one open decision).
   - Line 2: `**<Plain-English title>**`
   - Line 3: `*My pick: **<Choice>***`
2. **Normal connected sentences with generous spacing.** Write short paragraphs separated by blank lines, the way a sharp teammate explains a call out loud. Skip robotic `Today:` / `Proposed:` / `Risk:` form fields.
3. **Show the real thing whenever seeing beats reading.** Drop in a concrete example of the user's actual problem, a Mermaid diagram, a compact 2 to 3 column table, a type or interface shape, a call graph, or a before-and-after diff. Keep prose and visual complementary: do not repeat in text what the visual already shows.
4. **Name the hinge and reversibility naturally.** State the single tipping point that flips the choice (*"Only pick B if you need X"*) and whether the call is easily reversible (two-way) or hard to undo (one-way).
5. **End naturally.** Ask a short plain question, or stop when the choice is obvious. Never append `Say **"1"** or **"2"**` trigger boilerplate.

## Examples

**Multi-option technical choice:**

````markdown
*Decision 1 of 2*

**Key remapper config**

*My pick: **Flat rules***

We want the launcher to replace your three remapping rules without turning into a huge JSON file. The only real difference between the two shapes is whether rules live in one flat list or inside named layers.

```toml
# Flat rules (my pick)
tap_hold = { key = "caps_lock", tap = "esc", hold = "lctrl" }
swap     = { device = "Split keyboard", from = "lctrl", to = "lcmd" }
block    = "cmd+f1"

# Layered keymap
[layers.base]
caps_lock = { tap = "esc", hold = "lctrl" }
"cmd+f1"  = "none"
[devices."Split keyboard"]
lctrl = "lcmd"
```

Flat rules read like English and cover 100% of your setup today, and we can add layers later without breaking anything. Only go with layers if you want firmware-style sub-layers right away.

Good to go with flat rules?
````

**Single-call decision with a diagram:**

````markdown
*Decision 2 of 2*

**Ship the memory watchdog in dry-run mode first?**

*My pick: **Dry-run for 48h***

Last night two Python jobs inside an agent session spiked to 46 GB and froze the workstation. The design is a small watchdog that tracks memory by process subtree and only watches processes spawned inside an agent's shell, so it can never touch the agent server itself.

```mermaid
flowchart LR
  A[agent shell] --> B[agent subtree]
  B -->|footprint > cap| C{mode}
  C -->|dry-run| D[log only]
  C -->|live| E[SIGTERM then SIGKILL]
```

Running dry-run first lets us confirm it catches real spikes without false positives, and it will not stop anything until you turn live mode on.

Should we start with dry-run, go straight to live, or leave it parked?
````

## Chat Markdown rules

- **Plain Markdown only.** No custom UI blocks and no question widgets.
- **Bold labels, never `###` headings, and single blank lines, never `---`.**
- **Compact tables (2 to 3 columns, short cells) and small Mermaid diagrams** when they land faster than prose.
- **No `>` blockquotes** (except verbatim quotes from a person), **no emoji bullets, and no em dashes.**
- **Never start a line with `#123`.** Write `PR #123`. Never double-wrap inline code backticks.
- **Plain English everywhere.** Translate PR numbers, commit hashes, flags, and internal symbols into what changes for the user so they can answer cold without remembering yesterday's session.

Attribution is in [NOTICE](NOTICE).
