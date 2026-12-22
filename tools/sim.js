// node tools/sim.js [levelIndex|all] [runsPerBot] [difficulty|all] [endlessWaveLimit]
const game = require('./game');
function simulate(w, lv, difficulty, runs, limit = 0, log = console.log) {
  const D = w.overrun, out = [];
  D.setDifficulty(difficulty);
  const names = w.botNames(lv, limit);
  if (!limit && D.LEVELS[lv].id === 'twin-canyons' && !names.includes('twin'))
    throw Error('Update the Twin Canyons test build for this layout or roster');
  for (const bot of names) {
    const rs = [];
    for (let seed = 1; seed <= runs; seed++) {
      rs.push(w.playLevel(lv, bot, seed, limit));
      if (D.S.diff !== difficulty || !!D.S.endless !== !!limit) throw Error('Wrong difficulty or mode');
    }
    const level = D.LEVELS[lv].name, label = level.padEnd(16) + ' ' + bot.padEnd(8) + ' ' + difficulty.padEnd(6);
    if (limit) {
      const cleared = rs.map(r => r.cleared + (r.survived ? '+' : '')).join(' ');
      out.push({ level, bot, difficulty, cleared, runs: rs });
      log(label, 'cleared', cleared);
      continue;
    }
    const wins = rs.filter(r => r.won), flawless = wins.filter(r => r.flawless).length;
    const lives = rs.map(r => r.won ? r.lives : 'lost@' + r.wave).join(' ');
    const mean = (key, scale = 1) => wins.length ? Math.round(scale * wins.reduce((sum, r) => sum + r[key], 0) / wins.length) : null;
    const cash = mean('cash'), reach = mean('furthest', 100), rate = +(100 * wins.length / runs).toFixed(1);
    out.push({ level, bot, difficulty, wins: wins.length + '/' + runs, rate, flawless, cash, reach, lives, runs: rs });
    log(label, 'won', wins.length + '/' + runs, rate + '%', 'flawless', flawless,
      wins.length ? 'avg credits ' + cash + ' reach ' + reach + '%' : '', lives);
  }
  return out;
}

module.exports = simulate;
if (require.main === module) {
  const [map = 'all', count = '3', mode = 'normal', stop = '0'] = process.argv.slice(2);
  const runs = Number(count), limit = Number(stop);
  const w = game(process.env.GAME), D = w.overrun;
  const levels = D.LEVELS.map((_, i) => i).filter(i => map === 'all' || map === String(i));
  const difficulties = Object.keys(D.DIFFS).filter(d => mode === 'all' || d === mode);
  if (!levels.length || !difficulties.length || !Number.isSafeInteger(runs) || runs < 1 || !Number.isSafeInteger(limit) || limit < 0)
    throw Error('Expected level index or all, positive run count, easy/normal/hard/all, and optional nonnegative wave limit');
  const out = [];
  for (const difficulty of difficulties) for (const lv of levels) out.push(...simulate(w, lv, difficulty, runs, limit));
  if (process.env.JSON) console.log(JSON.stringify(out));
}
