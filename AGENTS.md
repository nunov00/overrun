# Overrun development

Codex works alone on existing maps and new campaign levels. Daily maps remain on hold until the owner explicitly lifts that restriction. Use the [backlog](BACKLOG.md) for current priorities.

- Check recent changes on `main` and open PRs before starting. Skip overlapping runs. Pick at most one worthwhile, testable improvement per run.
- For game changes, play or inspect the affected behavior in a portrait phone viewport. Test relevant regressions and preserve saved progress, offline play and performance.
- Develop at most one new campaign map at a time, starting with level 14. Give each map a distinct tactical challenge; follow the future progression in DESIGN.md. Use the existing roster for level 14 and consider the next new alien and tower at level 15. Preserve existing map IDs and progress. Publish only after all four difficulties and Endless have passed the applicable tests; queue the next campaign level after release and keep other approved work in the backlog.
- Codex may tune difficulty, including Rust Flats on Hard. Keep Hard at three starting lives unless the owner changes that decision.

## Balance changes

- Before merging any change to a map, wave, path, roster, economy, tower, alien or shared rule, rerun the [matched tests](README.md#balance-tests) against the current base and final proposal. Repeat after further gameplay edits. Use the same players and seeds on both versions. Include all difficulties and Endless. For a new map, test the candidate alone with the same suite, judge it against the design targets and check unlocking, replay, Nightmare, saved progress and Endless records in portrait; compare any affected existing maps with the base. Pure artwork or text may skip simulation.
- Report per-map results in the PR. Separate casual, experienced and fixed builds. Include wins, flawless clears, remaining credits, deepest enemy progress and Endless waves. Investigate outliers and keep at least one demonstrated winning strategy on every affected map and difficulty. Hold changes with missing or inconclusive evidence.
- For tower prices, upgrades or effects, run the [value tests](DESIGN.md#tower-value) too. Check both specialisations, support and counters. Trial one change at a time and verify it in full games. Never set shop prices from damage alone.
- Keep existing saves playable when changing rosters. Check shop cards, map previews and at least one resume in portrait.

## Releases

Use a focused PR for each change. Codex may merge its own verified, low-risk, reversible changes and deploy them to GitHub Pages without further approval. Every merge to `main` triggers publication, so check the full diff and release eligibility before merging. Never merge unrelated work. Verify the Pages run for the merged commit.

Get owner approval first for anything outside those limits, including significant or irreversible changes, paid services, new access or new infrastructure.
