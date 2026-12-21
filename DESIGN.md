# Overrun: game design

An original tower defense game. Aliens pour out of a rift and march down a dusty road toward the last human colony on a rust-red moon. You build defenses beside the road. Each defense has its own range, power and special trick. Survive every wave and the colony lives.

Plays in the browser, built first for an iPhone held upright, and works just as well with a mouse on desktop.

## Core loop

1. Credits in hand, tap a defense in the dock, then tap an empty tile beside the road to build it.
2. Launch a wave. Aliens spawn at the rift and follow the fixed road to the colony dome.
3. Defenses fire automatically. Every alien destroyed pays a bounty.
4. Any alien that reaches the dome costs lives. Hit zero and the colony falls.
5. Spend bounties on more defenses or upgrades. Call the next wave early for bonus credits.
6. Clear all 12 waves to win.

## Levels

The 13 maps unlock in order. Each starts with the life allowance for the selected difficulty. A campaign win earns three stars for keeping at least 90% of the starting lives, two for at least half and one otherwise. On Hard, each remaining life earns one star. Existing saves and run records keep their original life maximum.

| Difficulty | Lives | Three stars | Alien health | Starting credits |
|---|---:|---:|---:|---:|
| Easy | 20 | 18+ | 70% | 125% |
| Normal | 10 | 9+ | 100% | 100% |
| Hard | 3 | 3 | 106% plus a map adjustment | 100% |

The main menu remembers Campaign or Endless independently of difficulty. Campaign awards stars and opens the next map. Endless starts any unlocked map at wave 1 with a fresh board, then repeats the final four waves with increasing pressure. Choosing **Keep going** after a campaign victory continues the same board with all defenses, credits and remaining lives.

After the last campaign wave, each extra wave adds a compounding 9% health increase on top of normal wave growth. Ordinary groups grow to at most twice their original size, and supply drops stay at the campaign finale amount. This limits extra income and long spawn queues. Boss numbers continue to rise. There is no final wave or forced defeat.

Each map keeps separate Endless records for Easy, Normal and Hard. Selecting a difficulty shows its records on the map cards. Both starting options count toward the same best for that map and difficulty. The score counts consecutive waves cleared from wave 1, including campaign waves when continuing. An early call only counts after all aliens from the earlier wave are gone. A dash means no wave has been cleared yet. Restarting an Endless run resets the board and keeps the record.

Older scores have no difficulty attached. They stay under **Legacy scores** in the Endless menu and still count toward Marathon. Resuming an older checkpoint only updates the record for its difficulty after another wave is cleared.

Map health scales from 1× on wave 1 to the listed factor on wave 7, on top of wave growth and difficulty. Tight turns give towers more chances to fire, so a higher multiplier can still be manageable. Base credits are shown before the Easy bonus.

On Hard, each map also has its own `hardHp` multiplier. It starts at 1× for the first three waves, rises linearly to the map’s setting by the final campaign wave and stays there in Endless. For example, Ashen Pass reaches 1.20× and Shale Crossing reaches 1.02×. This adjustment leaves Easy and Normal campaign waves unchanged.

| # | Level | What to watch for | Waves | Credits | Map health |
|---|---|---|---:|---:|---:|
| 1 | Rust Flats | Winding road and two queens in the finale | 12 | 300 | 1.25× |
| 2 | Crater Spiral | Towers in the centre can reach several rings | 12 | 320 | 1.90× |
| 3 | Twin Canyons | Two roads meet halfway | 13 | 380 | 1.38× |
| 4 | Ember Narrows | Short approach and shielded groups | 14 | 420 | 1.52× |
| 5 | Hive Gate | Two entrances and a three-queen finale | 15 | 480 | 1.24× |
| 6 | Dust Sea | Long road and the first cloaked shades | 14 | 380 | 1.48× |
| 7 | Shattered Basin | Two long roads converge near the dome | 15 | 440 | 1.40× |
| 8 | Glass Run | Ground swarms escort two queens | 12 | 340 | 1.94× |
| 9 | Tidal Lock | Cover both bends before flyers follow the rush | 14 | 570 | 1.34× |
| 10 | Ochre Drift | Repeated air attacks and nearly simultaneous queens | 14 | 475 | 1.53× |
| 11 | Ashen Pass | Brutes and shields protect the final queen | 12 | 340 | 1.97× |
| 12 | Rust Terrace | Splitters on both roads and a one-sided rush | 14 | 495 | 1.54× |
| 13 | Shale Crossing | Menders support a queen and a Sky Leviathan | 12 | 360 | 1.60× |

Level data lives in one `LEVELS` list in `index.html`, between `/* LEVELS:BEGIN */` and `/* LEVELS:END */`, so new levels can be appended without touching other code.

## The first map: Rust Flats

A 9 by 14 tile board in portrait. The road enters at the top left, zig-zags across the board four times, and ends at the dome at the bottom. The long switchbacks leave two-tile strips between lanes, so a well placed defense can cover two lanes at once. Every tile that is not road can hold one defense.

## Defenses

Each defense has three levels. Upgrades raise damage and range. Selling refunds 70% of everything spent on it.

| Defense | Cost (L1 / up to L2 / up to L3) | Role | Special |
|---|---|---|---|
| Pulse turret | 50 / 45 / 85 | Cheap all-rounder | Fast single shots |
| Frost spire | 70 / 60 / 100 | Support | Pulses a chill that hits and slows everything around it (35% / 45% / 55%) |
| Arc coil | 120 / 100 / 150 | Crowd control | Lightning that jumps between 3 / 4 / 6 aliens, weaker on each hop |
| Nova mortar | 130 / 110 / 170 | Area damage | Slow arcing shells that blast groups; fast aliens can dodge them |
| Rail lance | 150 / 120 / 190 | Heavy hitter | Very long range, huge hits that ignore armor |
| Laser prism | 140 / 110 / 170 | Tank melter | A steady beam that locks on to one alien. Its damage climbs from 1x to 3x / 3.5x / 4x over 2.5 seconds while it holds the same target, then resets when it switches. Ignores armor, hits flyers |
| Eclipse | 105 / 90 / 150 | Ground and air | Two blue crescents rotate around the loaded weapon. Throws homing shuriken. At level 3, Ninja Stars focuses rapid fire on one enemy. Moon Blades launches a slower crescent through groups, hitting each enemy up to once on each pass. |
| Star Spinner | 110 / 95 / 160 | Ground and air | Homing stars with rainbow trails. Five pink blades spin over a rainbow track that brightens at level 2. At level 3, Double Rainbow fires at up to two distinct enemies. Supernova adds a burst every fourth shot that deals half a shot of damage to each visible enemy in range, including the primary target. |
| Beacon | 100 / 90 / 140 | Support | No attack. Defenses in its range deal +25% / +35% / +50% damage (boosts don't stack: a defense takes the strongest beacon near it) and cloaked Shades in its range become visible |

The default roster for Rust Flats and Crater Spiral includes Pulse, Frost, Arc, Mortar, Rail, Star Spinner and Eclipse. Each other map lists its available defenses in `towers`. Star Spinner and Eclipse are always available. Laser arrives in Twin Canyons and Beacon in Dust Sea. The level list shows which defenses a map adds or leaves out.

Pulse, Arc, Rail, Laser, Star Spinner and Eclipse can hit flyers. Look for ✈ on the dock card or “Flyers: Yes” in the stats. Frost and Mortar only hit ground targets.

Each attacking defense can be set to aim at the **first** alien on the road, the **strongest**, or the **last**.

## Aliens

| Alien | Health | Speed | Trait | Bounty | Lives lost |
|---|---|---|---|---|---|
| Skitter | very low | very fast | Comes in swarms | 3 | 1 |
| Drone | low | medium | The basic walker | 5 | 1 |
| Brute | high | slow | Armor: every hit loses 6 damage (never less than a quarter of the hit) | 14 | 2 |
| Frostfang | 660 base | 0.55 → 1.65 tiles/s | Ice absorbs 8 damage per hit like Brute armor. Below half health it shatters and he sprints. | 42 | 4 |
| Splitter | medium | medium-slow | Bursts into 3 skitters when it dies | 8 | 2 |
| Wraith | low-medium | fast | Phases out for a moment every few seconds and cannot be targeted, though splash and frost still touch it | 9 | 1 |
| Skyray | low (40 base) | slow | Flies: skips the road and glides along its own dotted sky route from the rift straight to the dome. Only towers marked ✈ can hit it | 6 | 1 |
| Sky Leviathan | high (380 base) | very slow | Flying boss that releases a Skyray every 5 seconds along its own flight path | 150 | 8 |
| Hive queen | huge (1500 base) | very slow | Armored boss that keeps birthing skitters as she walks | 150 | 10 |
| Mender | medium (110) | medium-slow | Every 2.5 s heals the aliens around it (and itself) by 5% of their health; one alien takes at most one heal every 2 s, so menders don't stack | 9 | 1 |
| Aegis | medium (100) plus a 120 shield | slow | The blue shield bubble soaks up every hit before health. One arc coil zap pops the whole shield | 12 | 2 |
| Shade | low (75) | fast | Cloaked: defenses can't aim at it unless a beacon is in range. Frost auras and mortar blasts still hit it, like a phased wraith | 8 | 1 |

New aliens come in gradually: menders from Twin Canyons, aegis from Ember Narrows, shades from Dust Sea (where the beacon arrives). Rust Flats and Crater Spiral have none of them.

Frostfang is a ground mini-boss with swept-back ice crystals and oversized claws. He appears once on Hive Gate (wave 7), Shattered Basin (10), Tidal Lock (7), Ashen Pass (8) and Shale Crossing (11). The wave button warns players even with tips off. Laser and Rail bypass his ice. After the crystals shatter, even a Mender cannot restore the armor. Frost can still slow his sprint. Cover the last bend with fast towers. In Endless, the repeated Shale Crossing wave keeps a single Frostfang.

Health grows slowly in the first waves and faster later on: a wave 4 alien has about 1.3x its base health, wave 8 about 1.8x and wave 12 about 2.5x. The opening is meant to be forgiving and the finale tough.

Skyrays first show up in the late waves of Rust Flats (a small group in wave 8 and wave 11) and from mid waves on in the other maps. The sky route is a gentle curve from each rift to the dome, drawn as a faint dotted line with drifting chevrons on maps that have flyers, so players can plan air cover along it. The Sky Leviathan gets a banner one wave ahead and a reminder on the wave button even with tips off.

The Leviathan replaces one Hive Queen in Ember Narrows (wave 9), Dust Sea (9), Tidal Lock (14), Ashen Pass (10) and Shale Crossing (12). In Tidal Lock and Shale Crossing it arrives alongside a queen. In Endless on maps with flyers, one Leviathan replaces a queen on the fourth extra wave and every eight waves after that.

## Rust Flats waves

| Wave | What comes |
|---|---|
| 1 | A few slow drones |
| 2 | Skitter swarm, then drones |
| 3 | Drones with the first brutes |
| 4 | A skitter rush |
| 5 | Splitters |
| 6 | Wraiths and brutes |
| 7 | Huge skitter rush with splitters |
| 8 | Brutes, wraiths and the first skyrays |
| 9 | Everything at once |
| 10 | The first hive queen |
| 11 | Brutes, wraiths, skitters and skyrays |
| 12 | A hive queen with escorts, then another queen after 24 seconds |

## Economy

- Rust Flats starts with 300 credits on Normal and Hard, or 375 on Easy. Other maps use the table above.
- A supply drop arrives with every wave after the first: 15 credits plus 3 per preceding wave, capped at the campaign finale amount.
- Bounties for every kill.
- Waves never pile up: the next wave only starts counting down (15 seconds) once every alien from the last one is gone. Starting it early pays a bonus of up to 15 credits, and confident players can send the next wave while aliens are still on the road for the full 15.
- The map ends after wave 12 with a victory screen. A banner announces each wave ("Wave 3 of 12") and each clear, and the header shows wave progress.
- Selling refunds 70%.

## Controls

- Tap a defense in the dock, then tap a tile to build. Tap the same defense again to cancel.
- Defenses you can afford light up green in the dock. The ones you cannot are greyed out, with a gold bar showing how close you are. A green arrow over a built defense means you can afford its next upgrade.
- Tap a built defense to see its range, upgrade it, sell it, or change its aim.
- Upgrading is easy to spot: every defense wears a level badge (1, 2 or 3), level 2 gets a coloured trim and level 3 a gold ring. A pulsing green ring and arrow mark any defense whose next upgrade you can afford. Until a player has upgraded once, a "Tap to upgrade" bubble points at an upgradable defense and the Upgrade button glows; the start screen also says it plainly.
- Zoom and move: pinch with two fingers to zoom in (up to about 64 px per tile) and drag with one or two fingers to move the map. A drag only starts after the finger moves 10 px, so taps still build and upgrade (taps act when the finger lifts). Double-tap empty ground or press "Zoom out" to go back to the whole board. A mouse wheel zooms on desktop. While zoomed in, glowing arrows on the edge of the view point at aliens that are off screen. Each new map starts zoomed out.
- The speed button (fast-forward icon plus 1x, 2x or 3x) cycles between normal, double and triple speed and glows when the game is sped up. Until a player has used it once, it pulses during a wave with a "Tap to speed up" bubble. Pause anytime.
- Hints and tips sit at the bottom of the board, close with a tap (or their ✕), and hide on their own after 6 seconds. A tip that has been seen once is not shown again. The pause menu has a "Show tips" switch; turning it back on brings the tips back. Build-mode hints (cost, "Need N more credits") still show with tips off.
- Progress (stars) is kept per browser: Safari, the home-screen app and each device have their own copy, and deleting the home-screen app deletes its copy. "Transfer progress" (in Settings, the gear at the top of the level screen) shows an OVERRUN- code that carries stars, Endless records, skipped levels and learned flags. Loading a code keeps the higher star count for each map, the higher Endless record for each map and difficulty, and the higher legacy score for each map. Locked levels can be tapped to skip ahead.
- Desktop shortcuts: keys 1 to 9 pick a defense (in dock order), Space launches the next wave, U upgrades, Esc cancels, P pauses.

## Sound and music

All audio is synthesised in the browser, with no sound files. There are original effects for every defense's shot, hits, alien deaths (a bigger splat for big aliens), building, upgrading, aliens reaching the dome, wave start, the hive queen's arrival, and winning or losing. A looping soundtrack in A minor adds drums while aliens are on the road and gets quieter when the game is paused. Sound effects and music have separate on/off switches on the start screen and in the pause menu, remembered on the device. On iPhone the game uses the ambient audio session, so the silent switch mutes it. Every sound also has a visual cue (banners, flashes, rings, splats), so the game plays fully with sound off.

## Layout on phones

The board takes the full width of the phone. The defense info panel and the hint line float over the board instead of pushing it smaller, and the dock is just the wave button and the seven to nine available defenses. The pause button opens a menu with resume, restart, all levels and sound.

## Look and feel

Night on a rust moon. Deep maroon ground with dust and craters, a pale dusty road, a swirling green rift at the top and a glowing glass dome at the bottom. Defenses are cool steel with coloured cores (cyan, ice blue, yellow, orange, pink). Aliens are drawn in code in a glossy cartoon style, each with its own silhouette and animation: a scuttling bug with feelers, a one-eyed floating jelly, a horned armored beetle, a translucent egg sac with babies wriggling inside, a hooded ghost that trails wisps, and a crowned, winged hive queen. Everything stays original and the game is one small file. Aliens face their direction of travel and turn down or up on vertical stretches (floating aliens only tilt). The ground has lit crater rims, shaded rocks, glowing crystal clusters in each level's accent colour, wheel ruts along the road, drifting dust and a vignette. Defenses recoil when firing, pulse shots leave trails, rail hits flash, mortar shells trail smoke, and dead aliens leave fading goo splats; the hive queen goes out with shockwaves and a flash. The canvas renders at no more than 2x pixel density to keep phones smooth. The start screen shows the full alien lineup, and between waves the hint line says what the next wave brings.

## Development

See the [backlog](BACKLOG.md) for proposed changes, holds and completed work.

Design references for earlier experiments include [damage coverage in Defense Grid 2](https://steamcommunity.com/app/221540/discussions/0/613937942968926146/), [early calls in Kingdom Rush](https://wikily.gg/kingdom-rush/game-modes/) and [roster constraints in Bloons TD 6](https://bloons.fandom.com/wiki/Primary_Only).

## Run history

Every attempt is saved in the player's browser: when it started, whether it was won, lost or left unfinished, the wave reached, lives left, kills, time played, which defenses were built and upgraded, and how many lives each alien type took. "Your runs" on the start and end screens lists them with a summary, and "Copy all runs" copies the full data as JSON so it can be shared to help tune the balance. Each record carries a balance tag so data from different tunings can be told apart.

## Counter tips

Between waves the hint line names what is coming and gives one tip for the toughest alien in it: rail lances for armored brutes and the queen, frost and mortars for wraiths (they still hit phased wraiths), arc coils and mortars for skitter swarms and splitters, aim: strong for menders, arc coils for aegis shields and beacons for shades. If a player has six or more defenses and has never upgraded, the tip points out that an upgrade roughly doubles a defense's power for less than a new one.

## Balance testing

`tools/sim.js` plays every level with three test players and prints the results (`node tools/sim.js [level] [runs]`, needs Playwright). The players live in `tools/bots.js`: a planner that mixes every defense the level allows and upgrades, a spammer that only builds level 1 pulse turrets and rail lances, and a slow, sloppy casual player. On levels that leave a defense out, the bots swap it for the closest one allowed (rail → laser, mortar → arc and so on). The planner and casual player add lasers after their classic mix, the planner also adds a beacon, and both put up a beacon just before the first wave with shades.

Compare the same builds and seeds on each difficulty using the [difficulty selection instructions](README.md#balance-tests). All three players should be able to clear Rust Flats on Normal. Later maps reward upgrades and covering both routes. If the usual builds all fail on Hard, check alternatives with air coverage and earlier upgrades before changing the waves.
