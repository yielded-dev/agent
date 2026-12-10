# Capture visible behavior

For UI or visible changes, capture the final running implementation during verification and reuse it for the PR. Screenshot is the default; use a short clip (under 30 seconds, normal product timing) when sequence matters. Nonvisual changes need no captures.

- **Changes to existing UI:** prefer a before/after table with matching viewport, fixture data, and interaction state. New features only need the final state.
- **Review before publishing:** use safe fixture data and inspect the image or clip once for correctness and private content. Treat published assets as public; unreviewed media stays local. Load `playwright-cli` for browser capture. Never build custom viewers or frame galleries.
- **Upload via existing tooling:** use the repo's media publisher if one exists; otherwise check `gh pr create --help` / `gh pr edit --help` for `--attach`.

```sh
gh pr create --title "fix: describe the change" --body-file /tmp/pr-body.md --attach './screenshot.png#What this shows'
gh pr edit <number> --attach ./interaction.mp4
```

Keep originals until upload succeeds. On partial failure, inspect the PR before retrying only missing files and report unpublished local paths. Never extract browser cookies, pass secrets in args, create asset branches, or invent an upload service.
