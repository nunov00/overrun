// Isolated placements on Tidal Lock, which sells the full roster. No browser data.
const assert = require('node:assert/strict');
const game = require('./game');
const D = game().overrun;

function fixture(type, enemy, choice) {
  D.load(D.LEVELS.findIndex(l => l.id === 'tidal-lock'));
  const s = D.S;
  s.cash = 10000;
  const tower = D.build(type, 2, 1);
  assert.ok(tower, type);
  if (choice != null) { D.upgrade(tower); D.upgrade(tower, choice); }
  D.WAVES[0] = [[enemy, 1, .5, 0, 0]];
  D.launch();
  D.step(.02);
  const foe = s.foes[0];
  foe.d = 2;
  foe.D = { ...foe.D, spd: 0 };
  return { tower, foe, s };
}

// A stationary target stays in range for repeated attacks, including both final upgrades.
for (const type of Object.keys(D.TOWERS)) for (const choice of [0, 1]) {
  const { tower, foe, s } = fixture(type, type === 'beacon' ? 'shade' : 'aegis', choice);
  const health = foe.max + foe.shMax;
  for (let i = 0; i < 2000 && !foe.dead; i++) D.step(.02);
  const support = type === 'frost' || type === 'beacon';
  assert.equal(tower.stats.helped, support ? 1 : 0, type);
  assert.equal(tower.stats.kills, type === 'beacon' ? 0 : 1, type);
  assert.equal(tower.stats.kills, s.kills);
  assert.ok(Math.abs(tower.stats.damage - (type === 'beacon' ? 0 : health)) < .00001, type);
}

// Upgrading after a hit must neither reset nor duplicate fractional damage on resume.
const beam = fixture('laser', 'brute').tower;
D.step(.02);
const damage = beam.stats.damage;
assert.ok(damage > 0 && damage < 1);
D.upgrade(beam);
D.upgrade(beam, 1);
D.saveGame();
D.resumeGame();
assert.equal(D.S.towers[0].stats.damage, damage);
assert.equal(D.S.towers[0].spec, 1);

// A projectile belongs to the original purchase even if the tile is already reused.
const { tower, foe, s } = fixture('pulse', 'drone');
foe.hp = 1;
D.step(.02);
assert.equal(s.shots.length, 1);
D.sell(tower);
const next = D.build('pulse', tower.gx, tower.gy);
D.upgrade(next);
for (let i = 0; i < 20; i++) D.step(.02);
assert.equal(s.kills, 1);
assert.deepEqual(s.retired[0].stats, { damage: 1, kills: 1, helped: 0 });
assert.equal(next.stats.damage, 0);
D.saveGame();
D.resumeGame();
assert.deepEqual(D.S.retired, JSON.parse(JSON.stringify(s.retired)));
assert.deepEqual(D.S.towers[0].stats, next.stats);
assert.equal(D.S.towers[0].lv, 1);
D.newGame();
assert.equal(D.S.retired.length, 0);
console.log('Tower stats passed for both branches of every tower, sale, replacement and resume.');
