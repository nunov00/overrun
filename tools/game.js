// Run the real game and browser bots in Node, without rendering, timers or persistent data.
// Only load trusted game source. Each instance has its own settings, random stream and saves.
const fs = require('node:fs');
const path = require('node:path');
module.exports = function game(file = path.join(__dirname, '../index.html')) {
  const script = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').match(/<script>([\s\S]*?)<\/script>/)[1];
  const boot = script.indexOf('\nnewGame();\nresize();');
  const hook = script.indexOf('// hook for automated tests');
  if (boot < 0 || hook < boot) throw Error('Game startup changed. Check the headless adapter.');
  const noop = () => {};
  const data = new Map([['dustline-muted', '1']]);
  const localStorage = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k) };
  const window = { localStorage, script };
  const document = { addEventListener: noop, getElementById: () => ({ getContext: noop, addEventListener: noop, insertAdjacentHTML: noop }) };
  const math = window.Math = Object.create(Math);
  const init = script.slice(0, boot) + '\nresize = refreshUI = showOverlay = () => {}; newGame();\n' + script.slice(hook);
  new Function('window', 'document', 'Math', 'localStorage', 'addEventListener', 'setTimeout', 'CanvasRenderingContext2D', init)
    (window, document, math, localStorage, noop, noop, class {});
  new Function('window', 'Math', fs.readFileSync(path.join(__dirname, 'bots.js'), 'utf8'))(window, math);
  return window;
};
