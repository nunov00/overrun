// Balance check: plays every level (or one) with each test player and prints the results.
// Usage: node tools/sim.js [levelIndex] [runsPerBot] [difficulty] [endlessWaveLimit]
// Needs Playwright with Chromium (require('playwright')).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const only = process.argv[2] != null && process.argv[2] !== 'all' ? +process.argv[2] : null;
  const runs = +(process.argv[3] || 3);
  const difficulty = process.argv[4] || 'normal', limit = Number(process.argv[5] || 0);
  if (!['easy', 'normal', 'hard'].includes(difficulty) || !Number.isSafeInteger(limit) || limit < 0) throw Error('Invalid difficulty or wave limit');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await p.addScriptTag({ path: path.resolve(__dirname, 'bots.js') });
  const n = await p.evaluate(() => window.overrun.LEVELS.length);
  await p.evaluate(d => window.overrun.setDifficulty(d), difficulty);
  const out = [];
  for (let lv = 0; lv < n; lv++) {
    if (only != null && lv !== only) continue;
    for (const bot of await p.evaluate(() => window.BOT_NAMES)) {
      const rs = [];
      for (let r = 0; r < runs; r++) rs.push(await p.evaluate(([lv, bot, seed, limit, difficulty]) => {
        const result = window.playLevel(lv, bot, seed, limit);
        if (window.overrun.S.diff !== difficulty) throw Error('Wrong difficulty');
        return result;
      }, [lv, bot, r + 1, limit, difficulty]));
      if (limit) {
        const cleared = rs.map(r => r.cleared + (r.survived ? '+' : '')).join(' ');
        out.push({ level: rs[0].level, bot, difficulty, cleared, runs: rs });
        console.log(`${rs[0].level.padEnd(14)} ${bot.padEnd(8)} ${difficulty} cleared ${cleared}`);
        continue;
      }
      const wins = rs.filter(r => r.won).length;
      const line = { level: rs[0].level, bot, difficulty, wins: `${wins}/${runs}`, lives: rs.map(r => r.won ? r.lives : 'lost@' + r.wave).join(' ') };
      out.push({ ...line, runs: rs });
      console.log(`${line.level.padEnd(14)} ${bot.padEnd(8)} ${difficulty} won ${line.wins}  ${line.lives}`);
    }
  }
  if (process.env.JSON) console.log(JSON.stringify(out));
  await b.close();
})();
