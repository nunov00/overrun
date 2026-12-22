// Use today's players and identical seeds on both versions. Match levels by ID, even if reordered.
const game = require('./game'), simulate = require('./sim');
const [file, count = '10'] = process.argv.slice(2);
const runs = Number(count);
if (!file || !Number.isSafeInteger(runs) || runs < 1) throw Error('Usage: node tools/compare.js BASE.html [runs]');
const base = game(file), head = game();
function shared(w) {
  return w.script.replace(/\/\* LEVELS:BEGIN \*\/[\s\S]*?\/\* LEVELS:END \*\//, '')
    .replace(/const BALANCE = 'b\d+'/, 'const BALANCE');
}
const all = shared(base) !== shared(head);
const old = base.overrun.LEVELS, levels = head.overrun.LEVELS;
for (const list of [old, levels]) {
  if (!list.length || list.some(l => !l.id) || new Set(list.map(l => l.id)).size !== list.length)
    throw Error('Missing or duplicate map IDs');
}
for (const l of old) if (!levels.some(n => n.id === l.id)) throw Error('Removed map or changed save ID: ' + l.id);
let tested = 0;
for (const [i, level] of levels.entries()) {
  const j = old.findIndex(l => l.id === level.id);
  if (!all && i === j && JSON.stringify(old[j]) === JSON.stringify(level)) continue;
  tested++;
  const before = j < 0 ? [] : simulate.difficulties(base.overrun, old[j]);
  const after = simulate.difficulties(head.overrun, level);
  if (before.some(d => !after.includes(d))) throw Error('Removed difficulty on ' + level.name);
  for (const difficulty of after) {
    console.log('\n' + level.name, difficulty);
    for (const [label, w, index] of [['before', base, j], ['after', head, i]]) {
      if (w === base && !before.includes(difficulty)) continue;
      const log = (...args) => console.log(label, ...args);
      const rows = simulate(w, index, difficulty, runs, 0, log);
      const experienced = rows.filter(r => ['control', 'assault'].includes(r.bot)).flatMap(r => r.runs);
      const rate = 100 * experienced.filter(r => r.won).length / experienced.length;
      log('Experienced', rate.toFixed(1) + '%', 'flawless', experienced.filter(r => r.flawless).length + '/' + experienced.length);
      if (w === head && !rows.some(r => r.rate > 0)) {
        console.error('No scripted win. Investigate this map before merging.');
        process.exitCode = 1;
      }
      simulate(w, index, difficulty, 1, 36, log);
    }
  }
}
console.log('Compared', tested, 'of', levels.length, 'maps.');
