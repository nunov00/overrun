// Use today's players and identical seeds on both versions. Match levels by ID, even if reordered.
const { fork, execFileSync } = require('node:child_process');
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

// Shared changes include tower behaviour implemented outside the stats tables.
const milestone = Math.floor(levels.length / 5) > Math.floor(old.length / 5);
const review = all || milestone || process.env.TOWER_REVIEW === '1';
if (review && !process.send) {
  const measure = (label, path) => {
    console.log('Tower review', label, '(' + levels.length + ' campaign maps)');
    execFileSync(process.execPath, [require.resolve('./value'), '5'], {
      stdio: 'inherit', env: { ...process.env, GAME: path }
    });
  };
  if (all) measure('base', file);
  measure('candidate', require('node:path').join(__dirname, '../index.html'));
}

// Share the existing runner across maps. Keep each map's before/after output together.
const jobs = review ? levels.map((_, i) => i) : changed;
const size = Math.min(4, availableParallelism(), jobs.length);
if (process.send) {
  process.once('message', indices => indices.forEach(compare));
} else if (size > 1) {
  for (let k = 0; k < size; k++) {
    const indices = jobs.filter((_, n) => n % size === k);
    const worker = fork(__filename, [file, count]);
    worker.send(indices);
    worker.on('exit', code => { if (code !== 0) process.exitCode = 1; });
  }
} else {
  jobs.forEach(compare);
}
if (!process.send) process.once('beforeExit', () =>
  console.log('Compared', changed.length, 'of', levels.length, 'maps. Screened', jobs.length - changed.length, 'unchanged maps.'));

function compare(i) {
  const level = levels[i], j = old.findIndex(l => l.id === level.id);
  if (!changed.includes(i)) {
    // At a milestone, screen the remaining maps once. Edited maps already get the full comparison.
    const lines = ['\nTower review ' + level.name];
    challenge(head, i, 'nightmare', 5, (...args) => lines.push(args.join(' ')));
    console.log(lines.join('\n'));
    return;
  }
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
      const extended = difficulty === 'nightmare' &&
        JSON.stringify(old[j]?.nightmare) !== JSON.stringify(level.nightmare);
      const { needsReview } = challenge(w, index, difficulty, extended ? Math.max(runs, 40) : runs, log);
      if (extended && w === head && needsReview) {
        log('Hold Nightmare. Check dominant or missing winning strategies.');
        process.exitCode = 1;
      }
    }
    console.log(lines.join('\n'));
  }
}
