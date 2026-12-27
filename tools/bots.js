// Test players for Overrun. Runs inside the game page (needs window.overrun).
// Pass a positive fourth argument to test Endless up to that many cleared waves.
(function () {
  const D = window.overrun;
  function rand(seed) { let s = seed || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // how much road a defense of this type would cover from each free tile
  function coverage(type, skyStep = .5) {
    const R = D.TOWERS[type].range[0], pts = [];
    // defenses that hit flyers also count the sky route on levels that have flyers
    const flies = D.TOWERS[type].air && D.SKY && D.WAVES.some(w => w.some(g => D.FOES[g[0]].fly));
    for (const r of flies ? D.ROUTES.concat(D.SKY) : D.ROUTES) for (let d = 0; d < r.total; d += D.SKY.includes(r) ? skyStep : .25) {
      let rem = d, p = null;
      for (const s of r.segs) { if (rem <= s.len) { p = [s.ax + (s.bx - s.ax) * rem / s.len, s.ay + (s.by - s.ay) * rem / s.len]; break; } rem -= s.len; }
      if (p && p[0] >= 0 && p[1] >= 0 && p[0] <= D.COLS && p[1] <= D.ROWS) pts.push(p);
    }
    const out = [];
    for (let y = 0; y < D.ROWS; y++) for (let x = 0; x < D.COLS; x++) {
      if (!D.canBuild(x, y)) continue;
      let c = 0; for (const [px, py] of pts) if ((px - x - .5) ** 2 + (py - y - .5) ** 2 <= R * R) c++;
      out.push({ x, y, c });
    }
    return out.sort((a, b) => b.c - a.c);
  }

  // a beacon is worth most where it reaches many defenses (and covers road, to reveal shades)
  function beaconSpots() {
    const R = D.TOWERS.beacon.range[0], road = coverage('beacon');
    return road.map(t => ({ ...t, c: t.c + 12 * D.S.towers.filter(o => o.type !== 'beacon' && (o.x - t.x - .5) ** 2 + (o.y - t.y - .5) ** 2 <= R * R).length })).sort((a, b) => b.c - a.c);
  }
  // fit a bot's build order to the defenses this level allows: swap missing ones for the nearest
  // equivalent, and work in lasers and beacons where the level has them
  const SUB = { rail: ['laser', 'arc'], mortar: ['arc', 'pulse'], frost: ['mortar', 'pulse'], arc: ['pulse'], pulse: ['arc'], laser: ['rail', 'arc'],
    star: ['eclipse', 'arc', 'pulse', 'rail', 'laser'], eclipse: ['star', 'pulse', 'arc', 'laser', 'rail'] };
  function plan(seq, extras) {
    const R = D.ROSTER, has = t => R.includes(t);
    let s = seq.map(t => has(t) ? t : (SUB[t] || []).find(has)).filter(Boolean);
    // lasers and beacons are extras on top of the classic mix (a beacon also goes up just before the first shades, see act)
    if (extras && has('laser')) s.push('laser', 'laser');
    if (extras === 'all' && has('beacon')) s.push('beacon');
    return s;
  }

  const BOTS = {
    // Three original players remain unchanged as historical controls.
    planner: { seq: ['pulse', 'frost', 'pulse', 'arc', 'mortar', 'rail', 'arc', 'rail', 'mortar', 'frost', 'rail', 'arc', 'rail', 'mortar'], upgrades: true, every: .5, pick: 'best', extras: 'all' },
    // the "lots of level 1 turrets" style: pulse and rail only, never upgrades
    spammer: { seq: ['pulse', 'pulse', 'rail'], upgrades: false, every: .5, pick: 'best' },
    // slow and sloppy: acts every 6 seconds, picks a random decent tile
    casual: { seq: ['pulse', 'frost', 'pulse', 'arc', 'rail', 'mortar', 'pulse', 'rail', 'arc', 'mortar'], upgrades: true, every: 6, pick: 'loose', extras: 'laser' },
    // Both experienced players upgrade a small core early and give extra weight to flying routes.
    // Control slows and sweeps packs. Assault prioritises armour and air.
    control: { seq: ['pulse', 'frost', 'eclipse', 'star', 'arc', 'frost', 'mortar', 'rail', 'laser', 'pulse'],
      upgrades: true, every: 1, pick: 'best', extras: 'all', skyStep: .125, spec: { pulse: 0, frost: 0, eclipse: 1, star: 1, arc: 0, mortar: 0, rail: 1, laser: 1, beacon: 1 } },
    assault: { seq: ['eclipse', 'pulse', 'star', 'frost', 'rail', 'arc', 'laser', 'pulse', 'mortar', 'rail'],
      upgrades: true, every: 1, pick: 'best', extras: 'all', skyStep: .125, spec: { pulse: 1, frost: 1, eclipse: 0, star: 0, arc: 1, mortar: 1, rail: 0, laser: 0, beacon: 0 } }
  };

  // Keep the five benchmarks stable. Only the expert challenge adds these plans.
  const EXPERTS = {
    starRail: { ...BOTS.assault, seq: ['star', 'rail', 'pulse', 'frost', 'arc', 'mortar'] },
    railFrost: { ...BOTS.control, seq: ['rail', 'frost', 'star', 'mortar', 'arc', 'pulse'] },
    mortarFrost: { ...BOTS.control, seq: ['mortar', 'frost', 'rail', 'arc', 'star', 'pulse'] },
    doubleStar: { ...BOTS.control, seq: ['star', 'star', 'frost', 'rail', 'mortar', 'arc'] },
    support: { ...BOTS.assault, seq: ['pulse', 'frost', 'rail', 'beacon', 'star', 'arc', 'mortar'], extras: 'laser' },
    spread: { ...BOTS.control, seq: ['rail', 'star', 'frost', 'arc', 'mortar', 'pulse'], spread: true },
    focus: { ...BOTS.assault, seq: ['pulse', 'star', 'frost', 'rail', 'arc', 'mortar'], focus: true }
  };
  window.expertNames = ['control', 'assault', ...Object.keys(EXPERTS)];
  // Same support build. Delay only the first Beacon and optionally keep its early tile free.
  EXPERTS.lateBeacon = { ...EXPERTS.support, delay: true };
  EXPERTS.saveSpot = { ...EXPERTS.lateBeacon, reserve: true };

  // Twin Canyons campaign regression. Coordinates match the observed board. Purchase order and other
  // specialisations are estimates. Each repeated index upgrades that tower, paid for as credits arrive.
  const twin = [['frost', 2, 2], ['frost', 6, 2], ['pulse', 2, 4], ['pulse', 6, 4], ['eclipse', 1, 4],
    ['eclipse', 7, 4], ['rail', 4, 6], ['frost', 5, 5], ['frost', 2, 6], ['laser', 3, 7]];
  const orders = [0,1,2,3,4,5,2,3,0,1,4,5,0,1,2,3,6,4,5,7,8,6,7,8,9,6,7,8,9,9];
  function twinFits(level, limit) {
    return !limit && D.LEVELS[level].id === 'twin-canyons' && twin.every(([type, x, y]) => D.ROSTER.includes(type) && D.canBuild(x, y));
  }
  function playTwin(state) {
    if (state.i === orders.length) return false;
    const [type, x, y] = twin[orders[state.i]], t = D.S.grid.get(x + ',' + y);
    if (!t) { if (!D.build(type, x, y)) return false; }
    else {
      if (D.S.cash < t.T.cost[t.lv + 1]) return false;
      D.upgrade(t, type === 'eclipse' ? 1 : 0);
    }
    state.i++;
    return true;
  }

  function act(bot, rnd, state) {
    if (bot.fixed) return playTwin(state);
    const S = D.S, seq = state.seq || (state.seq = plan(bot.seq, bot.extras));
    // shades are cloaked: a planning player puts up a beacon before the first wave that brings them
    const shadeSoon = bot.extras && D.ROSTER.includes('beacon') && [S.wave - 1, S.wave].some(w => D.WAVES[w] && D.WAVES[w].some(g => g[0] === 'shade'));
    const early = !bot.delay && shadeSoon && !S.towers.some(t => t.type === 'beacon');
    let index = state.i % seq.length;
    if (bot.delay && state.i >= 3 && state.i <= 6) {
      if (bot.reserve && !state.spot) state.spot = beaconSpots()[0];
      index = state.i === 6 ? 3 : state.i + 1;
    }
    const type = early ? 'beacon' : seq[index];
    const needTowers = bot.focus ? 2 + .32 * S.wave : bot.spec ? 2 + .45 * S.wave : 3 + .7 * S.wave;
    const ups = bot.upgrades ? S.towers.filter(t => t.lv < 2).sort((a, b) => a.lv - b.lv || a.T.cost[a.lv + 1] - b.T.cost[b.lv + 1]) : [];
    if (bot.upgrades && !early && S.towers.length >= needTowers && ups.length) {
      // Focus finishes the first core tower before spreading upgrades.
      const t = bot.focus ? S.towers.find(o => o.lv < 2) : ups[0];
      if (S.cash >= t.T.cost[t.lv + 1]) { D.upgrade(t, bot.spec?.[t.type]); return true; } return false;
    }
    if (!type || S.cash < D.TOWERS[type].cost[0]) return false;
    const tiles = (type === 'beacon' ? beaconSpots() : coverage(type, bot.skyStep)).filter(t => {
      if (!state.spot || state.i > 6) return t.c > 0;
      const reserved = t.x === state.spot.x && t.y === state.spot.y;
      return t.c > 0 && reserved === (type === 'beacon');
    });
    if (!tiles.length) return false;
    // A spread defence trades up to 20% coverage to avoid adjacent clusters.
    if (bot.spread && type !== 'beacon') {
      const room = tiles.find(p => p.c >= .8 * tiles[0].c &&
        S.towers.every(t => Math.max(Math.abs(p.x - t.gx), Math.abs(p.y - t.gy)) > 1));
      if (room) tiles[0] = room;
    }
    const pool = bot.pick === 'best' ? tiles.slice(0, 1) : tiles.slice(0, Math.max(1, Math.ceil(tiles.length * .4)));
    const tile = pool[Math.floor(rnd() * pool.length)];
    if (D.build(type, tile.x, tile.y)) { if (!early) state.i++; return true; }
    return false;
  }

  window.playLevel = function (level, botName, seed, limit = 0) {
    const bot = botName === 'twin' ? { fixed: true, every: 1 } : BOTS[botName] || EXPERTS[botName], rnd = rand(seed || 7);
    D.load(level);
    if (bot.fixed && !twinFits(level, limit)) throw Error('Twin Canyons build unavailable for this map, roster or mode');
    if (limit) D.newGame(true);
    // the game uses Math.random for small offsets; make runs repeatable
    const mr = Math.random; Math.random = rand((seed || 7) * 31 + 1);
    const S = D.S, state = { i: 0 }, waveLives = [];
    let furthest = 0, finalBoss = null;
    try {
      if (bot.fixed) while (playTwin(state)) {}
      // Guard stalled waves without cutting off a long but progressing Endless run.
      D.launch(); let t = 0, next = 0, w = 1, waveStart = 0;
      while (!S.over && t - waveStart < 4000 && (!limit || S.cleared < limit)) {
        if (t >= next) { while (act(bot, rnd, state)) {} next = t + bot.every; }
        D.step(.02); t += .02;
        if (S.wave !== w) { waveLives.push(S.lives); w = S.wave; waveStart = t; }
        if (!limit) for (const e of S.foes) {
          const progress = e.d / (e.fly ? D.SKY : D.ROUTES)[e.pi].total;
          furthest = Math.max(furthest, progress);
          if (e.D.boss && e.w === D.WAVES.length) finalBoss = Math.max(finalBoss || 0, progress);
        }
      }
    } finally { Math.random = mr; }
    if (!S.over && !(limit && S.cleared >= limit)) throw Error('Simulation timed out on ' + D.LEVELS[level].name + ' wave ' + S.wave);
    const result = { level: D.LEVELS[level].name, bot: botName, seed, cash: S.cash };
    if (limit) return { ...result, cleared: S.cleared, survived: !S.over };
    return { ...result, won: S.won, wave: S.wave, waves: D.WAVES.length, lives: S.lives, flawless: S.won && S.lives === S.maxLives,
      furthest: S.lives < S.maxLives ? 1 : furthest, finalBoss, towers: S.towers.length, upgrades: S.ups, livesByWave: waveLives };
  };
  window.BOT_NAMES = Object.keys(BOTS);
  window.botNames = function (level, limit = 0) {
    if (limit || D.LEVELS[level].id !== 'twin-canyons') return window.BOT_NAMES;
    D.load(level);
    return twinFits(level, limit) ? [...window.BOT_NAMES, 'twin'] : window.BOT_NAMES;
  };
})();
