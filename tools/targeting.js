// node tools/targeting.js — use the game's combat step and disposable saves.
const assert = require('node:assert/strict');
const w = require('./game')(), D = w.overrun;
const map = D.LEVELS.findIndex(l => l.id === 'shattered-basin');
D.load(map);
assert.ok(D.ROUTES[0].total > D.ROUTES[1].total);

// Place the wave just before the colony, where both roads and flight paths meet.
function foe(type, left, pi = 0) {
  const data = D.FOES[type], fly = !!data.fly;
  return { type, D: data, pi, fly, d: (fly ? D.SKY : D.ROUTES)[pi].total - left,
    hp: data.hp, max: data.hp, off: 0, hit: 0, ht: 2 };
}
function shoot(aim, group, expected) {
  D.load(map);
  const t = D.build('pulse', 6, 15);
  t.aim = aim;
  D.S.foes = group;
  D.step(.02);
  assert.equal(D.S.shots.length, 1);
  assert.equal(D.S.shots[0].tg, group[expected], aim);
}
const mixed = () => [foe('brute', 1.6), foe('mender', 1, 1), foe('skyray', .7, 1)];
for (const [aim, expected] of Object.entries({ first: 0, strong: 0, last: 2, flyers: 2, healers: 1, colony: 2 })) {
  shoot(aim, mixed(), expected);
  D.saveGame();
  D.newGame();
  D.resumeGame();
  assert.equal(D.S.towers[0].aim, aim);
}
shoot('colony', mixed().slice(0, 2), 1);
shoot('colony', [foe('drone', .9), foe('skyray', 1.5)], 0);
shoot('flyers', [foe('skyray', 1), foe('brute', .5)], 0);
shoot('healers', [foe('mender', 1.5), foe('mender', 1), foe('brute', .5)], 1);
for (const aim of ['flyers', 'healers']) {
  shoot(aim, [foe('drone', 2), foe('brute', 1), foe('skyray', 12), foe('mender', 10)], 1);
}
shoot('colony', [foe('shade', .5), foe('drone', 1)], 1);
console.log('Mixed paths, priorities, fallback, cloak and saved aim passed.');

// Optional balance check. Compare uniform player choices separately from standard scores.
// node tools/targeting.js --basin
if (process.argv.includes('--basin')) {
  const build = D.build;
  for (const aim of ['default', 'first', 'strong', 'last', 'flyers', 'healers', 'colony']) {
    D.build = (...args) => {
      const t = build(...args);
      if (t && aim !== 'default' && !['aura', 'boost'].includes(t.T.kind) && (t.T.air || aim !== 'flyers')) t.aim = aim;
      return t;
    };
    for (const bot of ['control', 'assault']) {
      D.setDifficulty('nightmare');
      let wins = 0;
      const losses = {};
      for (let seed = 401; seed <= 440; seed++) {
        const result = w.playLevel(map, bot, seed);
        assert.ok(D.S.over && D.S.diff === 'nightmare');
        if (result.won) wins++;
        else {
          const key = result.wave + ' ' + Object.keys(D.S.leaks).join(' ');
          losses[key] = (losses[key] || 0) + 1;
        }
      }
      console.log(aim, bot, wins + '/40', losses);
    }
  }
}
