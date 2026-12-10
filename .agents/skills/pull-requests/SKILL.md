---
name: pull-requests
description: Prepare, open, brief, review, update, or land pull requests in any repository, including terse descriptions with visuals, one-screen chat PR briefs, final diff review, and addressing review feedback.
metadata:
  source: "https://github.com/danieljvdm/dev-kit/tree/2bda762e1573fbfdaf5c5aa6c06abe952d812a0b/skills/pull-requests"
  source_commit: "2bda762e1573fbfdaf5c5aa6c06abe952d812a0b"
  source_skill: "pull-requests"
---

# Pull requests

Make the change and its explanation useful to a reviewer who has not seen the conversation. Follow the repository's contributor guide, `AGENTS.md`, PR template, and current maintainer feedback. Scale the explanation to the change.

## Review before opening or updating

- Reread the aggregate diff for observable behavior, contract changes, stray commits, and regression coverage.
- Run required checks and report material failures or gaps accurately; never imply checks passed when they did not.
- Rewrite the title and body when scope changes.

## Write for the reviewer

- **Lead with the concrete problem and resulting behavior.** Describe the final aggregate diff; drop conversation history, intermediate commits, and abandoned paths unless they explain a key tradeoff. Simple changes take 1 to 2 sentences.
- **Show rather than narrate.** Use [show-me](../show-me/SKILL.md) for the smallest diagram or diff that makes the change clear, placed beside the sentence it supports.
- **No validation laundry list.** Keep test checklists, testing sections, and command logs out of the PR body. Still run the checks, and state any material failure, risk, limit, or manual step in one sentence. Visual and performance evidence (screenshots, video, benchmark tables) belong when they show behavior.
- **Keep comments enduring.** Put lasting contracts in API comments and drop implementation narration. Write changesets as 1 to 2 short, consumer-facing imperative sentences.

## Load what applies

- Walking the user through a PR or branch on one screen in chat: [PR brief](references/brief.md).
- Ownership, data flow, API examples, or performance claims: [explanation](references/explanation.md).
- UI or visible behavior captures: [evidence](references/evidence.md).
- Public packages or upstream contributions: [public packages](references/public-packages.md).
- Opening, updating, readying, or landing a PR: [publication](references/publication.md).
- Library code and test polish: [code and tests](references/code-and-tests.md).
- Substantial takeover, lifecycle change, or new public API: [review pass](references/review.md).
- Assessing human, model, or automated review comments: [review feedback](references/review-feedback.md).

Reuse verification for unchanged inputs. Follow repository merge policy; opening a PR does not authorize merging it. Attribution is in [NOTICE](NOTICE); terms are in [LICENSE](LICENSE).
