/* O iPad tem um limite de memória para telas de pintura; quando passa, as novas saem vazias (olho preto, roupa preta). Aqui as telas são devolvidas assim que deixam de fazer falta */
(()=>{
const T3=THREE,T=window.TELAS={};
/* a imagem já está na placa de vídeo: a tela grande vira uma miniatura (serve para quem só lê cores e se a placa pedir de novo) */
T.enxuga=(t,w=128,h=64)=>{const antes=t.onUpdate;t.onUpdate=()=>{t.onUpdate=antes||null;if(window.TELAS_OFF)return;const c=t.image;if(!c||!c.getContext||c.width<=w)return;const m=document.createElement('canvas');m.width=w;m.height=h;const q=m.getContext('2d',{willReadFrequently:true});try{q.drawImage(c,0,0,w,h);}catch(e){return;}t.image=m;c.width=c.height=0;};return t;};
/* quem vai embora leva a sua tela junto */
T.propria=t=>{t.dispose=()=>{T3.Texture.prototype.dispose.call(t);const c=t.image;if(c&&c.getContext)c.width=c.height=0;};return t;};
/* uma tela só, reservada na abertura do jogo, para pintar coisas pequenas e tirar cópia dos pontos */
const mesa={};T.mesa=n=>{if(mesa[n])return mesa[n];const c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d',{willReadFrequently:true});if(q)q.fillRect(0,0,1,1);return mesa[n]=q;};T.mesa(320);
/* pelo, pálpebra e boca de quem já foi embora: depois de cada viagem, o que ninguém na cidade nova está usando é devolvido (se voltar, é pintado de novo) */
const GU=[];T.guarda=(o,r,f)=>GU.push([o,r,f]);
T.faxina=cena=>{const S=new Set();cena.traverse(o=>{if(o.material)for(const m of[].concat(o.material))S.add(m);});let n=0;for(const[o,r,f]of GU)for(const k in o){const m=o[k];if(!m||!m.isMaterial||!r.test(k)||S.has(m))continue;delete o[k];n++;for(const q of['map','bumpMap','alphaMap','emissiveMap'])if(m[q]&&m[q].isTexture&&!GU.some(([a,b])=>{for(const j in a)if(a[j]&&a[j].isMaterial&&a[j][q]===m[q])return true;return false;}))T3.Texture.prototype.dispose.call(m[q]);T3.Material.prototype.dispose.call(m);f&&f(k);}return n;};
/* a placa de vídeo foi tomada pelo sistema e voltou: recomeça com tudo no lugar */
T.vigia=(cv,salva)=>cv.addEventListener('webglcontextrestored',()=>{try{salva();}catch(e){}location.reload();});
})();
