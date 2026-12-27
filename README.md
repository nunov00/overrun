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
