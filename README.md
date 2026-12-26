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
