/* Cérebro turbo (só no site, e só se o jogador ligar): um modelo de linguagem aberto que roda INTEIRO neste aparelho, pela placa de vídeo (WebGPU).
   Nada do que se escreve sai daqui e ninguém paga nada: o modelo é baixado uma vez, fica guardado no navegador e pensa aqui dentro.
   Qwen3.5 0.8B e Granite 4.0 350M (licença Apache 2.0), com Transformers.js (Apache 2.0). */
(() => {
const T=window.TURBO={est:'desligado',p:0,k:'',erro:''},CHT='wc-turbo';
T.MOD={forte:{id:'onnx-community/Qwen3.5-0.8B-Text-ONNX',mb:470,n:'Qwen3.5 0.8B',dt:'q4f16'},leve:{id:'onnx-community/granite-4.0-350m-ONNX-web',mb:350,n:'Granite 4.0 350M',dt:'q4f16'}};
const le=()=>{try{return JSON.parse(localStorage.getItem(CHT)||'{}');}catch(e){return{};}},poe=o=>{try{localStorage.setItem(CHT,JSON.stringify({...le(),...o}));}catch(e){}};
/* o aparelho aguenta? devolve '' ou o motivo */
T.pode=async()=>{if(window.claude&&claude.use)return'claude';if(!/^https?:/.test(location.protocol))return'arquivo';if(!navigator.gpu)return'gpu';try{const a=await navigator.gpu.requestAdapter({powerPreference:'high-performance'});if(!a)return'gpu';if(!a.features.has('shader-f16'))return'f16';}catch(e){return'gpu';}return'';};
T.PORQUE={claude:'Dentro do Claude a página não pode baixar o modelo. No seu site, pode.',arquivo:'Abra o jogo por um site (http), não pelo arquivo.',gpu:'Este navegador ainda não tem WebGPU. No iPad e no iPhone, precisa do iOS 26 ou mais novo; no computador, Chrome ou Edge.',f16:'A placa de vídeo deste aparelho não faz as contas que o modelo precisa.'};
let W=null,n=0,fila=new Map(),avisa=()=>{};T.ouvir=f=>{avisa=f;};
const fim=(e)=>{for(const f of fila.values())f(null);fila.clear();if(W){try{W.terminate();}catch(_){}W=null;}T.est=e?'erro':'desligado';T.erro=e||'';avisa();};
T.liga=async(k='forte')=>{const m=T.MOD[k];if(!m||T.est==='baixando'||T.est==='pronto'&&T.k===k)return;const q=await T.pode();if(q)return fim(T.PORQUE[q]);if(W)fim('');T.k=k;T.est='baixando';T.p=0;T.erro='';poe({k,tentando:1});avisa();
 try{W=new Worker(window.TURBO_TRAB||'turbo_trab.js',{type:'module'});}catch(e){return fim('O navegador não deixou abrir o cérebro.');}
 W.onerror=e=>{poe({tentando:0});fim('O cérebro não abriu ('+String(e.message||'sem internet').slice(0,90)+').');};
 W.onmessage=e=>{const d=e.data;if(d.k==='prog'){T.p=d.p;avisa();}else if(d.k==='pronto'){T.est='pronto';T.p=1;poe({k,tentando:0,on:1});avisa();}else if(d.k==='resp'){const f=fila.get(d.i);fila.delete(d.i);f&&f(d.t);}else if(d.k==='parte'){const f=fila.get('p'+d.i);f&&f(d.t);}else if(d.k==='erro'){if(d.i){const f=fila.get(d.i);fila.delete(d.i);f&&f(null);}else{poe({tentando:0,on:0});fim('Não coube ou não baixou: '+String(d.e).slice(0,110));}}};
 W.postMessage({k:'carrega',id:m.id,dt:m.dt,lib:window.TURBO_LIB});};
T.desliga=()=>{poe({on:0,tentando:0});fim('');};
/* se da última vez o aparelho caiu no meio, não insiste */
T.volta=()=>{const o=le();if(o.tentando){poe({tentando:0,on:0});T.erro='Da última vez o aparelho não aguentou o cérebro turbo, então ele ficou desligado.';return;}if(o.on)T.liga(o.k||'forte');};
const MAU=/\b(porra|caralho|puta|foder|foda-se|cacete|merda|buceta|cu\b|viad|estupr|suic[ií]d)/i;
/* o modelo às vezes fala demais: fica com o começo, inteiro e limpo */
const arruma=(t,nome,max)=>{t=String(t||'').replace(/<think>[\s\S]*?(<\/think>|$)/g,'').replace(/[*_#`]+/g,'').replace(/\s+/g,' ').trim();t=t.replace(new RegExp('^'+nome.replace(/[^\wÀ-ÿ ]/g,'.')+'\\s*:\\s*','i'),'').replace(/^(resposta|fala|personagem)\s*:\s*/i,'').replace(/^["“](.*)["”]$/,'$1').trim();const F=t.match(/[^.!?…]+[.!?…]+["”)]?/g);if(F){let r='';for(const f of F){if(r&&(r+f).length>max)break;r+=f;}t=r.trim();}if(t.length>max)t=t.slice(0,t.lastIndexOf(' ',max))+'…';return t;};
const manda=(msgs,max,espera,parte)=>new Promise(r=>{if(T.est!=='pronto'||!W)return r(null);const i=++n,z=setTimeout(()=>{fila.delete(i);fila.delete('p'+i);W&&W.postMessage({k:'para',i});r(null);},espera);if(parte)fila.set('p'+i,parte);fila.set(i,t=>{clearTimeout(z);fila.delete('p'+i);r(t);});W.postMessage({k:'fala',i,msgs,max});});
/* fala no papel do personagem, lendo o que a pesquisa trouxe. o: {ano,cidade,pais,lugar,traco,idade,trab,mem,ctx,sobre,hora} */
T.fala=async(m,tx,o={})=>{const v=m.v||{},F=(o.ctx||[]).filter(Boolean).slice(0,6).map(x=>'- '+String(x).slice(0,300)).join('\n');
 const S=`Você faz o papel de ${m.nome}, personagem de uma comédia sobre uma TV dos anos 2000. ${m.nome} ${v.idade==='crianca'?'é criança':v.idade==='idoso'?'é bem velhinho(a)':'é gente grande'}, tem jeito ${o.traco||'comum'}${v.trab?', trabalha como '+v.trab:''} e mora em ${o.cidade||'uma cidade pequena'}${o.pais?', '+o.pais:''}. O ano da história é ${o.ano||2003}.\nResponda sempre em português do Brasil, em uma ou duas frases curtas, com humor leve e o jeito do personagem. Responda de verdade ao que foi perguntado.${F?'\nUse estes fatos, sem inventar nada além deles:\n'+F:'\nSe não souber um fato, diga que não sabe. Não invente números, datas nem nomes.'}${o.sobre?'\nSobre quem pergunta: '+o.sobre+'.':''}\nNada de palavrão nem de assunto adulto. Se a pessoa parecer triste ou em perigo, seja gentil e sugira falar com alguém de confiança.`;
 const M=[{role:'system',content:S}];for(const u of(o.mem||[]).slice(-3))if(u&&u.q&&u.r)M.push({role:'user',content:u.q},{role:'assistant',content:u.r});M.push({role:'user',content:String(tx).slice(0,420)});
 const t=arruma(await manda(M,o.max||80,o.espera||26000,o.parte),m.nome,o.tam||230);return t&&t.length>2&&!MAU.test(t)&&!/como (uma )?(ia|intelig[êe]ncia artificial|modelo de linguagem)|as an ai/i.test(t)?t:null;};
/* resposta mais comprida, para a página de internet do celular */
T.explica=async(q,ctx,parte)=>arruma(await manda([{role:'system',content:'Você explica as coisas em português do Brasil, com clareza e em no máximo quatro frases.'+(ctx&&ctx.length?' Use só estes trechos:\n'+ctx.slice(0,8).map(x=>'- '+String(x).slice(0,340)).join('\n'):' Se não souber, diga que não sabe.')},{role:'user',content:String(q).slice(0,420)}],170,45000,parte),'x',700);
T._={arruma};
})();
