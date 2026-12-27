// Fixed-board experiments, separate from the legal campaign bots.
// Measure total leak damage prevented by adding a tower, including all effects on its neighbours.
const w = require('./game')(process.env.GAME), D = w.overrun;
const runs = Number(process.argv[2] || 5);
if (!Number.isSafeInteger(runs) || runs < 1) throw Error('Expected positive runs per wave');
const boards = [
  { id: 'tidal-lock', waves: [6, 7, 10, 11, 14], slots: [[5, 6], [5, 8]],
    support: [['pulse',4,6], ['rail',6,8], ['arc',4,8], ['laser',6,6]] },
  { id: 'ashen-pass', waves: [7, 8, 9, 10, 12], slots: [[4, 4], [5, 5]],
    support: [['rail',3,4], ['pulse',5,4], ['laser',4,5], ['arc',6,5]] }
];
D.setDifficulty('hard');
// The isolated boards need every tower, including new ones sold only on later maps.
for (const board of boards) {
  const level = D.LEVELS.find(l => l.id === board.id);
  if (!level) throw Error('Missing fixture ' + board.id);
  level.towers = Object.keys(D.TOWERS);
}
function trial(board, wave, slot, seed, type, tier, spec) {
  const i = D.LEVELS.findIndex(l => l.id === board.id);
  if (i < 0 || !D.LEVELS[i].waves[wave - 1]) throw Error('Missing fixture ' + board.id + ' wave ' + wave);
  D.load(i);
  const S = D.S;
  // Prevent a defeat at three leaks from hiding the rest of the damage. Never buy during the wave.
  S.cash = S.lives = S.maxLives = 10000;
  function place(k, x, y, level, choice) {
    const t = D.build(k, x, y);
    if (!t) throw Error('Review ' + board.id + ' placement for ' + k + ' at ' + [x, y]);
    for (let n = 1; n < level; n++) D.upgrade(t, choice);
    if (t.lv !== level - 1 || (level === 3 && t.spec !== choice)) throw Error('Upgrade failed for ' + k);
    return t.spent;
  }
  for (const [k, x, y] of board.support) place(k, x, y, 2);
  const cost = type ? place(type, ...slot, tier, spec) : 0;
  let s = seed * 31 + 1;
  w.Math.random = () => (s = s * 16807 % 2147483647) / 2147483647;
  S.wave = wave - 1;
  D.launch();
  while (S.foes.length || S.spawners.length) {
    D.step(.02);
    if (S.t > 500 || !S.lives || S.wave !== wave) throw Error('Invalid single-wave trial');
  }
  return { cost, loss: S.maxLives - S.lives };
}
const totals = new Map();
for (const board of boards) for (const wave of board.waves) for (const slot of board.slots) for (let seed = 1; seed <= runs; seed++) {
  const run = (...args) => trial(board, wave, slot, seed, ...args);
  const base = run();
  for (const type of Object.keys(D.TOWERS)) {
    const first = run(type, 1), second = run(type, 2);
    const cases = [['L1', first, base], ['L2', second, first],
      ...D.SPECS[type].map(({ name }, i) => [name, run(type, 3, i), second])];
    for (const [label, t, prev] of cases) {
      const key = type + ' ' + label;
      if (!totals.has(key)) totals.set(key, { type, cost: t.cost, step: t.cost - prev.cost, n: 0, saved: 0, gain: 0 });
      const row = totals.get(key);
      row.n++;
      row.saved += base.loss - t.loss;
      row.gain += prev.loss - t.loss;
    }
  }
}
console.log('Tower and tier | cases | cost | mean lives saved | per 100 credits | upgrade alone per 100');
for (const [label, r] of totals) {
  const mean = r.saved / r.n;
  console.log([label, r.n, r.cost, mean.toFixed(2), (100 * mean / r.cost).toFixed(2), (100 * r.gain / r.n / r.step).toFixed(2)].join(' | '));
}

// Compare the incremental benefit of each purchase to the median efficiency at that tier.
// Average both branches of a shared upgrade. Move a quarter of the gap for a trial, rounded to 5.
const types = Object.keys(D.TOWERS);
const candidates = {};
for (const type of types) candidates[type] = [];
for (let i = 0; i < 3; i++) {
  const effects = types.map(type => {
    const rows = [...totals.values()].filter(r => r.type === type).slice(i, i === 2 ? undefined : i + 1);
    return rows.reduce((sum, r) => sum + r.gain / r.n, 0) / rows.length;
  });
  const prices = types.map(type => D.TOWERS[type].cost[i]);
  const values = effects.map((gain, j) => gain / prices[j]).sort((a, b) => a - b);
  const median = (values[Math.floor(values.length / 2)] + values[Math.floor((values.length - 1) / 2)]) / 2;
  if (!(median > 0)) throw Error('Revisit fixtures before estimating prices');
  types.forEach((type, j) => candidates[type].push(5 * Math.round((.75 * prices[j] + .25 * effects[j] / median) / 5)));
}
console.log('Trial prices only. Validate each change in matched full games.');
for (const type of types) console.log(type, D.TOWERS[type].cost.join('/'), '->', candidates[type].join('/'));
