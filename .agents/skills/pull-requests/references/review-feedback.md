# Assess review feedback

Use this for human, model, and automated review comments. Identify the claimed failure, unmet requirement, or maintenance cost before changing code; a reviewer's confidence or severity tag is not proof.

- **Verify against current code:** check the diff, callers, invariants, and existing evidence. A comment may target an older revision, miss an existing guard, or contradict an intentional contract.
- **Fix real issues minimally:** a reviewer can spot a real bug while suggesting unnecessary machinery. Preserve error distinctions, resource ownership, and critical-path performance.
- **Push back with evidence:** explain unsupported or superseded findings briefly with code or check pointers. Ask when uncertainty hinges on user intent or a real tradeoff.
- **Verify proportionally:** rerun only checks affected by actual edits, and follow task authorization before posting replies or resolving threads.
