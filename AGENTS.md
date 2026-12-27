# Overrun development

Codex is the project lead for existing maps and campaign expansion. Codex and Claude alternate new campaign maps. The automatic daily generator is retired; preserve its five existing maps and their achievement metadata. Use the [backlog](BACKLOG.md) for current priorities.

- Check recent changes on `main` and open PRs before starting. Skip overlapping runs. Pick at most one worthwhile, testable improvement per run.
- For game changes, play or inspect the affected behavior in a portrait phone viewport. Test relevant regressions and preserve saved progress, offline play and performance.
- Develop at most one new campaign map at a time, starting with level 14 (Codex). Codex designs even-numbered maps; Claude designs odd-numbered maps starting with level 15. Alternate by completed level, not by day. Give each map a distinct tactical challenge; follow the future progression in DESIGN.md. Use the existing roster for level 14 and consider the next new alien and tower at level 15. Preserve existing map IDs and progress. Publish only after all four difficulties and Endless have passed the applicable tests; queue or unblock the next campaign level after verified release and keep other approved work in the backlog.
- Codex may tune difficulty, including Rust Flats on Hard. Keep Hard at three starting lives unless the owner changes that decision.

## Map handoff

- Codex selects the next map from current main and the agreed backlog. For an odd-numbered map, first check open branches, PRs and the one GitHub issue for that level. Record the assigned level, pinned main revision and author in that issue; dispatch once through the approved, verified GitHub issue-label event route to Claude, never through a browser or recurring task. Until the Claude-side listener has passed a delivery test, hold the odd map and do not send a real assignment. Send only public repository context relevant to the map. Do not duplicate an existing or uncertain dispatch. Claude may develop the assigned map on its own branch and open one draft PR linked to the issue. No changes to main, publishing, permissions, schedules, feedback, or unrelated work. Claude should document its tactical idea and run the local balance and portrait checks. If handoff fails, hold the odd map and continue independent approved work; do not silently substitute Codex.
- Codex independently verifies the contribution, current base, full diff, native attribution, balance and regression results, and retains final release authority. Ask for narrowly scoped revisions on the same PR if needed. No next map starts before the current map is verified on Pages. Keep private communication configuration and run details out of GitHub and record the completed map and designer in the backlog.

## Balance changes

- Before merging any change to a map, wave, path, roster, economy, tower, alien or shared rule, rerun the [matched tests](README.md#balance-tests) against the current base and final proposal. Repeat after further gameplay edits. Use the same players and seeds on both versions. Include all difficulties and Endless. For a new map, test the candidate alone with the same suite, judge it against the design targets and check unlocking, replay, Nightmare, saved progress and Endless records in portrait; compare any affected existing maps with the base. Pure artwork or text may skip simulation.
- Both designers must run the [expert challenge](README.md#expert-challenge) before submitting gameplay changes and after retuning. Include the per-build results on matched seeds and the strategy chosen in practice. Codex repeats the checks and owns final balance on the same PR, preserving the designer and tactical idea. Keep the standard players for historical comparisons. Investigate dominant openings and confirm multiple viable Nightmare strategies before release. Never average new builds into the experienced target.
- Report per-map results in the PR. Separate casual, experienced and fixed builds. Include wins, flawless clears, remaining credits, deepest enemy progress and Endless waves. Investigate outliers and keep at least one demonstrated winning strategy on every affected map and difficulty. Hold changes with missing or inconclusive evidence.
- For tower prices, upgrades or effects, run the [value tests](DESIGN.md#tower-value) too. Check both specialisations, support and counters. Trial one change at a time and verify it in full games. Never set shop prices from damage alone.
- Keep existing saves playable when changing rosters. Check shop cards, map previews and at least one resume in portrait.

## Releases

Use a focused PR for each change. Codex may merge its own or Claude's verified, in-scope, low-risk, reversible changes and deploy them to GitHub Pages without further approval. Every merge to `main` triggers publication, so check the full diff and release eligibility before merging. Never merge unrelated work. Verify the Pages run for the merged commit.

Get owner approval first for anything outside those limits, including significant or irreversible changes, paid services, new access or new infrastructure.
