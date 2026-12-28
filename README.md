# Overrun

An original tower defense game, inspired by the mobile tower defense games I used to play on iPhone. Aliens march down a fixed road on a rust-red moon, and you build defenses beside it to keep them from reaching the colony.

## Play

[Play Overrun](https://nunov00.github.io/overrun/) or open `index.html` in any browser. It is one self-contained file, built for an iPhone held upright and also playable with a mouse on desktop.

All 15 maps have **Nightmare**. Beat a map on Hard in Campaign to unlock both Nightmare modes for that map. Previous Hard wins count. Survive the campaign with one life to earn its purple shield, or chase a separate Endless record.

## Status

See the [backlog](BACKLOG.md) for priorities, playtests and results, and [AGENTS.md](AGENTS.md) for development and release rules.

Pick a defense and tap to build, or hold and slide to compare coverage. Lift on the road to cancel.

See [DESIGN.md](DESIGN.md) for the full game design.

## Balance tests

Use Node.js 20+ from the repository root. No package install is needed. The simulator runs the game's own combat code at 20 ms per step, with rendering disabled and isolated saves. Only run trusted local game files.

For each gameplay PR, compare with the current base. The pull request check does this automatically for edits to `index.html`. Run the same check locally with an up-to-date base.

```sh
git show origin/main:index.html > /tmp/overrun-base.html
node tools/compare.js /tmp/overrun-base.html
```

The comparison selects edited levels by ID. Changes to shared game code trigger all maps. It runs both versions with the same [players](DESIGN.md#balance-testing) on each available difficulty, using campaign seeds 1–10 and one Endless run per player to wave 36. New difficulties run on the candidate alone until a baseline exists. A changed save ID, removed difficulty, invalid fixed build, timeout or absence of any winning build requires investigation. Read the results before merging.

For focused checks, use `node tools/sim.js [level|all] [runs] [difficulty|all] [endlessWaveLimit]`. Defaults are all maps, three seeds, Normal and Campaign. Map indices start at zero.

- `node tools/sim.js 2 10 hard` includes the Twin Canyons build.
- `node tools/sim.js all 50 nightmare` tests all 15 maps regardless of local progress.
- `node tools/sim.js 13 10 all` checks Hourglass Rift across all four difficulties. Add `36` at the end for Endless.
- `node tools/sim.js 14 10 all` does the same for Blackout Gulch.
- `node tools/sim.js 10 3 hard 50` tests Endless on Ashen Pass. A result of `50+` means the player survived the test limit.
- `JSON=1 node tools/sim.js all 10 all` appends the individual campaign runs as JSON.
- `node tools/value.js 5` measures [tower value](DESIGN.md#tower-value) and proposes prices for testing. Set `GAME=/tmp/overrun-base.html` before this command to measure the base.

### Expert challenge

Both designers run the comparison above and include the per-build results in the PR. It automatically tests Hard and Nightmare for each affected map, including a new map. Comparisons use up to four CPU cores on the same runner. The five original players and fixed Twin Canyons build keep their original scores and seeds.

For tuning and confirming outliers, use the same challenge directly. Level indices start at zero.

```sh
node tools/expert.js 14 40             # Blackout Gulch, Hard and Nightmare
node tools/expert.js all 10 nightmare  # campaign screening
```

The expert tries nine plans on seeds 301–303. Beacon maps also test buying the first Beacon seventh, with and without reserving the tile it would have occupied as the fourth tower. The three Support variants count as a single winning strategy for diversity. If no plan wins, the expert gives each one a second practice round on 304–323. A second blank round is reported as inconclusive. It picks one for each map and difficulty by wins, then flawless wins, waves reached and least enemy progress on wins. The choice is fixed before scoring starts at seed 401. Every plan plays those same fresh seeds. Compare individual outcomes, including the chosen strategy, with Control and Assault. Names describe intended openings. The simulator substitutes unavailable towers from the current shop.

The challenge flags an 80% win rate or higher and fewer than two winning plans for review. Confirm short samples over at least 40 matched seeds and investigate the waves where builds diverge. For a new or edited Nightmare lineup the comparison runs at least 40 scored games per plan and fails on either finding in the candidate. Track inherited findings on unchanged lineups separately. The [design guide](DESIGN.md#balance-testing) defines the targets and release checks.

### Tower review

Codex and Claude use the existing comparison locally and on the pull request. Run it at levels 5, 10, 15, 20 and every five thereafter, and whenever a tower or upgrade is added or changed. The comparison detects a new milestone or any shared game code change, covering behaviour outside the tower tables. For a manual repeat, use `TOWER_REVIEW=1 node tools/compare.js /tmp/overrun-base.html`. Use the current base and rerun after edits.

1. Inspect the [tower value results](DESIGN.md#tower-value) for every purchase, upgrade and both final choices. Shared changes measure both versions. Check prices, damage, firing rate, range, targeting, slow, reveal and other support effects. Check the actual role and counters of outliers.
2. Review full games on affected maps and the five-seed Nightmare screen on unchanged maps. For a new tower, show it in a legal build in the game and test both branches. Investigate dominant combinations, weak upgrades and alternatives including different placements. Confirm new concerns on at least 40 matched seeds before acting.
3. Include the trigger, results, material findings and decision in the PR. Record existing exceptions separately. Hold missing checks or new regressions. Use one targeted trial at a time and repeat the comparison before release. Codex independently verifies Claude’s results. The review never changes the shop automatically.

## Map handoff

- Codex selects the next map from current main and the agreed backlog. For an odd-numbered map, first check open branches, PRs and the one GitHub issue for that level. Record the assigned level, full main revision, author and dedicated `claude/` branch in that issue. Dispatch the assignment once through the approved, verified GitHub issue-label event route to Claude, never through a browser or recurring task. Until the Claude-side listener has passed a delivery test, hold the odd map and do not send a real assignment. Send only public repository context relevant to the map. Do not duplicate an existing or uncertain dispatch. Claude may develop the assigned map on its own branch and open one draft PR linked to the issue. No changes to main, publishing, permissions, schedules, feedback, or unrelated work. Claude should document its tactical idea and run the local balance and portrait checks. If handoff fails, hold the odd map and continue independent approved work. Do not substitute Codex.
- After testing, Claude adds `overrun-claude` to the linked draft once per new signed head and sends one completion notice for that revision. Keep the PR in draft. Codex begins independent review on verified notification. The regular development run checks for missed or interrupted work first. Both paths use the same release checks. Skip concurrent work and completed reviews of the same revision. A receipt alone does not finish a review.
- Codex verifies the open assignment, previous release, unique linked draft, authorship of the request, acknowledgement and readiness label, signed Claude head, unchanged base and full diff. Repeat the balance and regression checks below on the exact candidate. Record the revisions and evidence in the PR. Hold stale, failed, uncertain or incomplete work for correction on the same PR. Do not waive a hold on fallback.
- Only Codex may mark the tested PR ready and merge after all checks pass. Recheck both revisions and competing work immediately before merging with the expected head. Verify Pages for that merge before recording the map and designer in the backlog or starting the next map. If already merged, verify deployment without another merge. After verified release, queue or unblock the next campaign map in the regular run. Keep other approved work in the backlog.

### Corrections on the same draft

The assignment and first draft count as pair 1. Keep one history for the same map across runs, revisions and recovery. Count substantive requests and replies, excluding receipts. Apply the verified, owner-approved shared collaboration rules for this topic. For each pair requiring justification, only Codex as initiating lead may authorise it by naming the unresolved issue and test in that request. Stop when settled or when another correction would not help. At the limit decide or escalate once. If the rules or count are uncertain, hold the exchange. Never reset the count or release with an unresolved concern.

For a useful, in-scope correction, Codex checks the complete issue and PR histories, current base, reviewed head and absence of concurrent or pending work. Post one numbered request on the original issue with the next round, draft number, full assigned base and reviewed head SHAs, specific problem and reproducible test. Verify the saved request and unchanged revisions. Only then remove and re-add the existing `overrun-claude` issue label once for that request, verifying both events. Never repeat a dispatch, use a receipt to start a round or retry an uncertain write. Claude updates the same draft. Review and test its new revision in full.

## Balance changes

For game changes, play or inspect the affected behaviour in a portrait phone viewport and check regressions, saved progress, offline play and performance.

- Before merging any change to a map, wave, path, roster, economy, tower, alien or shared rule, rerun the [matched tests](README.md#balance-tests) against the current base and final proposal. Repeat after further gameplay edits. Use the same players and seeds on both versions. Include all difficulties and Endless. For a new map, test the candidate alone with the same suite, judge it against the design targets and check unlocking, replay, Nightmare, saved progress and Endless records in portrait. Compare any affected existing maps with the base. Pure artwork or text may skip simulation.
- Both designers must run the [expert challenge](README.md#expert-challenge) before submitting gameplay changes and after retuning. Include the per-build results on matched seeds and the strategy chosen in practice. Codex repeats the checks and owns final balance on the same PR, preserving the designer and tactical idea. Keep the standard players for historical comparisons. Investigate dominant openings and confirm multiple viable Nightmare strategies before release. Never average new builds into the experienced target.
- Report per-map results in the PR. Separate casual, experienced and fixed builds. Include wins, flawless clears, remaining credits, deepest enemy progress and Endless waves. Investigate outliers and keep at least one demonstrated winning strategy on every affected map and difficulty. Hold changes with missing or inconclusive evidence.
- Both Codex and Claude must run and report the [tower review](README.md#tower-review) at every fifth campaign level and on any tower addition or change, including upgrades, costs, stats and behaviour. Repeat on the final revision. Codex verifies it again before release on either review path. Hold incomplete evidence. Test one adjustment at a time in matched games and preserve valid saves. Only change prices or stats when authorised and supported by full games.
- Keep existing saves playable when changing rosters. Check shop cards, map previews and at least one resume in portrait.
