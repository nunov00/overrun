# Overrun

An original tower defense game, inspired by the mobile tower defense games I used to play on iPhone. Aliens march down a fixed road on a rust-red moon, and you build defenses beside it to keep them from reaching the colony.

## Play

[Play Overrun](https://nunov00.github.io/overrun/) or open `index.html` in any browser. It is one self-contained file, built for an iPhone held upright and also playable with a mouse on desktop.

## Status

Development focuses on the existing maps. See [AGENTS.md](AGENTS.md) for development and release rules.

1. Make the opening minute feel effortless on a phone. Players should see where a defense can fire before spending credits.
2. Make combat easy to read at speed. Give each weapon a distinct impact and make shields, healing and leaks clear even with sound off.
3. Tune the existing waves so a loss suggests a different strategy on the next attempt. Check changes against the scripted players and preserve saved games.

Pick a defense and tap to build, or hold and slide to compare coverage. Lift on the road to cancel.

See [DESIGN.md](DESIGN.md) for the full game design.

## What to playtest next

Use Rust Flats as the test map. Try one change at a time. On Hard, check whether a different placement or upgrade strategy can turn a loss into a win.

1. **Read the fight at 2× with sound off.** Watch waves 8 and 9. Check the sparks from Rail hits on armour and the dust rings from Mortar blasts. Can a player follow a flying enemy through both effects? Drop effects that hide an enemy or its health bar.
2. **Give a reason to retry.** [Defense Grid 2](https://steamcommunity.com/app/221540/discussions/0/613937942968926146/) lets players study damage coverage. On the defeat screen, check that the advice matches the enemy that cost the most lives. For example, “Skyrays cost you 5 lives. Put a Pulse turret under their flight path.” Check that the suggested tower is available. Avoid extra panels.
3. **Make the early-wave decision clearer.** [Kingdom Rush](https://wikily.gg/kingdom-rush/game-modes/) rewards early calls. Overrun already pays up to 15 credits. Test showing the next threat on the existing button while enemies are still on the road. Can players tell what they risk before they tap? Keep the reward unchanged.
4. **Later, try a rematch with a constraint.** Inspired by [Bloons TD 6 Primary Only](https://bloons.fandom.com/wiki/Primary_Only), first play Rust Flats with only Pulse, Frost and Rail using the existing roster setting in a test build. Keep it only if it encourages different placements and remains winnable. No new maps, currency or reward system.

## Balance tests

`node tools/sim.js [level] [runs]` runs the [scripted players](DESIGN.md#balance-testing) on Normal by default. It requires Playwright and Chromium. Rust Flats is level index `0`.

For Hard, load `tools/bots.js` in the test page and call `window.overrun.setDifficulty('hard')` before `window.playLevel(level, botName, seed)`. Verify that `window.overrun.S.diff` is `'hard'` for each run.
