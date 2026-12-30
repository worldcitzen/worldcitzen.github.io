/* aviso 3D de alguém na porta: só para a casa do jogador */
(() => {
  let cx = null, t = 0;
  const css = `#pui{position:fixed;left:0;right:0;bottom:calc(128px + env(safe-area-inset-bottom));display:flex;justify-content:center;perspective:700px;z-index:30;pointer-events:none;padding:0 14px}
#pui .c{pointer-events:auto;display:flex;gap:14px;align-items:center;max-width:390px;width:100%;box-sizing:border-box;padding:14px 16px 16px;border-radius:22px;background:linear-gradient(160deg,#fff 0%,#eef2ff 60%,#d6ddf5 100%);color:#16204a;
 box-shadow:inset 0 2px 0 #fff,0 2px 0 #b9c2e4,0 4px 0 #a9b2d8,0 6px 0 #98a2ca,0 8px 0 #8791bb,0 22px 28px rgba(10,14,40,.45);transform:rotateX(14deg);transform-style:preserve-3d;animation:pui-e .55s cubic-bezier(.2,1.5,.4,1) both,pui-f 3s ease-in-out .55s infinite}
#pui .v{width:52px;height:74px;flex:none;position:relative;transform-style:preserve-3d;border-radius:6px;background:linear-gradient(#ffe9a8,#ffc94a);box-shadow:0 0 0 5px #8a4a2a,0 0 0 7px #5c2f18,0 9px 12px rgba(0,0,0,.35)}
#pui .f{position:absolute;inset:0;border-radius:4px;transform-origin:left center;background:linear-gradient(90deg,#d9534a,#f0746a 55%,#c23f38);box-shadow:inset 0 0 0 4px rgba(255,255,255,.18),inset 0 -26px 0 -18px rgba(0,0,0,.2);animation:pui-p 1.6s ease-in-out infinite}
#pui .f:after{content:"";position:absolute;right:6px;top:36px;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd21f 45%,#a87400)}
#pui .d{flex:1;min-width:0;transform:translateZ(22px)}#pui b{display:block;font-size:17px;line-height:1.2;margin-bottom:10px}
#pui button{font:700 15px/1 inherit;font-family:inherit;border:0;border-radius:14px;padding:12px 16px 11px;margin-right:8px;color:#fff;cursor:pointer;background:linear-gradient(#ff7a62,#e8321f);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 5px 0 #9c1a10,0 9px 10px rgba(0,0,0,.3);touch-action:manipulation}
#pui button.n{background:linear-gradient(#8fa0d8,#54649c);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 5px 0 #333f68,0 9px 10px rgba(0,0,0,.3)}
#pui button:active{transform:translateY(4px);box-shadow:0 1px 0 #333,0 3px 5px rgba(0,0,0,.3)}
@keyframes pui-e{from{opacity:0;transform:translateY(60px) rotateX(70deg) scale(.8)}to{opacity:1;transform:rotateX(14deg)}}
@keyframes pui-f{50%{transform:rotateX(9deg) rotateY(-4deg) translateY(-4px)}}
@keyframes pui-p{0%,100%{transform:perspective(220px) rotateY(0)}50%{transform:perspective(220px) rotateY(-38deg)}}
@media (prefers-reduced-motion:reduce){#pui .c,#pui .f{animation:none}}`;
  const fecha = () => { clearTimeout(t); if (cx) cx.remove(); cx = null; };
  window.PORTA_UI = (nome, sim, nao) => {
    if (cx) return false;
    if (!document.getElementById('pui-css')) { const s = document.createElement('style'); s.id = 'pui-css'; s.textContent = css; document.head.append(s); }
    cx = document.createElement('div'); cx.id = 'pui'; cx.setAttribute('role', 'alertdialog'); cx.setAttribute('aria-label', 'Alguém na porta');
    cx.innerHTML = '<div class="c"><div class="v" aria-hidden="true"><div class="f"></div></div><div class="d"><b></b><button type="button">Abrir a porta</button><button type="button" class="n">Agora não</button></div></div>';
    cx.querySelector('b').textContent = nome + ' está na sua porta!';
    const [a, n] = cx.querySelectorAll('button');
    a.onclick = () => { fecha(); sim(); }; n.onclick = () => { fecha(); nao(); };
    document.body.append(cx); t = setTimeout(() => { fecha(); nao(); }, 12000); return true;
  };
})();
