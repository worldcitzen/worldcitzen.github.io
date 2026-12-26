/* Cabeça própria: cada morador tem jeito, memória e assunto seus. Nenhuma fala e nenhum pensamento se repete:
   o que já foi dito na cidade é lembrado, e a repetição vira frase nova, montada com o que aquele morador está vivendo.
   Quando o cérebro neural local (rede.js, GPT pequeno treinado para o jogo) está pronto, ele também inventa pensamentos. Tudo no aparelho, sem API e sem limite. */
(() => {
const um=a=>a[Math.random()*a.length|0];
const MAX=1800,ditas=new Set(),fila=[];
try{for(const k of JSON.parse(localStorage.getItem('wc_ditas')||'[]')){ditas.add(k);fila.push(k);}}catch(e){}
const chave=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
let sujo=0;
const lembra=k=>{ditas.add(k);fila.push(k);if(fila.length>MAX)ditas.delete(fila.shift());if(!sujo){sujo=1;setTimeout(()=>{sujo=0;try{localStorage.setItem('wc_ditas',JSON.stringify(fila));}catch(e){}},8000);}};
const resumo=k=>{let h=2166136261;for(const c of k)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(36);};
/* jeito de abrir a frase, por temperamento */
const ABRE={conspirador:['Escuta baixinho:','Não espalha, mas','Anotei no mural:','Coincidência? Não:','Olhando para os lados:'],fofoqueira:['Menina…','Nem te conto:','Ouvi dizer que','Fontes seguras:','Segura essa:'],dramatica:['Ai de mim,','Que cena!','Meu coração avisa:','Anotem para o meu filme:','Sem condições:'],cetica:['Duvido, mas','Em tese,','Sendo realista:','Provem, mas','Pelas minhas contas,'],ansiosa:['Calma, calma:','Será que','Ai, peraí…','Antes que eu esqueça:','Respirando fundo:'],teimoso:['Eu já disse:','Pode anotar:','Não mudo de ideia:','Como eu falava,','Insisto:'],sentimental:['Sabe o que eu sinto?','Que saudade…','Com carinho:','Me deu um aperto:','Lembrando da infância,'],otimista:['Olha que bom:','Hoje vai!','Pelo lado bom,','Que sorte:','Aposto que dá certo:'],obediente:['Como mandaram,','Seguindo a lista:','Se puder, claro:','Com licença,','Direitinho:'],corajoso:['Sem medo:','Deixa comigo:','Vou falar na lata:','De peito aberto:','Bora:']};
const GERAL=['Olha,','Então,','Ah,','Sabe,','Ó,','Pois é,','Vem cá:','Escuta essa:','Engraçado,','Pensando aqui:'];
const hora=E=>{const h=((6+E.t*24)%24)|0;return h<5?'de madrugada':h<12?'hoje de manhã':h<18?'hoje à tarde':'hoje à noite';};
const COISA=['o cheiro de pão','aquela música do rádio','o pombo de ontem','a conta de luz','meu chinelo sumido','o bolo da vizinha','a novela de ontem','meu primeiro celular','a fila do mercado','um sonho com um polvo','o sorvete de milho','a senha que eu esqueci','a foto que saiu tremida','o ventilador barulhento','um toque polifônico','a meia sem par'];
const LUG={bairro:'neste bairro',praia:'nesta praia',casas:'nesta rua',natureza:'aqui no mato',templo:'aqui no templo',shopping:'no shopping',escola:'na escola',mercado:'no mercado',hospital:'no hospital',ronalds:'no Ronald\'s',cinema:'no cinema',circo:'no circo',cassino:'no cassino',heroica:'na sede da Liga'};
let J=null;
const perto=m=>{if(!J)return null;const p=m.g.position,L=J.gente.filter(o=>o!==m&&o.g.visible&&o.nome&&o.g.position.distanceTo(p)<6);return L.length?um(L).nome:null;};
/* rabinhos montados com o que está acontecendo com ESTE morador */
const rabos=m=>{const E=J.E,q=perto(m),l=LUG[E.lug]||'por aqui',c=um(COISA),L=[`E não paro de pensar n${/^(a|o) /.test(c)?c:'isso: '+c}.`,`Ainda mais ${hora(E)}.`,`Pelo menos ${l}.`,`Isso me lembra ${c}.`,`Depois eu resolvo ${c}.`,`Vou contar no meu blog Yogurte.`,`É o que ${m.nome.split(' ')[0]} acha.`,`Escreve aí: dia ${(E.dias||0)+1}.`,`Juro por ${c}.`,`E olha que eu nem falei d${c.startsWith('a ')?'a '+c.slice(2):c.startsWith('o ')?'o '+c.slice(2):c.startsWith('aquela')?c.replace('aquela','aquela'):'e '+c}.`];
 if(q)L.push(`Né, ${q}?`,`${q} que o diga.`,`Depois pergunta para ${q}.`,`Falei primeiro para ${q}.`);if(m.v.trab)L.push('Coisas do meu serviço.');return L;};
const PULA=/^[♪(…"\s]|^(ui|zz|toc|hmm|ah!|oh!)/i;
const U=window.UNICO={liga(j){J=j;},ja:t=>ditas.has(resumo(chave(t))),
 fala(m,tx,tipo){if(!J||!m.v||m.v.jog||m.bicho||!m.nome)return tx;tx=String(tx);if(tx.length<6||PULA.test(tx))return tx;
  /* pensamento novo saído do cérebro neural, se houver um pronto */
  if(tipo==='pensa'&&m.ideiaNova&&tx.length>14){const i=m.ideiaNova;m.ideiaNova=null;if(!ditas.has(resumo(chave(i))))tx=i;}
  let k=resumo(chave(tx));if(!ditas.has(k)){lembra(k);return tx;}
  const A=[...(ABRE[m.v.traco]||[]),...GERAL],base=/^[A-ZÀ-Ú][a-zà-ú]/.test(tx)&&!/^(Mulher|Homem|Dona|Seu|Ronald|Liga)/.test(tx)?tx.charAt(0).toLowerCase()+tx.slice(1):tx;
  for(let i=0;i<14;i++){const R=rabos(m),a=um(A),r=um(R),n=i<4?`${a} ${/[,:…]$/.test(a)||/^Será que$|^Duvido, mas$|que$/.test(a)?base:tx}`:i<10?`${tx.replace(/\s+$/,'')}${/[.!?…]$/.test(tx)?'':'.'} ${r}`:`${a} ${/[,:…]$/.test(a)?base:tx}${/[.!?…]$/.test(tx)?'':'.'} ${r}`;k=resumo(chave(n));if(!ditas.has(k)){lembra(k);return n;}}
  const n=`${tx} ${um(rabos(m))} ${um(rabos(m))}`;lembra(resumo(chave(n)));return n;},
 /* de vez em quando um morador por perto "matuta": o cérebro neural escreve um pensamento só dele */
 t:20,ocupada:false,
 passo(dt){dt=dt>0?dt:0;if(!J||(this.t-=dt)>0||this.ocupada)return;this.t=28;if(!window.REDE)return;if(!REDE.pronta){REDE.carrega();return;}
  const c=J.cam().position,L=J.gente.filter(m=>m.g.visible&&!m.ideiaNova&&!m.v.jog&&!m.bebe()&&m.g.position.distanceTo(c)<30);if(!L.length)return;const m=um(L),q=um(['No que você está pensando?','O que você quer fazer hoje?','Qual é o seu sonho?','O que você achou de hoje?','Do que você tem saudade?','O que você acha deste lugar?']);this.ocupada=true;
  REDE.fala(m,q,[],{n:1}).then(r=>{if(r&&r.t&&r.t.length>8)m.ideiaNova=r.t;},()=>{}).then(()=>this.ocupada=false);}};
})();
