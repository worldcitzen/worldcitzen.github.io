/* Conta do jogador: criar, entrar e continuar em qualquer aparelho.
   A senha nunca sai do navegador: ela vira uma chave (PBKDF2, 310 mil voltas) e o servidor ainda embaralha essa chave antes de guardar.
   O progresso vai como o mesmo código da cópia de segurança do jogo. Sem servidor de contas, nada disto aparece. */
(() => {
if (window.claude) return;
const $ = (t, a = {}, ...f) => { const e = document.createElement(t); for (const k in a) k === 'on' ? Object.entries(a.on).forEach(([n, g]) => e.addEventListener(n, g)) : k in e && k !== 'list' ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...f.filter(x => x != null)); return e; };
const LV = 'wc-conta-versao', LG = 'wc-conta-codigo';
const NOJOGO = !!document.getElementById('ligar'), sem = () => { document.documentElement.classList.add('conta-nao'); dispatchEvent(new Event('conta')); };
let API = '', eu = null, cx, bt, tm = 0, ocupado = false;
const chama = async (acao, d = {}, extra = {}) => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
  try {
    const r = await fetch(API, { method: 'POST', credentials: 'same-origin', signal: c.signal, headers: { 'content-type': 'application/json', 'x-world-citizen': '1' }, body: JSON.stringify({ acao, ...d }), ...extra });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.erro || 'O servidor não respondeu direito.'), { status: r.status });
    return j;
  } catch (e) { if (e.name === 'AbortError' || e instanceof TypeError) throw new Error('Sem conexão com o servidor. Tente de novo.'); throw e; } finally { clearTimeout(t); }
};
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), novo = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const chave = async (senha, sal) => { const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(senha.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('world-citizen|' + sal), iterations: 310000 }, k, 256)); };
/* código de recuperação: sem letras que se confundem */
const recu = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', u = crypto.getRandomValues(new Uint8Array(20)); return [...u].map((x, i) => (i && i % 5 === 0 ? '-' : '') + A[x % A.length]).join(''); };
const limpaR = t => t.toUpperCase().replace(/[^A-Z0-9]/g, '');
const FRACAS = /^(12345678\d*|password\d*|senha\d+|qwerty\w*|abc\d+|11111111\d*|00000000\d*|brasil\d*|flamengo\d*|corinthians\d*|iloveyou\d*|teamo\d*)$/i;
const confere = (s, u, e) => s.length < 8 ? 'A senha precisa de pelo menos 8 letras ou números.' : FRACAS.test(s) ? 'Essa senha é fácil demais de adivinhar.' : (u && s.toLowerCase().includes(u.toLowerCase())) || (e && s.toLowerCase() === e.toLowerCase()) ? 'A senha não pode ser o seu nome nem o seu e-mail.' : '';

const css = `
.wcc-b{display:inline-block;margin:12px auto 0;padding:9px 18px;border:3px solid #16204a;border-radius:999px;background:#fff;color:#16204a;font:900 15px/1.2 var(--corpo,"M PLUS Rounded 1c",system-ui,sans-serif);cursor:pointer}
.wcc-b:hover{background:#ffe98a}.wcc-b:focus-visible,.wcc button:focus-visible,.wcc input:focus-visible{outline:3px solid #2f8fe0;outline-offset:2px}
.wcc-f{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,12,44,.66);overflow:auto}
.wcc{position:relative;width:min(100%,400px);margin:auto;background:#fff;color:#16204a;border:5px solid #16204a;border-radius:18px;box-shadow:0 0 0 5px #fff,0 12px 34px rgba(0,0,0,.45);font:16px/1.4 "M PLUS Rounded 1c",system-ui,sans-serif;text-align:left}
.wcc h2{margin:0;padding:14px 54px 12px 18px;background:#e8321f;color:#fff;font:900 20px/1.15 "Dela Gothic One","M PLUS Rounded 1c",sans-serif;border-radius:12px 12px 0 0}
.wcc .x{position:absolute;right:10px;top:9px;width:36px;height:36px;border:0;border-radius:50%;background:#fff;color:#c8201c;font:900 22px/1 system-ui;cursor:pointer}
.wcc form,.wcc .c{padding:14px 18px 18px;display:grid;gap:11px}
.wcc label{display:grid;gap:4px;font-weight:800;font-size:14px}
.wcc input[type=email],.wcc input[type=text],.wcc input[type=password]{width:100%;box-sizing:border-box;padding:11px 12px;border:3px solid #c4cce0;border-radius:10px;background:#f7f9fe;color:#16204a;font:16px/1.2 system-ui,sans-serif}
.wcc input:focus{border-color:#2f7fe0;background:#fff}
.wcc .s{display:flex;gap:9px;align-items:flex-start;font-weight:600;font-size:13.5px;line-height:1.35}.wcc .s input{width:20px;height:20px;margin:0;flex:none;accent-color:#e8321f}
.wcc .p{padding:13px;border:0;border-radius:999px;background:linear-gradient(#ff8a70,#ee3a26 46%,#c5120f 54%,#ff5a2c);box-shadow:0 5px 12px rgba(120,10,10,.35),inset 0 2px 0 rgba(255,255,255,.65);text-shadow:0 1px 2px rgba(80,0,0,.55);color:#fff;font-family:inherit;font-weight:900;font-size:17px;line-height:1.1;cursor:pointer}.wcc .p[disabled]{opacity:.55;cursor:default}
.wcc .q{padding:10px;border:3px solid #16204a;border-radius:999px;background:#fff;color:#16204a;font-family:inherit;font-weight:800;font-size:15px;line-height:1.1;cursor:pointer}
.wcc .l{border:0;background:none;padding:2px;color:#1f5ad0;font-family:inherit;font-weight:700;font-size:14px;line-height:1.3;text-decoration:underline;cursor:pointer;justify-self:start}
.wcc .e{margin:0;padding:9px 12px;border-radius:9px;background:#ffe6e2;color:#8a1408;font-weight:700;font-size:14px}.wcc .e:empty{display:none}
.wcc .k{margin:0;padding:12px;border:3px dashed #e8a01f;border-radius:10px;background:#fff8de;font:800 18px/1.4 ui-monospace,Menlo,monospace;text-align:center;letter-spacing:.04em;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all}
.wcc p{margin:0}.wcc .d{font-size:13.5px;color:#4a5478}.wcc .d a{color:#1f5ad0}
@media(prefers-reduced-motion:no-preference){.wcc{animation:wcc .22s ease-out}@keyframes wcc{from{transform:translateY(12px) scale(.98);opacity:0}}}`;

let trava = () => false;
const fecha = () => { if (trava()) return; if (cx) { cx.remove(); cx = null; removeEventListener('keydown', esc, true); bt && bt.isConnected && bt.focus(); } };
const esc = e => { if (cx && e.key === 'Escape') { e.stopPropagation(); fecha(); } else if (cx) e.stopPropagation(); };
const janela = (tit, ...f) => {
  if (cx) cx.remove(); else addEventListener('keydown', esc, true);
  cx = $('div', { className: 'wcc-f', role: 'dialog', 'aria-modal': 'true', 'aria-label': tit }, $('div', { className: 'wcc' }, $('h2', {}, tit), $('button', { className: 'x', type: 'button', 'aria-label': 'Fechar', on: { click: fecha } }, '×'), ...f));
  for (const n of ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchstart', 'touchmove']) cx.addEventListener(n, e => e.stopPropagation(), { passive: true });
  document.body.append(cx); const i = cx.querySelector('input,.p'); i && i.focus({ preventScroll: true });
};
const campo = (t, a) => { const i = $('input', { required: true, ...a }); return [$('label', {}, t, i), i]; };
/* formulário com aviso de erro e botão que espera */
const form = (tit, txt, campos, faz, ...pe) => {
  const er = $('p', { className: 'e', role: 'alert' }), b = $('button', { className: 'p', type: 'submit' }, txt);
  const f = $('form', { noValidate: true, on: { submit: async e => { e.preventDefault(); if (ocupado) return; const r = f.querySelector(':invalid'); if (r) { er.textContent = r.validity.valueMissing ? 'Falta preencher um campo.' : r.type === 'email' ? 'Esse e-mail não parece certo.' : r.title || 'Confira os campos.'; r.focus(); return; } er.textContent = ''; ocupado = true; b.disabled = true; b.textContent = 'Um instante…'; try { await faz(); } catch (x) { er.textContent = x.message; } finally { ocupado = false; if (b.isConnected) { b.disabled = false; b.textContent = txt; } } } } }, ...campos, er, b, ...pe);
  janela(tit, f);
};
const liga = (t, g) => $('button', { className: 'l', type: 'button', on: { click: g } }, t);
const ver = (...L) => $('label', { className: 's' }, $('input', { type: 'checkbox', on: { change: e => L.forEach(i => i.type = e.target.checked ? 'text' : 'password') } }), 'Mostrar a senha');

const telaEntrar = () => {
  const [l1, u] = campo('E-mail ou nome de usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: false, maxLength: 120 }), [l2, s] = campo('Senha', { type: 'password', autocomplete: 'current-password', maxLength: 200 });
  form('Entrar na sua conta', 'Entrar', [l1, l2, ver(s)], async () => { const quem = u.value.trim().toLowerCase(), { sal } = await chama('sal', { quem }); eu = await chama('entrar', { quem, chave: await chave(s.value, sal) }); pinta(); await sincroniza(true); }, liga('Ainda não tenho conta', telaCriar), liga('Esqueci a senha', telaEsqueci));
};
const telaCriar = () => {
  const [l1, e] = campo('E-mail', { type: 'email', autocomplete: 'email', maxLength: 120 }), [l2, u] = campo('Nome de usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: false, pattern: '[A-Za-z0-9_.]{3,20}', title: 'O nome de usuário tem de 3 a 20 letras, números, ponto ou _', maxLength: 20 }), [l3, s] = campo('Senha (8 ou mais)', { type: 'password', autocomplete: 'new-password', maxLength: 200 }), [l4, s2] = campo('Repita a senha', { type: 'password', autocomplete: 'new-password', maxLength: 200 });
  const id = $('input', { type: 'checkbox', required: true }), ok = $('input', { type: 'checkbox', required: true });
  form('Criar conta', 'Criar conta', [l1, l2, l3, l4, ver(s, s2), $('label', { className: 's' }, id, 'Tenho 13 anos ou mais, ou meu responsável está criando a conta comigo.'), $('label', { className: 's' }, ok, $('span', {}, 'Li e aceito a ', $('a', { href: 'privacidade.html', target: '_blank', rel: 'noopener' }, 'privacidade'), ' e as ', $('a', { href: 'licenca.html', target: '_blank', rel: 'noopener' }, 'regras de uso'), '.'))], async () => {
    const f = confere(s.value, u.value.trim(), e.value.trim()); if (f) throw new Error(f); if (s.value !== s2.value) throw new Error('As duas senhas estão diferentes.');
    const sal = novo(16), rsal = novo(16), cod = recu(); eu = await chama('criar', { email: e.value.trim().toLowerCase(), usuario: u.value.trim(), sal, chave: await chave(s.value, sal), rsal, rec: await chave(limpaR(cod), rsal) }); pinta(); await envia(true).catch(() => 0); telaCodigo(cod, 'Conta criada!');
  }, liga('Já tenho conta', telaEntrar));
};
const telaCodigo = (cod, tit) => janela(tit, $('div', { className: 'c' }, $('p', {}, 'Guarde este código. Ele é o único jeito de voltar se você esquecer a senha, porque o jogo não manda e-mail:'), $('p', { className: 'k' }, cod), $('button', { className: 'q', type: 'button', on: { click: async ev => { try { await navigator.clipboard.writeText(cod); ev.target.textContent = 'Copiado!'; } catch (x) { ev.target.textContent = 'Segure o dedo no código para copiar'; } } } }, 'Copiar código'), $('button', { className: 'p', type: 'button', on: { click: fecha } }, NOJOGO ? 'Já guardei, vamos jogar' : 'Já guardei')));
const telaEsqueci = () => {
  const [l1, u] = campo('E-mail ou nome de usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: false }), [l2, c] = campo('Código de recuperação', { type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false }), [l3, s] = campo('Senha nova (8 ou mais)', { type: 'password', autocomplete: 'new-password', maxLength: 200 });
  form('Trocar a senha com o código', 'Trocar a senha', [l1, l2, l3, ver(s)], async () => { const f = confere(s.value, '', ''); if (f) throw new Error(f); const quem = u.value.trim().toLowerCase(), { rsal } = await chama('sal', { quem }), sal = novo(16), rs2 = novo(16), cod = recu(); eu = await chama('recuperar', { quem, rec: await chave(limpaR(c.value), rsal), sal, chave: await chave(s.value, sal), rsal2: rs2, rec2: await chave(limpaR(cod), rs2) }); pinta(); telaCodigo(cod, 'Senha trocada. O código também mudou!'); }, liga('Voltar', telaEntrar));
};
const telaConta = () => janela('Olá, ' + eu.usuario + '!', $('div', { className: 'c' },
  $('p', { className: 'd' }, 'Seu progresso é guardado na conta sozinho enquanto você joga.'),
  !NOJOGO ? $('button', { className: 'p', type: 'button', on: { click: () => { location.href = 'jogar.html'; } } }, 'Jogar') : $('button', { className: 'p', type: 'button', on: { click: async e => { e.target.disabled = true; try { await envia(true); e.target.textContent = 'Guardado!'; } catch (x) { e.target.textContent = x.message; } } } }, 'Guardar agora'),
  $('button', { className: 'q', type: 'button', on: { click: telaTrocar } }, 'Trocar a senha'),
  $('button', { className: 'q', type: 'button', on: { click: async () => { await envia().catch(() => 0); await chama('sair').catch(() => 0); eu = null; pinta(); fecha(); } } }, 'Sair da conta'),
  liga('Apagar a minha conta', telaApagar)));
const telaTrocar = () => { const [l1, a] = campo('Senha atual', { type: 'password', autocomplete: 'current-password' }), [l2, s] = campo('Senha nova (8 ou mais)', { type: 'password', autocomplete: 'new-password' }); form('Trocar a senha', 'Trocar', [$('input', { type: 'text', autocomplete: 'username', value: eu.usuario, hidden: true, readOnly: true }), l1, l2, ver(a, s)], async () => { const f = confere(s.value, eu.usuario, ''); if (f) throw new Error(f); const { sal } = await chama('sal', { quem: eu.usuario.toLowerCase() }), n = novo(16); await chama('trocar', { chave: await chave(a.value, sal), sal2: n, chave2: await chave(s.value, n) }); janela('Senha trocada', $('div', { className: 'c' }, $('p', {}, 'Pronto. Os outros aparelhos vão pedir a senha nova.'), $('button', { className: 'p', type: 'button', on: { click: fecha } }, 'Certo'))); }, liga('Voltar', telaConta)); };
const telaApagar = () => { const [l1, s] = campo('Sua senha, para confirmar', { type: 'password', autocomplete: 'current-password' }); form('Apagar a conta', 'Apagar para sempre', [$('p', {}, 'Isto apaga o e-mail, o usuário, a senha e o progresso guardado na conta. Não dá para desfazer. O jogo deste aparelho continua aqui.'), l1], async () => { const { sal } = await chama('sal', { quem: eu.usuario.toLowerCase() }); await chama('apagar', { chave: await chave(s.value, sal) }); eu = null; localStorage.removeItem(LV); localStorage.removeItem(LG); pinta(); janela('Conta apagada', $('div', { className: 'c' }, $('p', {}, 'Tudo o que era da conta foi apagado do servidor.'), $('button', { className: 'p', type: 'button', on: { click: fecha } }, 'Certo'))); }, liga('Voltar', telaConta)); };

/* ---------- progresso ---------- */
/* só conta como jogo deste aparelho o que já existia antes de abrir, ou o que foi jogado agora */
const tinha = !!localStorage.getItem('plantao-terra-1'), PT = () => window.PART_ || null, guardou = () => !!localStorage.getItem('plantao-terra-1'), temJogo = () => tinha || !!(window.JOGO && !JOGO.E.titulo);
let ultimo = '';
const envia = async forca => { const P = PT(); if (window.__z || !eu || !P || !guardou()) return; const cod = await P.codigo(); if (!forca && cod === ultimo) return; let r; try { r = await chama('salvar', { jogo: cod, base: +localStorage.getItem(LV) || 0, forca: !!forca }); } catch (e) { if (e.status === 409 && !cx) sincroniza(false).catch(() => 0); throw e; } ultimo = cod; localStorage.setItem(LV, r.quando); localStorage.setItem(LG, eu.usuario); };
const usa = async d => { const P = PT(), o = await P.abre(d.jogo); localStorage.setItem(LV, d.quando); localStorage.setItem(LG, eu.usuario); P.poe(o); };
const dia = t => new Date(t).toLocaleString('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
/* ao entrar: se a conta tem um jogo mais novo, pergunta qual continuar */
const sincroniza = async pergunta => {
  if (!NOJOGO) { if (pergunta) telaConta(); return; } /* nas outras páginas não há jogo aberto: o progresso entra quando a pessoa for jogar */
  const d = await chama('carregar'), meu = +localStorage.getItem(LV) || 0, mesmo = localStorage.getItem(LG) === eu.usuario;
  if (!d.jogo) { await envia(true).catch(() => 0); if (pergunta) telaConta(); return; }
  if (mesmo && d.quando <= meu) { if (pergunta) telaConta(); return; }
  if (!temJogo()) return usa(d);
  janela('Qual jogo continuar?', $('div', { className: 'c' }, $('p', {}, 'A conta tem um jogo guardado em ' + dia(d.quando) + '. Este aparelho também tem um jogo.'), $('button', { className: 'p', type: 'button', on: { click: () => usa(d).catch(() => alert('O jogo guardado não abriu.')) } }, 'Continuar o da conta'), $('button', { className: 'q', type: 'button', on: { click: async () => { await envia(true).catch(() => 0); fecha(); } } }, 'Ficar com o deste aparelho'), $('p', { className: 'd' }, 'O jogo que você não escolher é substituído.')));
};
const pinta = () => { document.documentElement.classList.toggle('conta-sim', !!eu); for (const e of document.querySelectorAll('[data-conta=nome]')) e.textContent = eu ? eu.usuario : ''; dispatchEvent(new Event('conta')); if (bt) bt.textContent = eu ? 'Olá, ' + eu.usuario : 'Entrar ou criar conta'; };
const abre = () => eu ? telaConta() : telaEntrar();
const cha0 = chama; /* quem acabou de entrar pergunta de novo se é o dono do blog */
addEventListener('conta', async () => { if (eu && eu.dono === undefined && API) { const e = eu; e.dono = false; try { const r = await cha0('eu'); if (eu === e) { e.dono = !!r.dono; dispatchEvent(new Event('conta')); } } catch (x) {} } });
(async () => {
  if (!window.isSecureContext || !crypto.subtle || window.CONTA_FALHOU) return sem();
  for (const u of [window.CONTAS_WEB, 'api/conta', 'conta.php'].filter(Boolean)) try { const r = await fetch(u + (u.includes('?') ? '&' : '?') + 'ping=1', { credentials: 'same-origin' }); if (r.ok && (await r.json()).contas) { API = u; break; } } catch (e) {}
  if (!API) return local();
  document.head.append($('style', {}, css));
  try { const r = await chama('eu'); eu = r.usuario ? r : null; } catch (e) {}
  document.documentElement.classList.add('conta-tem');
  for (const e of document.querySelectorAll('[data-conta=criar]')) e.addEventListener('click', x => { x.preventDefault(); eu ? telaConta() : telaCriar(); });
  for (const e of document.querySelectorAll('[data-conta=entrar]')) e.addEventListener('click', x => { x.preventDefault(); abre(); });
  if (!NOJOGO) { window.CONTA = { abre, criar: telaCriar, get eu() { return eu; } }; pinta(); if (new URLSearchParams(location.search).has('criar') && !eu) telaCriar(); return; }
  const poe = () => { const l = document.getElementById('ligar'); if (!l) return; bt = $('button', { className: 'wcc-b', type: 'button', id: 'conta', on: { click: abre } }); l.after($('br'), bt); pinta(); }; poe();
  window.CONTA = { abre, get eu() { return eu; }, envia };
  const espera = setInterval(() => { if (PT()) { clearInterval(espera); if (eu) sincroniza(false).catch(() => 0); } }, 400);
  setInterval(() => { if (eu && !document.hidden && Date.now() - tm > 60000) { tm = Date.now(); envia().catch(e => { if (e.status === 401) { eu = null; pinta(); } }); } }, 5000);
  document.addEventListener('visibilitychange', () => { if (document.hidden && eu) envia().catch(() => 0); });
})();
/* ---------- sem servidor de contas: a conta fica neste aparelho e é obrigatória para jogar ---------- */
function local() {
  if (!NOJOGO) return sem();
  const le = () => { try { return JSON.parse(localStorage.getItem('wcl-contas')) || {}; } catch (e) { return {}; } }, poe = c => localStorage.setItem('wcl-contas', JSON.stringify(c));
  const ligar = document.getElementById('ligar'); let preso = false;
  document.head.append($('style', {}, css + '.wcc-preso .x{display:none}'));
  trava = () => preso;
  const tela = f => { f(); if (preso) cx.classList.add('wcc-preso'); };
  const aviso = 'A conta e o progresso ficam guardados neste aparelho, neste navegador.';
  /* entra: se o progresso que está no aparelho é de outra conta, recarrega para trocar */
  const entra = u => { const dono = localStorage.getItem('wcl-dono'); localStorage.setItem('wcl-ativa', u); if (dono && dono !== u) { localStorage.setItem('wcl-pendente', u); location.reload(); return; } localStorage.setItem('wcl-dono', u); pronto(u); };
  const pronto = u => { eu = { usuario: u }; preso = false; ligar.disabled = false; fecha(); if (bt) bt.textContent = 'Olá, ' + u; };
  const nomes = () => { const [l, i] = campo('Nome de usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: false, pattern: '[A-Za-z0-9_.]{3,20}', title: 'O nome tem de 3 a 20 letras, números, ponto ou _', maxLength: 20 }); return [l, i, () => i.value.trim().toLowerCase()]; };
  const senha = (t, a) => campo(t, { type: 'password', autocomplete: a, maxLength: 200 });
  const nova = (s, s2, u) => { const f = confere(s.value, u, ''); if (f) throw new Error(f); if (s.value !== s2.value) throw new Error('As duas senhas estão diferentes.'); };
  const guardaConta = async (c, u, s) => { const sal = novo(16), rsal = novo(16), cod = recu(); c[u] = { sal, chave: await chave(s, sal), rsal, rec: await chave(limpaR(cod), rsal) }; poe(c); return cod; };
  const codigo = (cod, u) => { preso = false; janela('Guarde este código', $('div', { className: 'c' }, $('p', {}, 'É o único jeito de voltar se você esquecer a senha:'), $('p', { className: 'k' }, cod), $('button', { className: 'p', type: 'button', on: { click: () => entra(u) } }, 'Já guardei, vamos jogar'))); cx.classList.add('wcc-preso'); preso = true; };
  const criar = () => tela(() => { const [l1, i, u] = nomes(), [l2, s] = senha('Senha (8 ou mais)', 'new-password'), [l3, s2] = senha('Repita a senha', 'new-password');
    form('Criar conta para jogar', 'Criar conta', [$('p', { className: 'd' }, aviso), l1, l2, l3, ver(s, s2)], async () => { const c = le(); if (c[u()]) throw new Error('Esse nome já existe neste aparelho.'); nova(s, s2, u()); codigo(await guardaConta(c, u(), s.value), u()); }, liga('Já tenho conta', entrar)); });
  const entrar = () => tela(() => { const [l1, i, u] = nomes(), [l2, s] = senha('Senha', 'current-password');
    form('Entrar para jogar', 'Entrar', [l1, l2, ver(s)], async () => { const a = le()[u()]; if (!a || a.chave !== await chave(s.value, a.sal)) throw new Error('Nome ou senha errados.'); entra(u()); }, liga('Criar uma conta', criar), liga('Esqueci a senha', esqueci)); });
  const esqueci = () => tela(() => { const [l1, i, u] = nomes(), [l2, k] = campo('Código de recuperação', { type: 'text', autocomplete: 'off', autocapitalize: 'characters' }), [l3, s] = senha('Senha nova (8 ou mais)', 'new-password'), [l4, s2] = senha('Repita a senha', 'new-password');
    form('Trocar a senha', 'Trocar', [l1, l2, l3, l4, ver(s, s2)], async () => { const c = le(), a = c[u()]; if (!a || a.rec !== await chave(limpaR(k.value), a.rsal)) throw new Error('Nome ou código errados.'); nova(s, s2, u()); codigo(await guardaConta(c, u(), s.value), u()); }, liga('Voltar', entrar)); });
  const minha = () => janela('Olá, ' + eu.usuario + '!', $('div', { className: 'c' }, $('p', { className: 'd' }, aviso + ' Para levar a outro aparelho, use a cópia de segurança no celular do jogo, em Enviar.'),
    $('button', { className: 'p', type: 'button', on: { click: fecha } }, 'Continuar'),
    $('button', { className: 'q', type: 'button', on: { click: () => { localStorage.removeItem('wcl-ativa'); location.reload(); } } }, 'Sair da conta')));
  bt = $('button', { className: 'wcc-b', type: 'button', id: 'conta', on: { click: () => eu ? minha() : entrar() } }, 'Entrar ou criar conta'); ligar.after($('br'), bt);
  window.CONTA = { abre: () => eu ? minha() : entrar(), get eu() { return eu; } };
  const ativa = localStorage.getItem('wcl-ativa');
  if (ativa && le()[ativa]) return entra(ativa);
  ligar.disabled = true; preso = true; Object.keys(le()).length ? entrar() : criar();
}
})();
