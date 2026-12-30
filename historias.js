/* Histórias da cidade: moradores de verdade vivem capítulos que o jogador pode acompanhar; e os anjos da família que protegem os seus.
   Momentos leves e pesados, como na vida. Sem violência, sem cena de morte: o que fica é quem cuida de quem. */
(() => {
const T3=window.THREE,um=a=>a[Math.random()*a.length|0];
let J=null,cena_=null,t=22,anjoT=110,vez=0,anjo=null,card=null;
/* f: [quem (0 ou 1), fala]; a: o que cada um faz; m: música */
const H=[
 {id:'cinza',nome:'Dias cinzas',elenco:['adulto','adulto'],cap:[
  {t:'A janela fechada',n:'{0} anda sem vontade de nada. A louça espera, o telefone toca, e tudo parece longe.',f:[[0,'Não é tristeza de um motivo só. É um peso.'],[1,'Não precisa explicar. Eu fico aqui um pouco.']],a:['sentarChao','pensar'],e:['triste','timido'],m:'chuva'},
  {t:'Sopa',n:'{1} não chegou com conselho. Chegou com uma sopa e duas colheres.',f:[[1,'Comer junto conta como plano do dia.'],[0,'Três colheres. Hoje foi o que deu.'],[1,'Três é ótimo. Amanhã eu volto.']],a:['comer','comer'],e:['neutro','sorriso'],m:'chuva'},
  {t:'Pedir ajuda',n:'{0} marcou uma consulta com quem estuda essas coisas. {1} foi junto até a porta.',f:[[0,'Tenho vergonha.'],[1,'Dente dói, a gente vai ao dentista. Alma também tem consultório.'],[0,'Tá. Eu entro.']],a:['pensar','abracar'],e:['timido','sorriso'],m:'casa'},
  {t:'Uma fresta',n:'Nem todo dia é bom. Mas hoje {0} abriu a janela sem ninguém pedir.',f:[[0,'O céu está bonito, você viu?'],[1,'Vi. E vi você vendo.'],[0,'Ainda tem dia difícil. Só que agora eu não passo sozinho por ele.']],a:['acenar','comemorar'],e:['feliz','emocionado'],m:'manha'}]},
 {id:'porta',nome:'A cadeira vazia',elenco:['crianca','adulto'],cap:[
  {t:'Quem foi embora',n:'{0} guarda um lugar na mesa para alguém que foi morar longe e parou de ligar.',f:[[0,'Será que foi porque eu fiz bagunça?'],[1,'Não. Gente grande ir embora nunca é culpa de criança.']],a:['sentarChao','sentarChao'],e:['triste','timido'],m:'chuva'},
  {t:'Raiva também cabe',n:'Hoje {0} chutou a cadeira. {1} não brigou: arrastou a outra e sentou perto.',f:[[0,'Eu nem queria mais mesmo!'],[1,'Pode querer e não querer. Os dois cabem aqui.']],a:['protestar','parado'],e:['bravo','sorriso'],m:'chuva'},
  {t:'Quem ficou',n:'Teve reunião na escola. {1} chegou cedo e sentou na primeira fila.',f:[[0,'Você veio!'],[1,'Vim. E venho na próxima. Pode conferir.'],[0,'Então essa cadeira pode ser sua.']],a:['pular','abracar'],e:['feliz','emocionado'],m:'casa'}]},
 {id:'quartinho',nome:'O sapatinho',elenco:['adulto','adulto'],cap:[
  {t:'O quarto quieto',n:'{0} e {1} perderam a filha pequena. A casa ficou grande demais.',f:[[0,'Eu ainda acordo para ver se ela se cobriu.'],[1,'Eu também. Achei que era só eu.']],a:['parado','abracar'],e:['chorando','triste'],m:'chuva'},
  {t:'Cada um de um jeito',n:'{0} quer falar dela o tempo todo. {1} lava o mesmo copo três vezes.',f:[[0,'Parece que você esqueceu.'],[1,'Esqueci nada. Se eu parar, desmorono.'],[0,'Então desmorona aqui, que eu seguro.']],a:['pensar','abracar'],e:['triste','chorando'],m:'chuva'},
  {t:'Um pé de jabuticaba',n:'No dia em que ela faria anos, os dois plantaram uma muda.',f:[[0,'Vai demorar a dar fruta.'],[1,'A gente espera junto.'],[0,'Parabéns, meu amor.']],a:['rezar','rezar'],e:['emocionado','emocionado'],m:'casa'},
  {t:'Rir de novo',n:'Lembraram do dia em que ela calçou os dois sapatos nas mãos. E riram, sem culpa.',f:[[1,'Ela ia rir da gente chorando de tanto rir.'],[0,'A saudade ficou. Só que agora ela faz companhia.']],a:['comemorar','dancar'],e:['gargalhada','feliz'],m:'manha'}]},
 {id:'violeta',nome:'A violeta da janela',elenco:['idosa','crianca'],cap:[
  {t:'A violeta',n:'{0} ficou só depois de quarenta anos de casamento. Sobrou uma violeta que só o outro sabia cuidar.',f:[[0,'Ela está murchando. Eu não sei quanto de água.'],[1,'Minha professora disse: água embaixo, nunca na folha.']],a:['pensar','investigar'],e:['triste','sorriso'],m:'chuva'},
  {t:'A receita',n:'No caderno havia um bolo escrito com a letra de quem se foi.',f:[[1,'O que é uma pitada?'],[0,'É o que ele pegava com dois dedos e fazia graça.'],[1,'Então faz a graça junto.']],a:['pensar','comer'],e:['emocionado','feliz'],m:'casa'},
  {t:'Flor',n:'A violeta abriu uma flor. {0} contou primeiro para a foto, depois para {1}.',f:[[0,'Olha, meu velho. Deu certo.'],[1,'Ele viu. Aposto um bolo.']],a:['comemorar','pular'],e:['emocionado','gargalhada'],m:'manha'}]},
 {id:'emprego',nome:'Primeiro crachá',elenco:['adulto','idosa'],cap:[
  {t:'O currículo',n:'{0} nunca trabalhou fora. O currículo tem três linhas e uma é o nome.',f:[[0,'Experiência: sobreviver a domingo.'],[1,'Ponha que você cuidou da sua avó. Isso é serviço pesado.']],a:['pensar','conversar'],e:['timido','ironico'],m:'casa'},
  {t:'O não',n:'Veio o terceiro não. {0} quis desistir e jogou a gravata no sofá.',f:[[0,'Todo mundo sabe o que está fazendo, menos eu.'],[1,'Ninguém sabe, criatura. A gente vai fingindo até aprender.']],a:['sentarChao','parado'],e:['triste','sorriso'],m:'chuva'},
  {t:'O crachá',n:'Contrataram. O crachá veio com o nome escrito errado e {0} amou assim mesmo.',f:[[0,'Começo segunda!'],[1,'Leve marmita. E não case com o trabalho.']],a:['comemorar','abracar'],e:['feliz','emocionado'],m:'manha'}]},
 {id:'bolo',nome:'A Guerra do Bolo',elenco:['idosa','adulto'],cap:[
  {t:'A acusação',n:'{0} jura que {1} copiou a receita de fubá. A rua se divide.',f:[[0,'Essa erva-doce é minha!'],[1,'A erva-doce é da natureza!']],a:['discutir','discutir'],e:['furioso','surpreso'],m:null},
  {t:'A prova',n:'Os dois assaram ao mesmo tempo. O forno de {1} soltou fumaça com formato de pombo.',f:[[1,'É um efeito proposital.'],[0,'É um bolo pedindo socorro.']],a:['pensar','gargalhada'],e:['envergonhado','gargalhada'],m:null},
  {t:'A paz',n:'Descobriu-se que as duas receitas vieram da mesma vizinha, anos atrás.',f:[[0,'Então somos herdeiros do mesmo fubá.'],[1,'Praticamente parentes. Me passa um pedaço.']],a:['abracar','comer'],e:['gargalhada','feliz'],m:'manha'}]}];
/* ---------- quem vive cada história nesta cidade ---------- */
const guarda=()=>{const n=J.E.novos=J.E.novos||{},c=n.hist=n.hist||{};return c[J.E.cid]=c[J.E.cid]||{};};
const serve=(m,p)=>{const v=m.v;if(v.jog||v.liga||v.circo||m.fant||m.bebe()||/Ronald/.test(m.nome))return false;return p==='idosa'?!!v.idosa:p==='crianca'?v.idade==='crianca':v.idade==='adulto'&&!v.idosa;};
const livre=m=>m&&J.gente.includes(m)&&m.g.visible&&!m.reag&&!m.conv&&!m.assentado&&!m.dormindo&&m.b.anim!=='dormir'&&!m.cens;
const elenco=(h,s)=>{if(s.e){const a=s.e.map(n=>J.gente.find(m=>m.nome===n));if(a.every(livre))return a;return null;}
  const usados=new Set(Object.values(guarda()).flatMap(x=>x.e||[])),a=[];for(const p of h.elenco){const c=J.gente.filter(m=>serve(m,p)&&livre(m)&&!a.includes(m)).sort((x,y)=>usados.has(x.nome)-usados.has(y.nome));if(!c.length)return null;a.push(c[0]);}return a;};
const texto=(s,n)=>s.replace(/\{(\d)\}/g,(_,i)=>n[i]||'alguém');
/* ---------- o cartaz do capítulo ---------- */
const some=()=>{if(card){card.remove();card=null;}};
const mostra=window.HIST_CARTAZ=(titulo,sub,corpo,ver)=>{some();card=document.createElement('div');card.style.cssText='position:fixed;left:50%;bottom:104px;transform:translateX(-50%);width:min(86vw,420px);z-index:40;padding:12px 16px;box-sizing:border-box;border-radius:22px;background:linear-gradient(160deg,#fff 0%,#fff2f8 55%,#ffd9ea 100%);color:#3a2440;box-shadow:inset 0 2px 0 #fff,0 2px 0 #f0b9d2,0 4px 0 #e6a3c2,0 6px 0 #d98db2,0 8px 0 #c977a0,0 22px 28px rgba(40,8,30,.45);transform-origin:50% 100%;font:15px/1.4 Trebuchet MS,sans-serif;text-align:center';
  const el=(tag,tx,css)=>{const e=document.createElement(tag);e.textContent=tx;e.style.cssText=css;card.append(e);return e;};el('div',sub,'font-size:12px;letter-spacing:.06em;color:#a0527a');el('div',titulo,'font-size:19px;font-weight:700;margin:2px 0 4px');el('div',corpo,'');
  const bt=(tx,f)=>{const b=el('button',tx,'margin:8px 5px 0;padding:7px 18px;border:0;border-radius:20px;background:#ff5a9e;color:#fff;font:700 14px Trebuchet MS,sans-serif');b.style.background='linear-gradient(#ff86bb,#f0358a)';b.style.boxShadow='inset 0 2px 0 rgba(255,255,255,.5),0 5px 0 #a8175c,0 9px 10px rgba(0,0,0,.28)';b.style.marginBottom='6px';b.onpointerdown=()=>b.style.transform='translateY(4px)';b.onpointerup=b.onpointerleave=()=>b.style.transform='';b.onclick=f;};if(ver)bt('Ver de perto',ver);bt('Fechar',some);document.body.append(card);/* entra em 3D e fica boiando */const P3=(x,y,d)=>`translateX(-50%) perspective(700px) rotateX(${x}deg) rotateY(${y}deg) translateY(${d}px)`;card.style.transform=P3(13,0,0);if(card.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){card.animate([{transform:P3(70,0,60),opacity:0},{transform:P3(13,0,0),opacity:1}],{duration:550,easing:'cubic-bezier(.2,1.5,.4,1)'});card.animate([{transform:P3(13,0,0)},{transform:P3(8,-4,-4)},{transform:P3(13,0,0)}],{duration:3200,delay:550,iterations:Infinity});}const c=card;setTimeout(()=>{if(card===c)some();},14000);};
/* ---------- a cena ---------- */
const solta=C=>{for(const m of C.a)if(J.gente.includes(m)){m.reag=false;m.desc='';}};
const comeca=()=>{const g=guarda();for(let k=0;k<H.length;k++){const h=H[(vez+k)%H.length],s=g[h.id]||{c:0};if(s.c>=h.cap.length)continue;const a=elenco(h,s);if(!a)continue;vez=(vez+k+1)%H.length;s.e=a.map(m=>m.nome);g[h.id]=s;const cap=h.cap[s.c],[m,o]=a;
  for(const x of a){x.soltar();x.cam=null;x.plano=[];x.reag=true;x.desc='vivendo uma história: '+h.nome;}
  cena_={h,s,cap,a,i:-1,t:9,chegou:false,vida:70};const p=m.g.position;o.andarAte(p.x+.85,p.z+.05,()=>{if(cena_&&cena_.a[1]===o)cena_.chegou=true;});return true;}return false;};
const passoCena=dt=>{const C=cena_,[m,o]=C.a;C.vida-=dt;if(C.vida<0||!C.a.every(x=>J.gente.includes(x))){solta(C);cena_=null;window.TRILHA&&TRILHA.para();return;}
  C.t-=dt;if(C.i<0){if(!C.chegou&&C.t>0)return;C.i=0;C.t=3.6;m.virar(o.g.position);o.virar(m.g.position);C.a.forEach((x,i)=>x.fazer(C.cap.a[i],60,C.cap.e[i]));const n=C.a.map(x=>x.nome),p=m.g.position.clone();if(C.cap.m&&window.TRILHA)TRILHA.toca(C.cap.m,6+C.cap.f.length*5);
    mostra(C.cap.t,C.h.nome.toUpperCase()+' · capítulo '+(C.s.c+1)+' de '+C.h.cap.length,texto(C.cap.n,n),()=>{J.olha(p);some();});return;}
  if(C.t>0)return;const f=C.cap.f[C.i];if(f){const q=C.a[f[0]];J.balao(q,texto(f[1],C.a.map(x=>x.nome)),4.4);q.b.falar&&q.b.falar(2);C.i++;C.t=4.8;return;}
  C.s.c++;const acabou=C.s.c>=C.h.cap.length;solta(C);for(const x of C.a)x.fazer('parado',2,'sorriso');if(acabou){const c=m.g.position;J.simbolo&&J.simbolo(m,'♥','#ff5a9e');mostra('Tudo passa',C.h.nome.toUpperCase()+' · fim','O que foi pesado ficou mais leve, porque teve gente por perto. Se o seu dia estiver assim, você também não precisa carregar só.');}J.salvar&&J.salvar();cena_=null;};
/* ---------- anjos da família ---------- */
const NOMES={f:['Lúcia','Dulce','Iracema','Nair','Zilá','Cida'],m:['Nestor','Osvaldo','Benedito','Juca','Aurélio','Tião']};
const semente=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const parente=m=>{const k=semente(m.nome),g=k%2?'f':'m';return{g,nome:(g==='f'?'Vovó ':'Vovô ')+NOMES[g][k%6]};};
const chamaAnjo=(m,perigo)=>{if(anjo||!window.FANTASMA||!window.Boneco&&!J.Boneco)return false;const P=parente(m),base=J.gente.find(q=>q!==m&&q.v.genero===P.g&&q.v.idade==='adulto'&&!q.v.liga&&!q.v.jog&&!q.fant&&!q.v.pcd&&!q.v.circo);if(!base)return false;
  const v={...base.v,nome:P.nome,idosa:true,cabeloCor:'#e4e0ee',liga:null,chapeu:null,env:null,topo:base.v.topo,top:{...base.v.top,cor:'#fff6e8'},base:{...base.v.base,cor:'#fdf4ff'}};
  const b=new (window.Boneco||J.Boneco)(v);J.CIDADE.grupo.add(b.raiz);FANTASMA.veste(b,'anjo');
  m.soltar();m.cam=null;m.conv=null;m.plano=[];m.reag=true;m.desc=perigo==='rua'?'distraído na beira da rua':'sem ver o vaso caindo';
  const x=m.g.position.x,z=m.g.position.z;anjo={m,b,perigo,t:0,x,z,nome:P.nome,fase:0,carro:null,vaso:null,g:J.CIDADE.grupo};
  if(perigo==='rua'){anjo.z1=-2.0;m.g.rotation.y=Math.PI;m.fazer('celular',20,'neutro');const c=window.TRANSITO&&TRANSITO.v.find(c=>!c.amb&&!c.pol&&!c.fuga&&Math.abs(c.g.position.z+2)<.8);if(c){c.g.position.x=x-c.d*11;anjo.carro=c;}}
  else{const g=new T3.Group(),vaso=new T3.Mesh(new T3.CylinderGeometry(.16,.11,.24,16),new T3.MeshStandardMaterial({color:'#c8623a',roughness:.7})),planta=new T3.Mesh(new T3.SphereGeometry(.15,12,10),new T3.MeshStandardMaterial({color:'#4f9a3f',roughness:.8}));planta.position.y=.18;g.add(vaso,planta);g.position.set(x,4.6,z);J.CIDADE.grupo.add(g);anjo.vaso=g;m.fazer('celular',20,'neutro');}
  J.olha(m.g.position);return true;};
const fimAnjo=()=>{const A=anjo;if(!A)return;anjo=null;A.b.raiz.parent&&A.b.raiz.parent.remove(A.b.raiz);if(A.vaso&&A.vaso.parent)A.vaso.parent.remove(A.vaso);if(J.gente.includes(A.m)){A.m.reag=false;A.m.desc='';}};
const passoAnjo=dt=>{const A=anjo,{m,b}=A;A.t+=dt;if(A.g!==J.CIDADE.grupo||!J.gente.includes(m))return fimAnjo();const T=A.t,p=m.g.position,c=A.carro;
  /* passo distraído para a rua */if(A.perigo==='rua'&&T<2.6)p.z=A.z+(A.z1-A.z)*Math.min(1,T/2.6);
  if(c&&T<2.6){c.v=Math.max(c.v,4);}if(c&&T>=2.6&&T<8){c.v=0;c.pane=Math.max(c.pane||0,.5);}
  if(A.vaso){const v=A.vaso;if(T<3.4){v.position.y=Math.max(1.75,4.6-T*T*.34);v.rotation.z=T*1.4;}else{v.position.y=Math.max(.12,v.position.y-dt*5);}}
  const chega=Math.max(0,Math.min(1,(T-1.4)/1.2)),bx=p.x+.62,bz=A.perigo==='rua'?p.z+.55:p.z+.05;b.raiz.position.set(bx,(1-chega)*2.6+.06+Math.sin(T*2.2)*.03,bz);b.raiz.visible=T>1.4&&T<10.5;b.raiz.rotation.y=-.35;b.animar('anjo');b.atualizar(dt,false);FANTASMA.anjoAnda(b,T,dt,T>1.5,T>2);
  if(A.fase===0&&T>2.6){A.fase=1;J.aviso('UM ANJO PROTEGEU '+m.nome.toUpperCase()+'!');J.balao(m,um(['Senti alguém me puxar pela mão…','Que cheiro de café da casa da minha infância…']),3.6);if(window.TRILHA)TRILHA.toca('casa',11);if(A.perigo==='rua'){A.z0=p.z;}else{A.x0=p.x;}}
  if(A.fase>=1&&T<3.6){const k=Math.min(1,(T-2.6)/.6);if(A.perigo==='rua')p.z=A.z0+(A.z-A.z0)*k;else p.x=A.x0-.85*k;}
  if(A.fase===1&&T>5){A.fase=2;m.virar(b.raiz.position);m.fazer('rezar',4,'emocionado');J.balao({g:b.raiz,b,v:b.v,nome:A.nome,id:-7,cens:0},A.perigo==='rua'?'Olha para os dois lados, meu bem. Eu estou sempre aqui.':'Cuidado com a cabecinha. Continuo de olho em você.',4);}
  if(A.fase===2&&T>8){A.fase=3;J.balao(m,A.nome+'? …Obrigado.',3.4);J.simbolo&&J.simbolo(m,'♥','#ffb21f');}
  if(T>10.5){J.E.n_protecao=(J.E.n_protecao||0)+1;fimAnjo();}};
window.HIST={H,liga(j){J=j;window.TRILHA&&TRILHA.liga(j);},guarda,comeca,anjo:chamaAnjo,cena:()=>cena_,
 passo(dt){dt=dt>0?dt:0;if(!J||J.E.titulo||J.E.mundo||J.E.cid==='a51'){if(cena_){solta(cena_);cena_=null;some();}fimAnjo();return;}
  if(anjo)return passoAnjo(dt);if(cena_)return passoCena(dt);if(J.ocupado())return;
  if((anjoT-=dt)<=0){anjoT=170+Math.random()*140;const rua=J.E.lug==='bairro',c=J.gente.filter(m=>livre(m)&&!m.bebe()&&!m.v.liga&&!m.v.jog&&!m.v.pcd&&(rua?m.g.position.z>-.9&&m.g.position.z<1.4&&Math.abs(m.g.position.x-J.cam().position.x)<9:true));if(c.length&&(rua||/casas|natureza/.test(J.E.lug)))chamaAnjo(um(c),rua?'rua':'vaso');else anjoT=20;return;}
  if((t-=dt)<=0){t=comeca()?55+Math.random()*30:8;}}};
/* ---------- no celular: acompanhar as histórias ---------- */
const PAGS=window.PAGINAS=window.PAGINAS||{};
PAGS.historias={nome:'Histórias',ico:'<path d="M4 7c5-2 9-1 12 2 3-3 7-4 12-2v18c-5-2-9-1-12 2-3-3-7-4-12-2z"/><path d="M16 9v18"/>',
 abre(LCD){const{el,tit,item}=window.UI,g=guarda();LCD.append(tit('Histórias daqui'));LCD.append(el('p','dica','Os capítulos acontecem na rua e nas casas, aos poucos. Momentos leves e pesados, e tudo passa.'));
  for(const h of H){const s=g[h.id];if(!s||!s.c){LCD.append(el('p','dica',h.nome+' · ainda vai começar'));continue;}const n=s.e||[];LCD.append(el('b','',h.nome+' · '+n.join(' e ')+' · '+s.c+'/'+h.cap.length));
   h.cap.slice(0,s.c).forEach(c=>{const d=el('div','cab'),x=el('div');x.append(el('b','',c.t),el('p','',texto(c.n,n)));for(const f of c.f)x.append(el('i','',(n[f[0]]||'')+': '+texto(f[1],n)+' '));d.append(x);LCD.append(d);});
   if(s.c>=h.cap.length)LCD.append(item('Viver esta história de novo',()=>{delete g[h.id];J.salvar();LCD.textContent='';PAGS.historias.abre(LCD);}));}}};
})();
