# Overrun

An original tower defense game, inspired by the mobile tower defense games I used to play on iPhone. Aliens march down a fixed road on a rust-red moon, and you build defenses beside it to keep them from reaching the colony.

## Play

[Play Overrun](https://nunov00.github.io/overrun/) or open `index.html` in any browser. It is one self-contained file, built for an iPhone held upright and also playable with a mouse on desktop.

## Status

Development is focused on the existing maps. New levels, including daily maps, are on hold. Codex leads development.

1. Make the opening minute feel effortless on a phone. Players should see where a defense can fire before spending credits.
2. Make combat easy to read at speed. Give each weapon a distinct impact and make shields, healing and leaks clear even with sound off.
3. Tune the existing waves so a loss suggests a different strategy on the next attempt. Check changes against the scripted players and preserve saved games.

Pick a defense and tap to build, or hold and slide to compare coverage. Lift on the road to cancel.

See [DESIGN.md](DESIGN.md) for the full game design.

## Balance tests

`node tools/sim.js [level] [runs]` plays the levels with scripted test players (needs Playwright with Chromium).
