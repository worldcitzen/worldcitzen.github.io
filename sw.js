/* Guarda o jogo no aparelho para abrir sem internet. Com internet, sempre busca a versão nova primeiro. */
const CAIXA = 'world-citizen-3';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('world-citizen-') && k !== CAIXA) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || /\/(leitor(\.php)?|conta\.php|api\/.*|trailers\/.*)$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CAIXA), chave = r.mode === 'navigate' ? new Request(u.origin + u.pathname) : r;
    const rede = fetch(r).then(x => { if (x && x.ok && x.type === 'basic') { const y = x.clone(); e.waitUntil(c.put(chave, y).catch(() => {})); } return x; });
    /* internet lenta demais: usa o que está guardado e deixa a versão nova chegando por trás */
    const demora = new Promise(k => setTimeout(k, r.mode === 'navigate' ? 5000 : 9000)).then(async () => (await c.match(chave)) || rede);
    try { return await Promise.race([rede, demora]); }
    catch (x) { const p = u.pathname, g = await c.match(chave, { ignoreSearch: true }) || (r.mode === 'navigate' && (await c.match(u.origin + p + '.html') || await c.match(u.origin + p.replace(/\.html$/, '')) || await c.match(new URL('./', location).href))); if (g) return g; throw x; }
  })());
});
