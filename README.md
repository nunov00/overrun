# Overrun

An original tower defense game, inspired by the mobile tower defense games I used to play on iPhone. Aliens march down a fixed road on a rust-red moon, and you build defenses beside it to keep them from reaching the colony.

## Play

[Play Overrun](https://nunov00.github.io/overrun/) or open `index.html` in any browser. It is one self-contained file, built for an iPhone held upright and also playable with a mouse on desktop.

## Status

See the [backlog](BACKLOG.md) for priorities, playtests and results, and [AGENTS.md](AGENTS.md) for development and release rules.

Pick a defense and tap to build, or hold and slide to compare coverage. Lift on the road to cancel.

See [DESIGN.md](DESIGN.md) for the full game design.

## Balance tests

`node tools/sim.js [level] [runs] [difficulty] [endlessWaveLimit]` runs the [scripted players](DESIGN.md#balance-testing) with Playwright and Chromium. Defaults are all maps, three runs per player, Normal and Campaign. Map indices start at zero.

- `node tools/sim.js 10 3 hard` tests Ashen Pass on Hard.
- `node tools/sim.js 10 3 hard 50` tests Endless on the same map. A result of `50+` means the player survived the test limit. The game has no wave limit.
- `node tools/sim.js all 3 normal` checks the whole Normal campaign.

Compare matching seeds before and after gameplay changes. Recheck the edited map for wave or path changes, every map using a changed tower or alien, and all maps for shared rule changes. Include Endless when the change affects repeated waves. Review unexpected results before tuning. Cosmetic changes can skip these checks.
