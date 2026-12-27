// Use today's players and identical seeds on both versions. Match levels by ID, even if reordered.
const { fork } = require('node:child_process');
const { availableParallelism } = require('node:os');
const game = require('./game'), simulate = require('./sim'), challenge = require('./expert');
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
const changed = levels.map((_, i) => i).filter(i => all || JSON.stringify(old[i]) !== JSON.stringify(levels[i]));

// Share the existing runner across maps. Keep each map's before/after output together.
const size = Math.min(4, availableParallelism(), changed.length);
if (process.send) {
  process.once('message', indices => indices.forEach(compare));
} else if (size > 1) {
  for (let k = 0; k < size; k++) {
    const indices = changed.filter((_, n) => n % size === k);
    const worker = fork(__filename, [file, count]);
    worker.send(indices);
    worker.on('exit', code => { if (code !== 0) process.exitCode = 1; });
  }
} else {
  changed.forEach(compare);
}
if (!process.send) process.once('beforeExit', () => console.log('Compared', changed.length, 'of', levels.length, 'maps.'));

function compare(i) {
  const level = levels[i], j = old.findIndex(l => l.id === level.id);
  const before = j < 0 ? [] : simulate.difficulties(base.overrun, old[j]);
  const after = simulate.difficulties(head.overrun, level);
  if (before.some(d => !after.includes(d))) throw Error('Removed difficulty on ' + level.name);
  for (const difficulty of after) {
    const lines = ['\n' + level.name + ' ' + difficulty];
    for (const [label, w, index] of [['before', base, j], ['after', head, i]]) {
      if (w === base && !before.includes(difficulty)) continue;
      const log = (...args) => lines.push([label, ...args].join(' '));
      const rows = simulate(w, index, difficulty, runs, 0, log);
      const experienced = rows.filter(r => ['control', 'assault'].includes(r.bot)).flatMap(r => r.runs);
      const rate = 100 * experienced.filter(r => r.won).length / experienced.length;
      log('Experienced', rate.toFixed(1) + '%', 'flawless', experienced.filter(r => r.flawless).length + '/' + experienced.length);
      if (w === head && !rows.some(r => r.rate > 0)) {
        log('No scripted win. Investigate this map before merging.');
        process.exitCode = 1;
      }
      simulate(w, index, difficulty, 1, 36, log);
      if (difficulty !== 'hard' && difficulty !== 'nightmare') continue;
      const extended = !before.includes(difficulty) && difficulty === 'nightmare';
      const { needsReview } = challenge(w, index, difficulty, extended ? Math.max(runs, 40) : runs, log);
      if (extended && needsReview) {
        log('Hold new Nightmare. Check dominant or missing winning strategies.');
        process.exitCode = 1;
      }
    }
    console.log(lines.join('\n'));
  }
}
