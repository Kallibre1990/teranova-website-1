const languages = ['ru','en','ko','zh','ja','it','de','fr','tr','es','pt','he','hi','ar'];
const widths = [390, 768, 1280];
const browser = await (await fetch('http://127.0.0.1:9222/json/new?about:blank', {method: 'PUT'})).json();
const socket = new WebSocket(browser.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, {once: true});
  socket.addEventListener('error', reject, {once: true});
});
let sequence = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const {resolve, reject} = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(JSON.stringify(message.error)));
  else resolve(message.result);
});
function command(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, {resolve, reject});
    socket.send(JSON.stringify({id, method, params}));
  });
}
await command('Page.enable');
await command('Runtime.enable');
const measurements = [];
for (const language of languages) {
  for (const width of widths) {
    await command('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const prefix = language === 'ru' ? '' : `${language}/`;
    const url = `http://127.0.0.1:8740/${prefix}catalog/feelody/`;
    await command('Page.navigate', {url});
    await new Promise(resolve => setTimeout(resolve, 350));
    const result = await command('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        await document.fonts.ready;
        document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
        window.scrollTo(0, document.documentElement.scrollHeight);
        await new Promise(r => setTimeout(r, 800));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const cards = Array.from(document.querySelectorAll('.sp-prod'));
        const mocraIndexes = cards.map((card, index) => /MoCRA/i.test(card.innerText) ? index : -1).filter(index => index >= 0);
        const mocraCardNames = cards.filter(card => /MoCRA/i.test(card.innerText)).map(card => card.querySelector('.sp-prod__nm')?.textContent.trim() || '');
        const sunscreenMocra = mocraIndexes.includes(0);
        const brokenImages = Array.from(document.images).filter(img => (img.currentSrc || img.getAttribute('src')) && (!img.complete || img.naturalWidth === 0)).map(img => img.currentSrc || img.src);
        const html = document.documentElement;
        return {
          title: document.title,
          innerWidth: window.innerWidth,
          scrollWidth: Math.max(html.scrollWidth, document.body.scrollWidth),
          cardCount: cards.length,
          mocraCardCount: mocraIndexes.length,
          mocraIndexes,
          mocraCardNames,
          sunscreenMocra,
          imageCount: document.images.length,
          brokenImages,
          fontsReady: document.fonts.status === 'loaded',
        };
      })()`,
    });
    measurements.push({language, width, ...result.result.value});
  }
}
const failures = measurements.filter(row =>
  row.innerWidth !== row.width ||
  row.scrollWidth > row.innerWidth + 1 ||
  row.cardCount !== 5 ||
  row.mocraCardCount !== 4 ||
  row.sunscreenMocra ||
  row.brokenImages.length > 0 ||
  !row.fontsReady
);
const summary = {
  checkedAt: new Date().toISOString(),
  browser: 'Chrome CDP 158.0.8127.88',
  baseUrl: 'http://127.0.0.1:8740',
  locales: languages,
  widths,
  measurementCount: measurements.length,
  failureCount: failures.length,
  failures,
  measurements,
};
console.log(JSON.stringify(summary));
socket.close();
await fetch(`http://127.0.0.1:9222/json/close/${browser.id}`);
