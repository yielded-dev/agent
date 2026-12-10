# PR brief

Walk the user through a single PR or branch on one screen in chat. One PR per message. The reviewer should know what it does, how big it is, and where it lands in ten seconds before reading detail.

## Gather directly (never guess)

Suggested reruns are not proof tests passed. Inspect the branch directly:

```sh
B=$(git merge-base origin/main HEAD)
git log --oneline $B..HEAD   # every commit must belong to this PR
git diff --numstat $B HEAD   # bucket by top folder under src/, plus tests, docs/scripts, config
```

Check that the commit list holds only this PR's work. Stray commits (unreviewed visible work riding along or already-shipped commits from a stale base) are a blocker: say so on the first line and stop.

## Format

Use plain chat Markdown (bold labels, no `###` headings, no `---` rules, no em dashes):

```markdown
**<PR title in plain words>** · `<branch>` · *<ready / in review / needs you>*

**PR:** [#12345](https://github.com/<owner>/<repo>/pull/12345) · preview link if one exists

**What changes for people:** one sentence.
**Ask:** ship / review the video / pick an option. -> My pick: ...

**Size:** app +58 -35 · tests +316 -95 · docs +27 · 24 files
`app ██░░░░░░░░ tests ████████░░`

| Area | Files | Lines | What |
| --- | --- | --- | --- |
| Voice | 3 | +46 -24 | ... |

<mermaid: one `flowchart LR` map, areas as subgraphs, changed files as nodes, arrows for the call path added or fixed. Mark new files ★ and fixed spots in red. 12 nodes max.>

<mermaid: a sequence diagram of before -> after only when behavior changes over time (sync, gestures, animation).>

**Confidence:** high / medium / low, one line on why (review depth, live check, or concrete evidence; skip generic "tests pass" filler).

**Risk:** blast radius in one line, plus what is not verified.
```

## Rules

- Always link the PR as a full clickable URL under the title (plus a preview link if one exists), never bare `#12345`.
- Plain words first; keep file names inside the table and diagram.
- The 10-block size bar splits share of lines across app code vs tests vs docs so app scope stands out immediately.
- Put **Confidence** and **Risk** on their own separate lines.
- Drop generic `**Proof:** ran tests` filler; include video, preview link, or measured benchmark only when one exists.
- Keep Mermaid readable on a phone (12 nodes max, short labels). Cut anything that does not help the reviewer decide.
