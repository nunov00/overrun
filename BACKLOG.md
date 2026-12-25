# Overrun backlog

Resume eligible work first, then take the first suitable Ready item. Move an item between sections as its status changes. Record the reason for a block and evidence for completion. If a check already passes, record the result without rebuilding the feature. Proposed ideas need owner agreement.

Follow the [development and release rules](AGENTS.md). Use Rust Flats as the reference map, test one change at a time and use the [balance tests](README.md#balance-tests) for any tuning.

Keep sections in order and titles unique and stable. Write each entry on one line as `- **Title** — Reason and check or evidence.` Use plain text after the dash, without links or other markup. For an empty section, write `None.` on its own line.

<!-- decisions-through: 10 -->

## In progress

None.

## Ready

- **Campaign level 14** — Codex designs a distinct layout and tactical challenge using the existing units and rotating shop. Append the map without changing existing map IDs or progress. Verify a winning strategy on all four difficulties, Endless pressure, unlocks, saves, portrait play and offline resume. After verified release, unblock Campaign level 15 for Claude.
- **Sort towers by cost** — In every map and mode, show available towers from left to right by increasing purchase price. Use current prices so new towers and price changes sort automatically. Keep the existing order for ties and match number keys to the visible cards. Verify all current shops, including after resuming a game. Keep tower prices and availability unchanged.
- **One-tap tower upgrades** — Show an “Upgrade all” button only when at least one placed tower has an affordable upgrade. One tap buys the cheapest available upgrade, then checks all towers again, including the one just upgraded. Repeat until nothing else fits the current budget. For each level 3 upgrade, randomly choose one of that tower’s available specialisations. Keep manual upgrades unchanged. Verify exact costs, leftover credits and a tower going from level 1 to 3 in one tap.
- **Field Guide for aliens and towers** — Let players look up what they’ve discovered from the main menu or while paused. Use scrollable Aliens and Towers tabs with readable icons and names. Tap an entry for alien health, speed, armour, abilities and counters, or tower cost, range, targets, damage or support effects and upgrades. Show aliens once encountered and towers once offered in the shop. Remember discoveries across levels and reloads, including earlier progress where known. Use the game’s definitions so new units and balance changes appear automatically. Verify offline on a narrow phone with an older save and twice the current roster. Keep the menu compact and the game paused until the player resumes.
- **Best-score board** — First check whether the existing personal bests and saved runs already answer the comparison players want. Keep scores local.

## Blocked

- **Home Screen test on iOS and Android** — Needs physical devices. On each, install from Settings, open the icon online, save a run, close the game, then reopen in airplane mode and resume the run.
- **Campaign level 15** — Claude develops the next distinct map after Codex releases level 14 and the GitHub event handoff is verified. Use the handoff in AGENTS.md; never use a browser to dispatch it and consider a new alien and tower with distinct roles, viable counters and value testing. Codex verifies balance in every difficulty and Endless, mobile play, unlocks and saves before release. If Claude is unavailable, hold this map and continue other approved work.

## Proposed

- **Three-tower rematch** — Try Rust Flats with only Pulse, Frost and Rail in a test build. Keep the idea only if it changes placements and remains winnable without new maps, currency or rewards.
- **Next threat on the wave button** — Test whether naming the next ordinary threat helps players judge an early call while enemies are still on the road. Preserve the flying boss warning and the 15-credit cap.

## Done

- **Daily maps** — Retired the obsolete five-file daily generator by owner decision. No tracked workflows or current balance tools referenced it; the game source, five previously generated maps and existing Daily driver achievement are unchanged. Campaign expansion remains deliberate and alternates designers.
- **New levels and daily maps** — Combined restriction superseded by owner decision on 25 December 2026. Campaign work was allowed and daily maps remained blocked at that point. The later retirement is recorded separately under Daily maps. This records the decision, not a released map.
- **First-minute controls** — Passed offline touch emulation at 320 × 568 and 390 × 844. On Rust Flats, sliding moved Pulse coverage without spending. Lifting on the road cancelled, while lifting on open ground spent 50 once and the tower survived a reload and resume. The 44-pixel button turned green for an early call and awarded 15 extra credits. The Ember Narrows wave 9 flying boss warning fit before and after the button became active. No gameplay change was needed.
- **Install on iOS and Android** — Added Install Overrun to the level picker’s Settings. A tap opens the native prompt when available or shows Safari and Chrome instructions with an offline check. Hidden in installed mode. Checked portrait, landscape, dismissal and uninterrupted play in WebKit, Chromium and Firefox. WebKit and Chromium also resumed a previous build’s saved wave offline. Physical device checks remain listed above.
- **Nightmare on all 13 maps (b17)** — Added 12 map-specific lineups and kept Twin Canyons unchanged. Existing Hard campaign wins unlock each map separately. The Campaign menu counts purple shields, and Endless keeps a separate record per map. Verified unlocks, retries, transfers and the next-map button at 320 and 390 pixels. Checked 160 earlier saves and 641 Nightmare checkpoints. See the release PR for per-map balance results.
- **Nightmare pilot (b16)** — Twin Canyons introduced a one-life challenge after a Hard campaign win. Previous wins count. Tested the purple completion badge, transfer, checkpoints, retries and separate Endless records at 320 and 390 pixels. The two experienced builds won 2/20 on the standard seeds and 45/400 on seeds 401–600, within the 5–15% target. Control won all 45. Assault fell on wave 7. Four alternative purchase orders also won.
- **Late waves on Hard (b15)** — Tuned health and shields over the last five waves on each map. Kept three lives and the earlier waves unchanged. On the same seeds the experienced pair went from 211/260 wins to 107/260. In 2,600 additional games the pair won 42.3%, ranging from 31.5% to 50% by map. Control won 76.9% and assault 7.7%. The separate Twin Canyons defence won 41/100. Casual won 0/130 on the standard Hard seeds. Check the strategy gap before increasing difficulty further.
- **Rotating shops and Frost pricing (b14)** — Star Spinner appears on six maps and Eclipse on five, with both on two. Retain purchased towers in older saves. In 100 matched wave cases per tier, the Frost final upgrade saved over three times the median damage per credit. A trial at 160 credits left neither experienced build winning on Rust Terrace Hard. At 130, they won 11/20 there. Across all maps the experienced players won 218/260 Hard games before rotation, 218/260 after rotation alone and 211/260 after pricing. Every map retained a winning strategy. The separate Twin Canyons defence still won 10/10 flawlessly. Checked the shops and save compatibility in portrait at 320 and 390 pixels.
- **Repeatable balance checks** — Retained the three baseline players and added two experienced strategies and a separate Twin Canyons reconstruction. On b13 the original outcomes matched across 1,170 campaign games. Experienced builds won 218/260 Hard games and 195 were flawless. Added map comparisons and a fixed-board test for the marginal value of every tower and upgrade.
- **Useful advice after a loss** — Current Hard defeats name the enemy that cost the most actual lives and only suggest counters available on that map. Existing checks cover all enemy types and map rosters, a natural Hard defeat and a 390 × 600 portrait result; b13's matched Hard trials confirm that different tower mixes and upgrade strategies change outcomes while every map retains a winning build. No gameplay change was needed.
- **Star Spinner, Eclipse and Frostfang artwork** — Gave the two towers the shared octagonal base and redrew both Frostfang poses. Checked the designs at 320 and 390 pixels wide, both specialisations for each tower and the ice break. All 16 Sky Leviathan frames including hit flashes remained pixel-identical.
- **Hard and Endless balance (b13)** — Hard starts with three lives and ramps up by map after wave 3. In 234 matched Hard trials per version, wins went from 67 to 106 with lives alone and 51 with tuning. Every map had a win. In 39 matched Endless runs, 31 previously cleared wave 36 and one did after tuning. A reconstruction of the full Ashen Pass board fell on wave 46. Added difficulty and Endless options to the simulator.
- **Endless records by difficulty** — Each map shows the best for the selected difficulty. Previous scores stay under Legacy scores. Checked 39 distinct bests alongside 13 legacy scores, transfer codes, resume, Campaign continuation, replays and phone layouts at 320 and 390 pixels wide.
- **Campaign and Endless selector** — Start Endless at wave 1 on any unlocked map or continue after a Campaign win. Records count waves cleared, survive restarts and merge through transfer codes. Checked all 39 map and difficulty combinations, overlapping waves, resume and both modes at phone widths.
- **Frostfang (b12)** — Added a two-phase ground mini-boss on levels 5, 7, 9, 11 and 13. Checked the ice break, sprint, wave warnings, saved games, Endless and portrait rendering. Across the five maps, scripted wins went from 202 to 200 in 365 matched trials per version. All five retained a Hard win.
- **Readable battles at double speed** — At 390 × 844 with sound off and 2× selected, current-main fixtures for Rust Flats waves 8 and 9 kept flyers, health bars, shield bubbles and healing labels readable through overlapping Rail, Mortar and Star Spinner effects. Source-order checks confirmed those heavy effects stay below enemy silhouettes and health bars. Leaks retain a separate pink dome ring, screen flash, shake and lives-counter change. No gameplay change was needed.
- **Campaign balance (b11)** — All 13 maps now start with 20, 10 or 1 life on Easy, Normal or Hard. Across 182 matched games per difficulty, wins changed from 171 to 178, 141 to 131 and 69 to 60 respectively. A separate mixed build cleared Shale Crossing on Hard in all four trials and ten further seeds. Checked saves, stars, flawless wins and Endless. Phone playtesting remains useful for judging the difficulty.
- **Eclipse** — The midnight-blue tower offers Ninja Stars and Moon Blades at level 3 on all 13 maps. All 234 original scripted results matched. Another 312 runs compared builds using Eclipse. Both upgrades passed save and resume checks. The nine-tower dock still needs a physical phone check.
- **Placement and upgrades** — PRs #29 and #31 covered touch placement, range previews and Rust Flats Hard upgrade strategy. The phone checks above cover how these feel in play.
- **Weapon effects and defeat tips** — PRs #33 and #34 covered Rail and Mortar effects and roster-aware counter advice with automated checks.
- **Flying boss and early calls** — PRs #36 and #37 added Sky Leviathan and a clearer early-wave action. The button warns about the flying boss.
- **Star Spinner** — PR #38 added the pink rainbow tower across all 13 maps. The comparison matched all 234 baseline outcomes and tested the tower in 156 further trials. A physical phone check remains useful.
- **Map progress and Endless** — The current map list includes two-entrance layouts. The game already saves map stars and personal bests and provides Endless play.

## Rejected

None.
