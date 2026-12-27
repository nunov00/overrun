// Pick a strategy from practice games only. Replay every option on unseen, matched seeds.
const game = require('./game'), simulate = require('./sim');
function challenge(w, level, difficulty, count, log = console.log) {
  w.overrun.load(level);
  const names = w.overrun.ROSTER.includes('beacon') ? [...w.expertNames, 'lateBeacon', 'saveSpot'] : w.expertNames;
  function practiceRound(start, runs) {
    const rows = simulate(w, level, difficulty, runs, 0, () => {}, names, start);
    log('Practice ' + start + '–' + (start + runs - 1) + ':', rows.map(r => r.bot + '=' + r.wins).join(' '));
    return rows;
  }
  let practice = practiceRound(301, 3);
  // A short round can miss every rare win. Try one longer round before choosing.
  if (!practice.some(r => r.rate > 0)) practice = practiceRound(304, 20);
  const survived = row => row.runs.reduce((sum, r) => sum + r.wave, 0);
  const pick = practice.sort((a, b) => b.rate - a.rate || b.flawless - a.flawless ||
    survived(b) - survived(a) || (a.reach ?? 100) - (b.reach ?? 100))[0];
  if (!pick.rate) log('No practice wins. Selection is inconclusive.');
  log('Selected', pick.bot, 'for', difficulty, 'seeds 401–' + (400 + count));
  const results = simulate(w, level, difficulty, count, 0, log, names, 401);
  const selected = results.find(r => r.bot === pick.bot);
  log('Adaptive expert', selected.bot, selected.wins, selected.rate + '%');
  // Existing levels may already have a dominant opening. Report it separately.
  const strong = results.filter(r => r.rate >= 80);
  if (strong.length) log('Review strong builds:', strong.map(r => r.bot + ' ' + r.wins).join(', '));
  const winners = results.filter(r => r.rate > 0);
  const few = new Set(winners.map(r => ['lateBeacon', 'saveSpot'].includes(r.bot) ? 'support' : r.bot)).size < 2;
  if (few) log('Review limited winning strategies');
  return { selected, results, needsReview: few || strong.length > 0 };
}
module.exports = challenge;

if (require.main === module) {
  const [map = 'all', runs = '10', mode = 'both'] = process.argv.slice(2);
  const w = game(process.env.GAME), levels = w.overrun.LEVELS;
  const count = Number(runs);
  if (!(map === 'all' || levels.some((_, i) => String(i) === map)) ||
      !Number.isSafeInteger(count) || count < 1 || !['hard', 'nightmare', 'both'].includes(mode))
    throw Error('Usage: node tools/expert.js [levelIndex|all] [runs] [hard|nightmare|both]');
  for (const [i, level] of levels.entries()) {
    if (map !== 'all' && String(i) !== map) continue;
    for (const d of mode === 'both' ? ['hard', 'nightmare'] : [mode]) {
      if (d === 'nightmare' && !level.nightmare) throw Error('No Nightmare on ' + level.name);
      console.log('\n' + level.name, d);
      challenge(w, i, d, count);
    }
  }
}
