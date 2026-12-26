/* A Liga do Bem-Comum: uma liga inteira de heróis originais que moram na cidade (não são jogáveis).
   Traje: uma segunda pele lisa, de tecido, pintada no próprio corpo; capa que balança no vento pela placa de vídeo. */
(() => {
const T3=window.THREE,um=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a),PI=Math.PI;
/* [traje, detalhe, luva e bota, capa, máscara, símbolo] */
const L=[
 {k:'cafe',n:'Capitão Cafezinho',g:'m',c:['#5a3220','#f4d9a8','#c8862e'],capa:['#8a4a26','#f4d9a8'],masc:'#2a160c',simb:'☕',pers:'não dorme desde 1999 e acha ótimo',f:['Ninguém desanima no meu turno!','Passei um café. A cidade está salva.','Alguém pediu energia? Sem açúcar.','Meu superpoder é acordar os outros.']},
 {k:'trovoada',n:'Dona Trovoada',g:'f',c:['#3a1c78','#ffd92e','#ffd92e'],capa:['#ffd92e','#3a1c78'],masc:'#1c0c40',simb:'⚡',pers:'resolve tudo antes de a chuva chegar',f:['Recolham a roupa do varal!','Faísquei e cheguei.','Bateria do celular? Deixa comigo.','Quem jogou lixo no chão vai ouvir trovão.']},
 {k:'bolha',n:'Doutora Bolha',g:'f',c:['#0f7f98','#bff6ff','#e8fbff'],capa:null,masc:'#0a4a5c',simb:'◎',pers:'amortece quedas e dá banho em pombo',f:['Caiu? Caiu macio.','Tudo se resolve com espuma.','Respirem. Agora façam bolinha.','Este pombo precisava de um banho heroico.']},
 {k:'sombrinha',n:'Guarda-Chuva',g:'m',c:['#14204e','#e8323f','#e8323f'],capa:['#14204e','#e8323f'],masc:'#080c24',simb:'☂',pers:'protege de chuva, sol e conversa fiada',f:['Ninguém se molha perto de mim.','Previsão do tempo: eu.','Abriguem-se, lá vem fofoca forte.','Cubro qualquer um, sem perguntar o signo.']},
 {k:'aurora',n:'Aurora Boreal',g:'f',c:['#0e5a48','#ff7ac0','#9af5c8'],capa:['#ff7ac0','#2fd0a0'],masc:'#06261e',simb:'✦',pers:'acende a rua quando o poste apaga',f:['Luz para quem perdeu a chave!','Cheguei brilhando, desculpa.','Escuro aqui não.','Sorria: agora dá para ver.']}];
const fixa=m=>{m.dispose=()=>{};return m;},M={},TEMPO={value:0};
const simbolo=(s,cor,fundo)=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle=cor;q.beginPath();q.arc(64,64,58,0,7);q.fill();q.fillStyle=fundo;q.beginPath();q.arc(64,64,47,0,7);q.fill();q.fillStyle=cor;q.font='bold 66px serif';q.textAlign='center';q.textBaseline='middle';q.fillText(s,64,68);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t;};
/* o traje: cada pedaço do corpo é decidido pela posição na pose de repouso, por isso acompanha qualquer movimento sem serrilhar */
const traje=h=>M['t'+h.k]||(M['t'+h.k]=fixa((()=>{const m=new T3.MeshPhysicalMaterial({color:h.c[0],roughness:.5,clearcoat:.18,clearcoatRoughness:.4,sheen:.8,sheenRoughness:.45,sheenColor:new T3.Color(h.c[1]).multiplyScalar(.45),envMap:window.ENVM||null,envMapIntensity:.45});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{C2:{value:new T3.Color(h.c[1])},C3:{value:new T3.Color(h.c[2])},MK:{value:new T3.Color(h.masc)},SB:{value:simbolo(h.simb,h.c[1],h.c[0])}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>','vec3 transformed=position+normal*.0062;vR=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform vec3 C2,C3,MK;uniform sampler2D SB;')
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   float ax=abs(vR.x),mascara=0.;
   if(vR.y>.712&&ax<.24){vec2 o=vec2(ax-.052,vR.y-.858);bool faixa=vR.z>.062&&abs(vR.y-.860-ax*.12)<.034&&ax<.118;if(!faixa||length(o/vec2(.034,.026))<1.)discard;mascara=1.;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
   float aa=.004;
   float bota=1.-smoothstep(.135-aa,.135+aa,vR.y),luva=smoothstep(.285-aa,.285+aa,ax);
   float cinto=(1.-smoothstep(.014,.019,abs(vR.y-.505)))*(1.-smoothstep(.17,.19,ax));
   float lado=(1.-smoothstep(.006,.010,abs(ax-(.068+(vR.y-.6)*.22))))*step(.50,vR.y)*(1.-step(.69,vR.y));
   float vivo=max((1.-smoothstep(.004,.008,abs(vR.y-.145))),(1.-smoothstep(.004,.008,abs(ax-.278))));
   diffuseColor.rgb=mix(diffuseColor.rgb,C3,max(bota,luva));
   diffuseColor.rgb=mix(diffuseColor.rgb,C2,clamp(cinto+lado+vivo,0.,1.));
   vec2 su=vec2(vR.x/.115+.5,(vR.y-.615)/.115+.5);
   if(vR.z>.0&&su.x>0.&&su.x<1.&&su.y>0.&&su.y<1.){vec4 e=texture2D(SB,su);diffuseColor.rgb=mix(diffuseColor.rgb,e.rgb,e.a);}
   /* volume do corpo sob o pano: meio do peito e costuras um pouco mais fundos */
   float fundo=(1.-smoothstep(.0,.014,ax))*step(.50,vR.y)*(1.-step(.57,vR.y));
   float trama=sin(vR.x*1400.)*sin(vR.y*1400.)*sin(vR.z*1400.);
   diffuseColor.rgb*=1.-.16*fundo+.035*trama;
   if(mascara>.5)diffuseColor.rgb=MK;`);};
 m.customProgramCacheKey=()=>'liga';return m;})()));
/* a capa: um pano de muitas divisões; a ondulação cresce em direção à barra */
let GC=null;const capaG=()=>{if(GC)return GC;const g=new T3.PlaneGeometry(1,1,14,20),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const s=u.getX(i)-.5,v=1-u.getY(i),w=.17+v*.20;p.setXYZ(i,s*w,-v*.46,-.070-v*.035-Math.cos(s*PI*5)*.010*v+s*s*.10);}g.computeVertexNormals();g.dispose=()=>{};return GC=g;};
const capaM=h=>M['c'+h.k]||(M['c'+h.k]=[0,1].map(lado=>fixa((()=>{const m=new T3.MeshPhysicalMaterial({color:h.capa[lado],roughness:.5,sheen:1,sheenRoughness:.4,sheenColor:new T3.Color(h.capa[1-lado]).multiplyScalar(.5),side:lado?T3.FrontSide:T3.BackSide});
 m.onBeforeCompile=s=>{s.uniforms.TV=TEMPO;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float TV;').replace('#include <begin_vertex>','vec3 transformed=position;float v=1.-uv.y,w=v*v;vec3 pm=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;float f=TV*3.1+pm.x*1.7;transformed.z-=w*(.075+.050*sin(f+v*5.+uv.x*3.)+.022*sin(f*1.9+uv.x*11.+v*9.));transformed.x+=w*.030*sin(f*.8+v*4.);transformed.y+=w*.020*sin(f*1.3+uv.x*6.);');};
 m.customProgramCacheKey=()=>'capaliga';return m;})())));
const B=window.Boneco&&Boneco.prototype;
if(B){const ve=B.vestir,at=B.atualizar;
 const veste=function(){const h=L.find(x=>x.k===this.v.liga);if(!h||!this.mesh)return;const o=[],p=new T3.SkinnedMesh(this.mesh.geometry,traje(h));p.bindMode='attached';p.bind(this.mesh.skeleton,this.mesh.bindMatrix);p.frustumCulled=false;this.corpo.add(p);o.push(p);
  if(h.capa){const e=this.J[4][1]/.735,G=new T3.Group();for(const m of capaM(h)){const c=new T3.Mesh(capaG(),m);c.frustumCulled=false;G.add(c);}G.children[0].castShadow=true;G.position.set(0,(this.J[3][1]-this.J[2][1])-.012,0);G.scale.setScalar(e);this.ossos[2].add(G);o.push(G);}
  this.ligaT={o,p};};
 B.vestir=function(v){if(this.ligaT){this.ligaT.o.forEach(x=>x.parent&&x.parent.remove(x));this.ligaT=null;}ve.call(this,v);if(v&&v.liga&&this.cab)veste.call(this);};
 B.atualizar=function(dt,l){at.call(this,dt,l);const t=this.ligaT;if(!t){if(this.v.liga&&this.cab)veste.call(this);return;}if(t.p.geometry!==this.mesh.geometry)t.p.geometry=this.mesh.geometry;t.p.visible=this.mesh.visible;};}
/* ---------- a vida da Liga na rua ---------- */
let I=null,equipe=[],t=6,vez=0,reuniao=rnd(70,110),cid=null;
const ficha=(h)=>{const E=I.J.E;let v=null;try{const P=gerarGente(E.cid,'natureza').filter(x=>x.genero===h.g&&x.idade==='adulto'&&!x.pcd&&!x.conto&&!x.alien&&!x.ronal&&!x.down&&!x.nan&&x.oficio!=='caca'&&!(x.rosto&&(x.rosto.vit||x.rosto.cic||x.rosto.tat)));v=P[(semente(E.cid+h.k)()*P.length)|0];}catch(e){}if(!v)return null;v=JSON.parse(JSON.stringify(v));
 Object.assign(v,{nome:h.n,pers:h.pers,oficio:'heroi',liga:h.k,altura:1.07,acess:[],desenho:'',punho:0,topo:'top_longo',top:{tipo:'liso',cor:h.c[0],cor2:h.c[1]},baixo:'calca',base:{tipo:'liso',cor:h.c[0],cor2:h.c[0]},sapato:{tipo:'bota',cor:h.c[2],cor2:h.c[1]},mochila:undefined,flip:undefined});
 v.cabelo=h.g==='f'?um(['coque','chanel','curto']):'curto';if(v.rosto)v.rosto.barba=undefined;return v;};
const rua=()=>{const J=I.J,c=J.CA();for(let i=0;i<20;i++){const x=c.x+rnd(-12,12),z=rnd(-3,3.5);if(CIDADE.dentro&&CIDADE.dentro(x,z))continue;const k=J.livre(x,z);if(k>=0){const q=J.pos(k);if(!(CIDADE.dentro&&CIDADE.dentro(q[0],q[1])))return q;}}return null;};
const vivo=m=>I.J.gente.includes(m);
const entra=h=>{const J=I.J,v=ficha(h),q=rua();if(!v||!q)return null;const m=J.novo(v,{x:q[0],z:q[1]});m.visF=1;m.reag=true;m.pensar=()=>{};m.reagir=()=>{};m.g.visible=false;m.g.position.set(q[0],0,q[1]);const o={h,m,t:rnd(3,7),fica:rnd(50,90),ocupado:1};equipe.push(o);
 /* chega voando */const P=m.g.position.clone(),g=I.desce(m,P),roda=(dt)=>{const r=g.next(dt);if(r.done)o.ocupado=0;return r.done;};o.cena=roda;g.next();return o;};
const sai=o=>{o.ocupado=1;const g=I.sobe(o.m);g.next();o.cena=dt=>{const r=g.next(dt);if(r.done){const i=equipe.indexOf(o);if(i>=0)equipe.splice(i,1);}return r.done;};};
const age=o=>{const J=I.J,m=o.m;m.reag=true;const P=m.g.position,perto=J.gente.filter(q=>q!==m&&!q.v.liga&&!q.v.jog&&q.g.visible&&!q.reag&&q.g.position.distanceTo(P)<5&&!q.bebe()),r=Math.random();
 if(r<.30&&perto.length){const q=um(perto);m.virar(q.g.position);q.virar(P);m.fazer('conversar',3,'sorriso');J.balao(m,J.fala(m,um(['Precisa de ajuda, cidadão?','Tudo seguro por aí?','Perdeu alguma coisa? Eu acho.','Carrego suas compras?','Alguém te chateou hoje?'])),3);q.fazer('comemorar',2.5,'feliz');}
 else if(r<.50){m.fazer(um(['heroiPose','joinha']),3,'orgulhoso');J.balao(m,J.fala(m,um(o.h.f)),3.2);}
 else{const q=rua();if(q)m.andarAte(q[0],q[1],()=>m.fazer('parado',3,'sorriso'),Math.random()<.3);}
 o.t=rnd(5,10);};
window.LIGA={L,membros:()=>equipe,
 passo(heroi,dt){I=heroi;TEMPO.value+=dt;const J=I.J,E=J.E;const aberto=/^(bairro|casas|natureza|templo)$/.test(E.lug)&&!E.mundo&&E.cid!=='a51'&&!E.titulo&&!E.ar;
  if(cid!==E.cid+E.lug){cid=E.cid+E.lug;equipe=equipe.filter(o=>vivo(o.m));t=5;}
  equipe=equipe.filter(o=>vivo(o.m));for(const o of[...equipe]){const m=o.m;if(o.cena){try{if(o.cena(dt))o.cena=null;}catch(e){console.warn('liga',e);o.cena=null;o.ocupado=0;}continue;}m.reag=true;o.fica-=dt;o.t-=dt;if(o.fica<=0&&reuniao>0&&aberto)sai(o);else if(o.t<=0&&!m.cam&&aberto)age(o);}
  if(!aberto)return;reuniao-=dt;
  /* reunião: a liga inteira junta, posando */
  if(reuniao<=0){for(const h of L)if(!equipe.some(o=>o.h===h)&&J.gente.length<30){const o=entra(h);if(o)break;}if(equipe.length>=L.length&&equipe.every(o=>!o.ocupado)){const c=J.CA();equipe.forEach((o,i)=>{o.m.cam=null;const k=J.livre(c.x+(i-2)*1.15,1.5);if(k>=0){const q=J.pos(k);o.m.andarAte(q[0],q[1],()=>{o.m.alvoR=0;o.m.fazer('heroiPose',9,'orgulhoso');},true);}o.t=16;o.fica=rnd(20,35);});J.aviso('REUNIÃO DA LIGA!');reuniao=rnd(150,240);}return;}
  if((t-=dt)>0)return;t=rnd(9,16);if(equipe.length<3&&J.gente.length<30){const h=L[vez++%L.length];if(!equipe.some(o=>o.h===h))entra(h);}}};
})();
