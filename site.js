/* Páginas do site: blog com as postagens do dono e o que muda quando alguém entra na conta. */
(() => {
const $ = q => document.querySelector(q), R = document.documentElement;
const cria = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const dia = t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
const api = async o => {
  const r = await fetch('api/blog', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', 'x-world-citizen': '1' }, body: JSON.stringify(o) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.erro || 'O servidor não respondeu. Tente de novo.'); return j;
};
const some = async (id, el) => { if (!confirm('Apagar esta postagem do blog?')) return; try { await api({ acao: 'apagar', id }); el.remove(); } catch (e) { alert(e.message); } };
const lixo = (id, el) => { const b = cria('button', 'apaga se-dono', 'Apagar'); b.type = 'button'; b.onclick = () => some(id, el); return b; };
/* uma postagem inteira, na página do blog */
const artigo = p => {
  const a = cria('article', 'post vidro' + (p.foto ? ' com' : '')); a.id = p.id;
  if (p.foto) { const d = cria('div', 'im'), i = cria('img'); i.src = 'api/blog?foto=' + encodeURIComponent(p.id); i.alt = ''; i.loading = 'lazy'; d.append(i); a.append(d); }
  const d = cria('div'), h = cria('h2'), l = cria('a', '', p.titulo); l.href = '#' + p.id; h.append(l);
  const t = cria('time', '', dia(p.quando)); t.dateTime = new Date(p.quando).toISOString();
  d.append(t, h, cria('div', 'tx', p.texto), cria('p', 'quem', 'Por ' + p.autor), lixo(p.id, a)); a.append(d); return a;
};
/* chamada curta, na página inicial */
const chamada = p => { const li = cria('li'), a = cria('a'), d = cria('div'), i = cria('img'); a.href = 'blog.html#' + p.id; i.src = p.foto ? 'api/blog?foto=' + encodeURIComponent(p.id) : 'img/post-estreia.webp'; i.alt = ''; d.append(cria('b', '', p.titulo), cria('span', '', dia(p.quando))); a.append(i, d); li.append(a); return li; };
const carrega = async () => {
  const B = $('#posts'), L = $('#chamadas'); if (!B && !L) return;
  let r; try { r = await (await fetch('api/blog')).json(); } catch (e) { return; }
  if (!r || !r.ligado) return;
  for (const id of r.fora || []) { if (B) { const e = document.getElementById(id); e && e.remove(); } if (L) { const e = L.querySelector('a[href="blog.html#' + CSS.escape(id) + '"]'); e && e.closest('li').remove(); } }
  if (B) { for (const e of B.querySelectorAll('[data-novo]')) e.remove(); for (const p of [...r.posts].reverse()) { const a = artigo(p); a.dataset.novo = 1; B.prepend(a); } if (location.hash.length > 1) { const e = document.getElementById(decodeURIComponent(location.hash.slice(1))); e && e.scrollIntoView(); } }
  if (L) { for (const p of r.posts.slice(0, 3).reverse()) L.prepend(chamada(p)); while (L.children.length > 3) L.lastElementChild.remove(); }
};
if ($('#posts')) for (const e of document.querySelectorAll('#posts article')) e.querySelector('.corpo').append(lixo(e.id, e));
/* foto do blog: encolhe no aparelho antes de mandar */
const encolhe = f => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(f); i.onload = () => { const k = Math.min(1, 1200 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); let q = .84, s; do { s = c.toDataURL('image/jpeg', q); q -= .14; } while (s.length > 520000 && q > .2); s.length > 780000 ? no(new Error('A foto ficou grande demais.')) : ok(s); }; i.onerror = () => no(new Error('Essa foto não abriu.')); i.src = u; });
const F = $('#novo'); if (F) F.onsubmit = async e => {
  e.preventDefault(); const er = $('#novo .erro'), b = $('#novo .bt'); er.textContent = ''; b.disabled = true; const t0 = b.textContent; b.textContent = 'Publicando…';
  try { const f = F.foto.files[0]; await api({ acao: 'postar', titulo: F.titulo.value, texto: F.texto.value, foto: f ? await encolhe(f) : null }); F.reset(); await carrega(); $('#posts').scrollIntoView(); }
  catch (x) { er.textContent = x.message; } finally { b.disabled = false; b.textContent = t0; }
};
addEventListener('conta', () => { const c = window.CONTA; R.classList.toggle('dono', !!(c && c.eu && c.eu.dono)); });
carrega();
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
