/* Aula de zumba no calçadão: professora num palco, turma fixa, moradores que entram na aula e música original feita na hora (nada gravado) */
(() => {
const T3=THREE,S=Math.sin,PI=Math.PI,um=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a),PAGS=window.PAGINAS=window.PAGINAS||{};
const ZX=9,ZZ=-11.7,BPM=126;let J=null,g=null,turma=[],base=null,tc=8,tf=3,mudo=false,som=null,vaga=[];
const mat=(c,o={})=>new T3.MeshStandardMaterial({color:c,roughness:.55,...o});
const bloco=(w,h,d,r,m)=>{const s=new T3.Shape(),x=w/2-r,z=d/2-r;s.absarc(x,z,r,0,PI/2);s.absarc(-x,z,r,PI/2,PI);s.absarc(-x,-z,r,PI,PI*1.5);s.absarc(x,-z,r,PI*1.5,PI*2);const e=new T3.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:3,curveSegments:8});e.rotateX(-PI/2);const M=new T3.Mesh(e,m);M.receiveShadow=true;return M;};
const placa=()=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d'),d=x.createLinearGradient(0,0,512,128);d.addColorStop(0,'#ff4f9a');d.addColorStop(.55,'#ff8a3c');d.addColorStop(1,'#ffd23c');x.fillStyle=d;x.beginPath();x.roundRect(4,4,504,120,56);x.fill();x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.textAlign='center';x.textBaseline='middle';x.font='bold italic 62px Georgia,serif';x.fillStyle='#7a1650';x.fillText('ZUMBA!',260,70);x.fillStyle='#fff';x.fillText('ZUMBA!',256,65);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t;};
const cenario=G=>{const piso=bloco(5.6,.05,3.6,.6,mat('#7ad0d8',{roughness:.8}));piso.position.set(0,.01,.25);G.add(piso);const miolo=bloco(4.9,.02,2.9,.5,mat('#c8f0ec',{roughness:.8}));miolo.position.set(0,.085,.25);G.add(miolo);
 const palco=bloco(1.5,.56,.9,.3,mat('#ff6aa8',{roughness:.4}));palco.position.set(0,.05,-1.25);G.add(palco);
 for(const s of[-1,1]){const cx=new T3.Group();cx.position.set(s*2.35,.06,-1.25);cx.rotation.y=-s*.35;const k=bloco(.52,.9,.4,.1,mat('#3a2a48',{roughness:.35}));cx.add(k);for(const[y,r]of[[.3,.17],[.68,.09]]){const aro=new T3.Mesh(new T3.TorusGeometry(r,.025,8,22),mat('#d8d0e0',{metalness:.7,roughness:.25}));aro.position.set(0,y,.26);const cone=new T3.Mesh(new T3.SphereGeometry(r*.85,16,10,0,PI*2,0,PI/2),mat('#1c1428'));cone.rotation.x=PI/2;cone.scale.y=.35;cone.position.set(0,y,.25);cx.add(aro,cone);}G.add(cx);
  const poste=new T3.Mesh(new T3.CylinderGeometry(.035,.045,2.85,10),mat('#f4eef8',{metalness:.5,roughness:.3}));poste.position.set(s*1.25,1.42,-1.75);G.add(poste);}
 const f=new T3.Mesh(new T3.PlaneGeometry(2.7,.68),new T3.MeshBasicMaterial({map:placa(),transparent:true,toneMapped:false}));f.position.set(0,2.95,-1.7);G.add(f);};
const roupa=(o,f,cor,c2,extra)=>({...o,idade:'adulto',...(f?{topo:'top_curto'}:{}),baixo:'calca',top:{tipo:'liso',cor},base:{tipo:'liso',cor:c2},sapato:'#f4f4fa',chapeu:null,env:null,liga:null,mochila:null,acess:[],extra:[],acessorio:null,rua:false,down:false,nan:false,...extra});
const monta=()=>{const C=J.CIDADE;g=C.grupo;base=null;turma=[];vaga=[];if(window.LOD)LOD.extra=[];if(!g||J.E.lug!=='bairro'||J.E.cid==='a51'||!window.Boneco)return;
 const A=J.gente.filter(m=>m.v.idade==='adulto'&&!m.v.idosa&&!m.v.pcd&&!m.v.liga&&!m.v.jog&&!m.v.circo&&!m.fant),F=A.filter(m=>m.v.genero==='f'),M=A.filter(m=>m.v.genero==='m');if(!F.length)return;
 base=new T3.Group();base.position.set(ZX,0,ZZ);g.add(base);cenario(base);
 const lista=[['Profa. Dandara',F[0].v,true,'#ff2f86','#3a1650',0,-1.25,.64,1.14],['Bia',F[1%F.length].v,true,'#ffd23c','#2f5fb0',-1.6,.3,.10,1],['Rui',(M[0]||F[2%F.length]).v,!M[0],'#38c8a0','#24243c',-.85,1.05,.10,1],['Lia',F[2%F.length].v,true,'#8a5cf0','#ff6aa8',1.35,.55,.10,1]];
 lista.forEach(([nome,o,f,c1,c2,x,z,y,e],i)=>{const v=roupa(o,f,c1,c2,{nome,cabelo:i?o.cabelo:'rabo'});const b=new Boneco(v);b.raiz.position.set(ZX+x,y,ZZ+z);b.raiz.scale.multiplyScalar(e);g.add(b.raiz);b.animar('zumba');b.expressao&&b.expressao(i===2?'sorriso':'gargalhada');const d={b,v,nome,g:b.raiz,x:ZX+x,y};turma.push(d);});
 if(window.LOD)LOD.extra=turma;vaga=[[-2.4,1.45],[-1.5,1.95],[1.05,1.8],[2.4,1.35]].map(([x,z])=>({x:ZX+x,z:ZZ+z,m:null}));};
const diz=(d,tx,t=3)=>J.balao({g:d.g,b:d.b,v:d.v,nome:d.nome,id:9041,cens:0},tx,t,'fala');
const GRITOS=['Um, dois, três e gira!','Mais quadril, minha gente!','Palminha lá em cima!','Não para, não para!','Errou o passo? Inventa outro!','Bebe água e volta!','Joelho alto, sorriso maior!'];
/* ---------- música original: bumbo, conga, chocalho, baixo e marimba, tudo sintetizado ---------- */
const Hz=m=>440*Math.pow(2,(m-69)/12),BX=[45,45,52,45,41,41,48,41,43,43,50,43,40,44,47,44],ML=[69,0,72,76,0,74,72,0,69,0,72,77,0,76,72,0,71,0,74,79,0,77,74,0,76,0,74,71,0,68,71,0];
const bate=(a,dest,t,f0,f1,d,v,tipo='sine')=>{const o=a.createOscillator(),k=a.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.7);k.gain.setValueAtTime(.0001,t);k.gain.exponentialRampToValueAtTime(v,t+.006);k.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(k).connect(dest);o.start(t);o.stop(t+d+.02);};
const chia=(a,dest,t,v,d)=>{if(!som.r){const b=a.createBuffer(1,a.sampleRate*.2,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;som.r=b;}const s=a.createBufferSource(),f=a.createBiquadFilter(),k=a.createGain();s.buffer=som.r;f.type='highpass';f.frequency.value=6500;k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(k).connect(dest);s.start(t);s.stop(t+d+.02);};
/* um passo é uma colcheia; 32 por volta */
const passoMus=(a,d,n,t)=>{const i=n%32,m=i%8;if(i%2===0)bate(a,d,t,150,45,.22,.9);if(m===3||m===6||m===7)bate(a,d,t,m===7?290:220,m===7?260:190,.13,.34);chia(a,d,t,i%2?.14:.06,.05);if(m===0||m===3||m===4||m===6)bate(a,d,t,Hz(BX[(i>>2)%16]),Hz(BX[(i>>2)%16])*.99,.24,.42,'triangle');const q=ML[i];if(q){bate(a,d,t,Hz(q),Hz(q),.34,.2);bate(a,d,t,Hz(q+12),Hz(q+12),.12,.07);}};
const calaSom=()=>{if(!som)return;const s=som;som=null;try{const a=J.ac();s.g.gain.setTargetAtTime(0,a.currentTime,.12);setTimeout(()=>s.g.disconnect(),700);}catch(e){}};
const toca=vol=>{const a=J.ac&&J.ac();if(!a||a.state==='suspended'||!J.E.som||mudo||vol<=0){calaSom();return;}if(!som){const k=a.createGain();k.gain.value=0;k.connect(a.destination);som={g:k,n:0,t:a.currentTime+.08};}som.g.gain.setTargetAtTime(vol,a.currentTime,.3);const dt=30/BPM;if(som.t<a.currentTime)som.t=a.currentTime+.05;while(som.t<a.currentTime+.3){passoMus(a,som.g,som.n++,som.t);som.t+=dt;}};
window.ZUMBA={liga(j){J=j;},lugar:()=>base&&base.position,turma:()=>turma,
 passo(dt){dt=dt>0?dt:0;if(!J)return;if(J.E.titulo||J.E.mundo){calaSom();return;}if(J.CIDADE.grupo!==g){calaSom();monta();}if(!base)return;
  const c=J.cam().position,d=Math.hypot(c.x-ZX,(c.z-ZZ)*.35),perto=d<20;for(const t of turma)t.g.visible=perto;if(!perto){calaSom();return;}
  toca(.16*Math.max(0,Math.min(1,(15-d)/8)));
  const b=performance.now()/1000*BPM/60,parte=(b/8|0)%4,lado=parte===0?S(b*PI/2)*.2:0;for(const t of turma){t.b.atualizar(dt,false);t.g.position.x=t.x+lado;t.g.rotation.y=parte===3&&(b%8)>6?((b%8)-6)*PI:0;}
  if((tf-=dt)<=0){tf=rnd(5,9);const p=turma[0];if(d<14){diz(p,um(GRITOS),2.6);p.b.falar&&p.b.falar(1.4);}}
  for(const v of vaga){const m=v.m;if(!m)continue;if((v.t-=dt)<=0||!J.gente.includes(m)){m.reag=false;v.m=null;continue;}m.reag=true;m.conv=null;
   if(v.la){if(m.b.anim!=='zumba'&&!m.cam)m.fazer('zumba',v.t,'gargalhada');}else if(Math.hypot(m.g.position.x-v.x,m.g.position.z-v.z)<1){v.la=true;v.t=28;m.cam=null;m.fim=null;m.acao=null;m.virar({x:v.x,y:0,z:v.z+9});m.fazer('zumba',28,'gargalhada');if(Math.random()<.5)J.balao(m,um(['Também quero!','Hoje eu suo!','Espera, já peguei o passo!','Minha coluna que lute.']),2.6,'fala');}
   else if(!m.cam||Math.hypot(m.cam[m.cam.length-1][0]-v.x,m.cam[m.cam.length-1][1]-v.z)>1.2){m.acao=null;m.andarAte(v.x,v.z);}}
  if((tc-=dt)<=0){tc=rnd(7,13);chama();}},
 chama(){return chama();}};
function chama(){if(!base)return false;const v=um(vaga.filter(v=>!v.m));if(!v)return false;const L=J.gente.filter(m=>m.adulto()&&!m.v.jog&&!m.v.liga&&!m.reag&&!m.conv&&!m.assentado&&!m.cens&&!m.fant&&!m.dormindo&&m.g.visible&&!vaga.some(q=>q.m===m)&&m.g.position.distanceTo(base.position)<30);if(!L.length)return false;const m=um(L);v.m=m;v.la=false;v.t=45;m.reag=true;m.conv=null;m.acao=null;m.andarAte(v.x,v.z);return true;}
PAGS.zumba={nome:'Zumba',ico:'<circle cx="18" cy="7" r="3"/><path d="M17 11l-4 7 5 4-2 7M13 18l-6-2M17 11l7 3 3-6M18 22l6 6"/>',
 abre(LCD){const{el,tit,item}=window.UI;LCD.append(tit('♪ Aula de Zumba'),el('p','dica','No calçadão da praia, o dia todo. A música toca quando você chega perto.'));
  if(!base){LCD.append(el('p','','A aula acontece no bairro. Volte para lá!'));return;}
  LCD.append(item('Ir até a aula',()=>{window.UI.fecha();setTimeout(()=>J.olha(base.position),350);}),item('Chamar alguém para dançar',()=>{const ok=chama();window.UI.fecha();setTimeout(()=>{J.olha(base.position);J.aviso(ok?'Vem gente para a aula!':'A turma está cheia agora');},350);}),item(mudo?'Ligar a música da aula':'Desligar a música da aula',()=>{mudo=!mudo;window.UI.fecha();}));}};
})();
