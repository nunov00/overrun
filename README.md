# Overrun

An original tower defense game, inspired by the mobile tower defense games I used to play on iPhone. Aliens march down a fixed road on a rust-red moon, and you build defenses beside it to keep them from reaching the colony.

## Play

[Play Overrun](https://nunov00.github.io/overrun/) or open `index.html` in any browser. It is one self-contained file, built for an iPhone held upright and also playable with a mouse on desktop.

## Status

See the [backlog](BACKLOG.md) for priorities, playtests and results, and [AGENTS.md](AGENTS.md) for development and release rules.

Pick a defense and tap to build, or hold and slide to compare coverage. Lift on the road to cancel.

See [DESIGN.md](DESIGN.md) for the full game design.

## Balance tests

`node tools/sim.js [level] [runs]` runs the [scripted players](DESIGN.md#balance-testing) on Normal by default. It requires Playwright and Chromium. Rust Flats is level index `0`.

For Hard, load `tools/bots.js` in the test page and call `window.overrun.setDifficulty('hard')` before `window.playLevel(level, botName, seed)`. Verify that `window.overrun.S.diff` is `'hard'` for each run.
