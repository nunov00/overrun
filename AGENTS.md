# Overrun development

Codex works alone on the existing maps. New levels and daily maps remain on hold. Use the [backlog](BACKLOG.md) for current priorities.

- Check recent changes on `main` and open PRs before starting. Skip overlapping runs. Pick at most one worthwhile, testable improvement per run.
- For game changes, play or inspect the affected behavior in a portrait phone viewport. Test relevant regressions and preserve saved progress, offline play and performance.
- Codex may tune difficulty, including Rust Flats on Hard. Before merging any balance change, compare the current and proposed versions with the [scripted players](README.md#balance-tests) on the affected difficulties using matching seeds. Record the results and rationale in the PR. Hold the change if the evidence is missing or inconclusive.

## Releases

Use a focused PR for each change. Codex may merge its own verified, low-risk, reversible changes and deploy them to GitHub Pages without further approval. Every merge to `main` triggers publication, so check the full diff and release eligibility before merging. Never merge unrelated work. Verify the Pages run for the merged commit.

Get owner approval first for anything outside those limits, including significant or irreversible changes, paid services, new access or new infrastructure.
