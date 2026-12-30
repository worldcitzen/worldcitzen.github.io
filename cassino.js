/* Cassino do Trevo: roleta de rua com fichas de brincadeira (nada de dinheiro) e duas cortesãs aposentadas, damas maduras e elegantes, que vivem de conversa afiada. */
(() => {
const T3=window.THREE,um=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a);
let J=null,g=null,dono=null,roda=null,damas=[],t=6,td=9,giro=0,jog=null;
const VERM=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const FALAS=['Aposte na conversa, meu bem. Essa nunca perde.','Um segredo por uma ficha. Dois, por um sorvete.','Já jantei com três barões. Nenhum sabia contar piada.','O vermelho é para quem tem pressa. Eu não tenho.','Perdeu? Sorria. O perdedor bonito é convidado de novo.','Meu leque diz não antes de eu abrir a boca.','Elegância é sair da mesa na hora certa.','Escrevo minhas memórias. A cidade inteira está nervosa.'];
const NOMES=['Madame Camélia','Condessa Violante'];
const PAGS=window.PAGINAS=window.PAGINAS||{};
const fichas=()=>{const n=J.E.novos=J.E.novos||{};if(n.fichas===undefined)n.fichas=100;return n;};
const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const x=new T3.CanvasTexture(c);x.colorSpace=T3.SRGBColorSpace;return x;};
const mat=(c,o={})=>new T3.MeshStandardMaterial({color:c,roughness:.55,...o});
let kit=null;const materiais=()=>{if(kit)return kit;
  const rz=i=>{const x=Math.sin(i*91.7+3.1)*4375.5;return x-Math.floor(x);};
  /* um céu de salão pintado, só para o latão, o cromado e o vidro terem o que refletir */
  const env=tela(256,128,q=>{const gr=q.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#fff4dc');gr.addColorStop(.35,'#c98a5a');gr.addColorStop(.62,'#8a4a50');gr.addColorStop(1,'#5a3038');q.fillStyle=gr;q.fillRect(0,0,256,128);for(let i=0;i<14;i++){const x=rz(i)*256,y=12+rz(i+9)*44,g=q.createRadialGradient(x,y,0,x,y,9+rz(i+3)*9);g.addColorStop(0,'#ffffff');g.addColorStop(1,'rgba(255,230,180,0)');q.fillStyle=g;q.fillRect(x-20,y-20,40,40);}});env.mapping=T3.EquirectangularReflectionMapping;
  const brilha=(c,o)=>new T3.MeshStandardMaterial({color:c,envMap:env,...o});
  const disco=tela(512,512,q=>{const c=256;for(let i=0;i<37;i++){const a=i/37*6.2832,b=(i+1)/37*6.2832;q.fillStyle=i===0?'#1f8a4c':VERM.includes(i)?'#b8182e':'#17151f';q.beginPath();q.moveTo(c,c);q.arc(c,c,252,a,b);q.fill();q.strokeStyle='#e8c870';q.lineWidth=3;q.beginPath();q.moveTo(c+Math.cos(a)*150,c+Math.sin(a)*150);q.lineTo(c+Math.cos(a)*252,c+Math.sin(a)*252);q.stroke();q.save();q.translate(c,c);q.rotate((a+b)/2+1.5708);q.fillStyle='#fff6e0';q.font='bold 25px Georgia';q.textAlign='center';q.fillText(i,0,-218);q.restore();}
    const g=q.createRadialGradient(c-40,c-50,10,c,c,150);g.addColorStop(0,'#c8854a');g.addColorStop(1,'#4a2010');q.fillStyle=g;q.beginPath();q.arc(c,c,150,0,7);q.fill();q.strokeStyle='#e8c870';q.lineWidth=10;q.stroke();q.lineWidth=4;q.beginPath();q.arc(c,c,192,0,7);q.stroke();});
  const feltro=(cartas)=>tela(512,512,q=>{const g=q.createRadialGradient(220,200,20,256,256,270);g.addColorStop(0,'#2b9a68');g.addColorStop(1,'#0d4a34');q.fillStyle=g;q.fillRect(0,0,512,512);for(let i=0;i<5000;i++){q.fillStyle=rz(i)>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.08)';q.fillRect(rz(i+1)*512,rz(i+2)*512,2,2);}q.strokeStyle='#e8d090';q.lineWidth=4;for(const r of[232,150]){q.beginPath();q.arc(256,256,r,0,7);q.stroke();}q.fillStyle='#e8d090';q.textAlign='center';q.font='30px Georgia';
    if(cartas)for(let i=0;i<6;i++){q.save();q.translate(256,256);q.rotate(i*1.047);q.strokeRect(-30,-222,60,62);q.fillText(['♠','♥','♦','♣','♠','♥'][i],0,-180);q.restore();}else for(let i=0;i<12;i++){q.save();q.translate(256,256);q.rotate(i*.5236);q.fillStyle=i%2?'#b8182e':'#17151f';q.fillRect(-28,-226,56,44);q.fillStyle='#fff';q.fillText(i*3+1,0,-194);q.restore();}});
  /* tapete de damasco, com barra dourada */
  const tap=tela(1024,832,q=>{const g=q.createRadialGradient(512,416,50,512,416,640);g.addColorStop(0,'#a3203f');g.addColorStop(1,'#56102a');q.fillStyle=g;q.fillRect(0,0,1024,832);const flor=(x,y,r,k)=>{q.fillStyle=k;for(let p=0;p<8;p++){q.save();q.translate(x,y);q.rotate(p*.7854);q.beginPath();q.ellipse(0,-r*.62,r*.2,r*.42,0,0,7);q.fill();q.restore();}q.beginPath();q.arc(x,y,r*.22,0,7);q.fill();};
    for(let j=0;j<9;j++)for(let i=0;i<11;i++)flor(i*104+(j%2)*52,j*104,(i+j)%2?30:42,'rgba(255,196,120,.16)');for(const[m,w,k]of[[22,12,'#d8a84a'],[46,5,'#d8a84a'],[62,3,'rgba(255,220,150,.55)']]){q.strokeStyle=k;q.lineWidth=w;q.strokeRect(m,m,1024-2*m,832-2*m);}flor(512,416,150,'rgba(232,184,74,.55)');q.strokeStyle='rgba(232,184,74,.7)';q.lineWidth=6;q.beginPath();q.arc(512,416,175,0,7);q.stroke();for(let i=0;i<26000;i++){q.fillStyle=rz(i)>.5?'rgba(255,200,200,.07)':'rgba(20,0,10,.12)';q.fillRect(rz(i+.3)*1024,rz(i+.7)*832,3,3);}});
  const rolo=tela(384,192,q=>{q.fillStyle='#2a1020';q.fillRect(0,0,384,192);for(let i=0;i<3;i++){const x=12+i*122,g=q.createLinearGradient(0,12,0,180);g.addColorStop(0,'#6a5a50');g.addColorStop(.5,'#fffaf0');g.addColorStop(1,'#6a5a50');q.fillStyle=g;q.fillRect(x,12,116,168);q.font='bold 86px Georgia';q.textAlign='center';q.textBaseline='middle';q.fillStyle=['#c8182e','#1f8a4c','#d8900a'][i];q.fillText(['7','♣','★'][i],x+58,96);}});
  const sombra=tela(128,128,q=>{const g=q.createRadialGradient(64,64,6,64,64,62);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,128,128);});
  const brilho=tela(128,128,q=>{const g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,225,160,.9)');g.addColorStop(.3,'rgba(255,190,110,.35)');g.addColorStop(1,'rgba(255,170,90,0)');q.fillStyle=g;q.fillRect(0,0,128,128);});
  const placa=tela(1024,256,q=>{q.scale(2,2);const gr=q.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#8a2468');gr.addColorStop(1,'#2e0c32');q.fillStyle=gr;q.beginPath();q.roundRect(4,4,504,120,30);q.fill();q.strokeStyle='#ffd77a';q.lineWidth=7;q.stroke();q.lineWidth=2;q.beginPath();q.roundRect(14,14,484,100,22);q.stroke();q.shadowColor='#000';q.shadowBlur=6;q.shadowOffsetY=3;q.fillStyle='#ffe7a8';q.textAlign='center';q.font='bold 46px Georgia,serif';q.fillText('♣ Cassino do Trevo ♣',256,62);q.font='26px Georgia,serif';q.fillText('só fichas de brincadeira',256,100);});
  const aditivo=(o)=>new T3.MeshBasicMaterial({map:brilho,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false,...o});
  kit={disco:brilha('#ffffff',{map:disco,roughness:.3,envMapIntensity:.35}),placa:new T3.MeshBasicMaterial({map:placa,transparent:true,toneMapped:false,side:2}),feltro:new T3.MeshStandardMaterial({map:feltro(0),roughness:.95}),feltroC:new T3.MeshStandardMaterial({map:feltro(1),roughness:.95}),tapete:new T3.MeshStandardMaterial({map:tap,roughness:1}),rolo:new T3.MeshStandardMaterial({map:rolo,roughness:.2,emissive:'#ffffff',emissiveMap:rolo,emissiveIntensity:.3}),
    mad:brilha('#5a2a18',{roughness:.32,metalness:.1,envMapIntensity:.5}),couro:brilha('#6a1430',{roughness:.45,envMapIntensity:.35}),ouro:brilha('#f0c060',{metalness:.72,roughness:.24,envMapIntensity:1.35}),cromo:brilha('#e8ecf4',{metalness:1,roughness:.15,envMapIntensity:1.2}),marmore:brilha('#f4ead8',{roughness:.2,envMapIntensity:.45}),
    laca:['#c01f38','#2458b8','#6a2fa8'].map(c=>brilha(c,{roughness:.22,metalness:.25,envMapIntensity:.6})),vidro:['#3fa870','#c86a20','#a81f4a','#d8e8ff'].map(c=>brilha(c,{roughness:.06,metalness:.2,transparent:true,opacity:.82})),
    fichas:['#d8283c','#2f6fd0','#f0b81f','#f4f1ea','#2a2634'].map(c=>brilha(c,{roughness:.3,envMapIntensity:.35})),papel:mat('#fffaf0',{roughness:.6}),carta:mat('#b8182e',{roughness:.5}),
    cristal:brilha('#fff6e0',{emissive:'#ffc870',emissiveIntensity:.75,roughness:.05,metalness:.3}),lamp:new T3.MeshBasicMaterial({color:'#fff0c0',toneMapped:false}),
    sombra:new T3.MeshBasicMaterial({map:sombra,transparent:true,depthWrite:false}),halo:aditivo({opacity:.55}),poca:aditivo({opacity:.2})};
  for(const m of Object.values(kit).flat())m.dispose=()=>{};return kit;};
/* junta as peças do mesmo material num desenho só (o cassino inteiro custa poucas chamadas) */
const forja=()=>{const M=new Map(),M4=new T3.Matrix4(),E=new T3.Euler(),Q=new T3.Quaternion(),V=new T3.Vector3(),UM=new T3.Vector3(1,1,1);
  const F={p(mt,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0){const n=geo.index?geo.toNonIndexed():geo.clone();n.applyMatrix4(M4.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz,'YXZ')),UM));if(!M.has(mt))M.set(mt,[]);M.get(mt).push(n);return F;},
    fecha(G){for(const[mt,l]of M){const g=new T3.BufferGeometry();for(const[k,t]of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(l.reduce((s,q)=>s+q.attributes.position.count*t,0));let o=0;for(const q of l){if(q.attributes[k])a.set(q.attributes[k].array,o);o+=q.attributes.position.count*t;}g.setAttribute(k,new T3.BufferAttribute(a,t));}const me=new T3.Mesh(g,mt);me.castShadow=!mt.transparent;me.receiveShadow=!mt.transparent&&!mt.isMeshBasicMaterial;if(mt.transparent&&mt.map)me.renderOrder=mt.blending===T3.AdditiveBlending?3:1;G.add(me);}return G;}};return F;};
const C=(a,b,h,n=40)=>new T3.CylinderGeometry(a,b,h,n),ES=(r,a=18,b=14)=>new T3.SphereGeometry(r,a,b),AN=(r,t,arco=6.2832,n=48)=>new T3.TorusGeometry(r,t,12,n,arco),
  TOR=(pontos,n=32)=>new T3.LatheGeometry(pontos.map(([r,y])=>new T3.Vector2(r,y)),n),PL=(w,d)=>{const g=new T3.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);return g;},
  CX_=(w,h,d,r=.03)=>{const s=new T3.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,1.5708);s.absarc(-a,b,r,1.5708,3.1416);s.absarc(-a,-b,r,3.1416,4.7124);s.absarc(a,-b,r,4.7124,6.2832);const g=new T3.ExtrudeGeometry(s,{depth:d-2*r*.6,bevelEnabled:true,bevelThickness:r*.6,bevelSize:r*.45,bevelSegments:3,curveSegments:8});g.translate(0,0,-(d-2*r*.6)/2);return g;};
const pilha=(F,m,x,y,z,n,k)=>{for(let i=0;i<n;i++){const d=Math.sin(i*7+k)*.006;F.p(m.fichas[k%5],C(.045,.045,.016,20),x+d,y+i*.018,z-d);F.p(m.papel,C(.022,.022,.0172,16),x+d,y+i*.018,z-d);}};
/* mesa torneada, de beirada estofada; uma com roleta funda, a outra de cartas */
const mesa=(G,F,x,z,cartas)=>{const m=materiais();
  F.p(m.sombra,PL(2.1,2.1),x,.043,z).p(m.mad,TOR([[0,0],[.42,0],[.44,.03],[.34,.06],[.13,.09],[.09,.2],[.14,.3],[.08,.4],[.11,.45],[.34,.49],[0,.49]]),x,.03,z).p(m.ouro,AN(.43,.012),x,.075,z,1.5708).p(m.ouro,AN(.118,.012),x,.33,z,1.5708);
  F.p(m.mad,TOR([[0,0],[.58,0],[.72,.04],[.74,.09],[.66,.09],[0,.09]],48),x,.5,z);
  const f=new T3.Mesh(new T3.CircleGeometry(.66,48),cartas?m.feltroC:m.feltro);f.rotation.x=-Math.PI/2;f.position.set(x,.594,z);f.receiveShadow=true;G.add(f);
  F.p(m.couro,AN(.69,.055),x,.605,z,1.5708).p(m.ouro,AN(.748,.012),x,.57,z,1.5708);
  for(let i=0;i<8;i++){const a=i*.785+.4;pilha(F,m,x+Math.cos(a)*.52,.605,z+Math.sin(a)*.52,1+(i*5)%5,i);}
  if(cartas){for(let i=0;i<5;i++){const a=-.6+i*.3;F.p(m.papel,CX_(.12,.17,.008,.012),x+Math.sin(a)*.3,.604+i*.001,z+.05+Math.cos(a)*.2,-1.5708,a);F.p(i%2?m.carta:m.fichas[4],C(.022,.022,.004,4),x+Math.sin(a)*.3,.611+i*.001,z+.05+Math.cos(a)*.2);}for(let i=0;i<9;i++)F.p(i===8?m.carta:m.papel,CX_(.12,.17,.008,.012),x-.05,.602+i*.009,z-.24,-1.5708,.3+i*.008);return null;}
  F.p(m.mad,TOR([[.36,0],[.43,0],[.45,.1],[.41,.12],[.36,.06],[.3,.03],[0,.03]],56),x,.59,z).p(m.ouro,AN(.43,.014),x,.71,z,1.5708);
  const roda=new T3.Group();roda.position.set(x,.64,z);const d=new T3.Mesh(new T3.CircleGeometry(.3,74),m.disco);d.rotation.x=-Math.PI/2;roda.add(d);const R=forja();R.p(m.ouro,AN(.3,.012),0,.004,0,1.5708).p(m.ouro,TOR([[0,0],[.075,0],[.05,.035],[.02,.055],[.028,.075],[0,.095]],24),0,0,0);for(let i=0;i<4;i++){R.p(m.ouro,C(.008,.008,.2,8),Math.cos(i*1.5708)*.1,.045,Math.sin(i*1.5708)*.1,0,-i*1.5708,1.5708);R.p(m.ouro,ES(.018,10,8),Math.cos(i*1.5708)*.2,.045,Math.sin(i*1.5708)*.2);}R.p(m.cromo,ES(.02,12,10),.25,.02,.05);R.fecha(roda);G.add(roda);return roda;};
/* o salão por dentro e a fachada: tudo o que brilha */
const enfeita=(G)=>{const m=materiais(),F=forja(),z0=-D/2,z1=D/2;
  const piso=new T3.Mesh(PL(W-.25,D-.25),m.tapete);piso.position.y=.04;piso.receiveShadow=true;G.add(piso);
  /* lambris com molduras de latão, rodapé e cornija */
  for(let i=0;i<9;i++){const x=-W/2+.6+i*(W-1.2)/8;F.p(m.mad,CX_(.82,.74,.09,.03),x,.48,z0+.2).p(m.ouro,CX_(.62,.022,.02,.008),x,.74,z0+.25).p(m.ouro,CX_(.62,.022,.02,.008),x,.22,z0+.25).p(m.ouro,CX_(.022,.52,.02,.008),x-.3,.48,z0+.25).p(m.ouro,CX_(.022,.52,.02,.008),x+.3,.48,z0+.25);}
  F.p(m.ouro,C(.035,.035,W-.25,16),0,.94,z0+.22,0,0,1.5708).p(m.ouro,C(.06,.06,W+.34,20),0,3.0,z0+.2,0,0,1.5708).p(m.ouro,C(.03,.03,W+.62,12),0,3.24,z0+.24,0,0,1.5708);
  for(const s of[-1,1]){F.p(m.ouro,C(.04,.04,D,16),s*W/2,1.13,0,1.5708).p(m.marmore,CX_(.3,.08,D+.06,.03),s*W/2,1.07,0).p(m.ouro,C(.035,.035,W/2-1.1,16),s*(W/4+.55),.62,z1,0,0,1.5708);}
  /* arcos sobre as janelas e pilastras */
  for(const a of[-2.9,2.9]){F.p(m.ouro,AN(.58,.04,3.1416),a,2.42,z0+.2).p(m.ouro,CX_(.09,1.18,.06,.02),a-.58,1.83,z0+.2).p(m.ouro,CX_(.09,1.18,.06,.02),a+.58,1.83,z0+.2).p(m.marmore,CX_(1.4,.09,.24,.03),a,1.22,z0+.24);
    for(const s of[-1,1]){for(let i=0;i<5;i++)F.p(m.couro,C(.035+i*.004,.075+((i+1)%2)*.014,1.34,14),a+s*(.66+i*.055),1.8,z0+.23+(i%2)*.035);F.p(m.ouro,AN(.12,.022),a+s*.77,1.62,z0+.26,1.3,0,0);}F.p(m.couro,C(.09,.09,1.66,20),a,2.56,z0+.24,0,0,1.5708).p(m.ouro,ES(.11),a-.86,2.56,z0+.24).p(m.ouro,ES(.11),a+.86,2.56,z0+.24);}
  /* colunas com base e capitel */
  const col=(x,z,h)=>{F.p(m.sombra,PL(.8,.8),x,.045,z).p(m.marmore,TOR([[0,0],[.24,0],[.25,.07],[.19,.1],[.21,.14],[.15,.19],[.135,h*.45],[.118,h-.16],[.15,h-.13],[.14,h-.09],[.22,h-.03],[.22,h],[0,h]],28),x,0,z).p(m.ouro,AN(.175,.022),x,.18,z,1.5708).p(m.ouro,AN(.145,.02),x,h-.14,z,1.5708).p(m.ouro,TOR([[0,0],[.1,0],[.06,.05],[.13,.1],[.13,.2],[.08,.27],[.02,.3],[0,.36]],20),x,h,z);};
  for(const s of[-1,1]){col(s*W/2,z0+.05,3.0);col(s*W/2,z1,1.6);col(s*1.12,z1,2.4);F.p(m.ouro,ES(.06),s*1.12,.95,z1+.62);F.p(m.ouro,C(.022,.03,.9,12),s*1.12,.47,z1+.62).p(m.ouro,TOR([[0,0],[.13,0],[.1,.04],[0,.05]],20),s*1.12,.01,z1+.62);}
  for(const s of[-1,1]){const g=new T3.TubeGeometry(new T3.QuadraticBezierCurve3(new T3.Vector3(s*1.12,.93,z1+.62),new T3.Vector3(s*1.12,.62,z1+.34),new T3.Vector3(s*1.12,.93,z1+.06)),20,.032,10);F.p(m.couro,g);}
  /* arandelas */
  for(const x of[-1.9,1.9]){F.p(m.ouro,C(.09,.09,.03,20),x,1.75,z0+.18,1.5708).p(m.ouro,AN(.13,.014,3.1416,20),x,1.75,z0+.24,0,0,3.1416);for(const s of[-1,1]){F.p(m.ouro,C(.04,.02,.07,12),x+s*.13,1.8,z0+.26).p(m.lamp,ES(.045,12,10),x+s*.13,1.89,z0+.26);}F.p(m.halo,new T3.PlaneGeometry(1.5,1.5),x,1.85,z0+.3);}
  /* lustres de cristal com corrente */
  for(const sx of[-1.9,1.9]){const z=.35,y=2.3;F.p(m.ouro,C(.008,.008,.9,8),sx,y+.55,z).p(m.ouro,TOR([[0,0],[.04,.02],[.07,.1],[.03,.18],[.05,.24],[0,.28]],20),sx,y-.02,z).p(m.ouro,AN(.3,.016),sx,y,z,1.5708).p(m.ouro,AN(.17,.012),sx,y+.16,z,1.5708);
    for(let i=0;i<6;i++){const a=i*1.0472;F.p(m.ouro,AN(.15,.01,3.1416,16),sx+Math.cos(a)*.15,y,z+Math.sin(a)*.15,0,-a,3.1416).p(m.lamp,ES(.035,10,8),sx+Math.cos(a)*.3,y+.1,z+Math.sin(a)*.3).p(m.ouro,C(.022,.012,.06,10),sx+Math.cos(a)*.3,y+.04,z+Math.sin(a)*.3);}
    for(let i=0;i<18;i++){const a=i*.349,r=i%2?.3:.19;const c=new T3.OctahedronGeometry(.028);c.scale(1,1.9,1);F.p(m.cristal,c,sx+Math.cos(a)*r,y-.09+(i%3)*.012,z+Math.sin(a)*r);}
    F.p(m.halo,new T3.PlaneGeometry(1.6,1.6),sx,y,z,-.55).p(m.poca,PL(3.4,3.4),sx,.047,z);}
  /* caça-níqueis de laca, com cúpula, visor, alavanca e banqueta */
  for(let i=0;i<3;i++){const x=-W/2+.75+i*.72,z=z0+.62,l=m.laca[i];F.p(m.sombra,PL(1.0,.95),x,.044,z+.08).p(m.cromo,CX_(.6,.08,.5,.025),x,.08,z).p(l,CX_(.56,1.04,.44,.07),x,.64,z).p(l,new T3.CylinderGeometry(.28,.28,.42,36,1,false,-1.5708,3.1416),x,1.14,z,-1.5708)
      .p(m.ouro,AN(.282,.018,3.1416,32),x,1.14,z+.215).p(m.lamp,ES(.055),x,1.46,z).p(m.halo,new T3.PlaneGeometry(.55,.55),x,1.46,z+.06).p(m.cromo,CX_(.48,.3,.05,.02),x,.86,z+.22).p(m.rolo,new T3.PlaneGeometry(.42,.21),x,.86,z+.247).p(m.cromo,CX_(.44,.05,.16,.02),x,.58,z+.26,-.2).p(m.ouro,CX_(.36,.09,.04,.015),x,.34,z+.225).p(m.cromo,CX_(.2,.05,.09,.02),x,.2,z+.25)
      .p(m.cromo,C(.018,.018,.34,10),x+.32,.86,z+.04).p(m.laca[0],ES(.055),x+.32,1.05,z+.04).p(m.cromo,C(.045,.045,.06,14),x+.29,.68,z+.04,0,0,1.5708);
    for(let k=0;k<3;k++)F.p(m.fichas[(i+k)%3],ES(.026,10,8),x-.12+k*.12,.58,z+.34);
    F.p(m.cromo,TOR([[0,0],[.14,0],[.12,.03],[.03,.05],[.025,.36],[0,.36]],20),x,.02,z+.66).p(m.couro,TOR([[0,0],[.14,0],[.16,.04],[.12,.085],[0,.095]],24),x,.37,z+.66).p(m.ouro,AN(.155,.008),x,.41,z+.66,1.5708);}
  /* o balcão: tampo de mármore, gomos de couro, prateleira de garrafas e taças */
  {const x=W/2-1.45,z=z0+.85;F.p(m.sombra,PL(2.9,1.2),x,.044,z).p(m.mad,CX_(2.2,.82,.46,.05),x,.45,z).p(m.marmore,CX_(2.42,.075,.66,.03),x,.9,z).p(m.ouro,C(.022,.022,2.2,12),x,.14,z+.3,0,0,1.5708).p(m.ouro,C(.012,.012,2.42,10),x,.9,z+.335,0,0,1.5708);
    for(let i=0;i<9;i++)F.p(m.couro,C(.105,.105,.58,20),x-.96+i*.24,.5,z+.19);F.p(m.mad,CX_(2.2,.06,.22,.02),x,1.42,z0+.27).p(m.ouro,C(.01,.01,2.2,8),x,1.46,z0+.37,0,0,1.5708);
    const garrafa=TOR([[0,0],[.055,0],[.062,.02],[.062,.15],[.05,.19],[.022,.23],[.02,.3],[.026,.31],[0,.31]],18);for(let i=0;i<9;i++){F.p(m.vidro[i%3],garrafa,x-.96+i*.24,1.45,z0+.27).p(m.ouro,C(.024,.024,.03,10),x-.96+i*.24,1.77,z0+.27).p(m.papel,C(.064,.064,.06,18),x-.96+i*.24,1.54,z0+.27);}
    const taca=TOR([[0,0],[.045,0],[.008,.012],[.007,.09],[.05,.14],[.055,.2],[.05,.2],[.044,.145],[0,.1]],18);for(let i=0;i<5;i++){const bx=x-.8+i*.36;F.p(m.vidro[3],taca,bx,.94,z+.08);if(i%2===0)F.p(m.fichas[i%3],C(.042,.032,.05,14),bx,1.09,z+.08);}
    for(const k of[-.7,0,.7]){F.p(m.cromo,TOR([[0,0],[.15,0],[.12,.03],[.028,.05],[.022,.46],[0,.46]],20),x+k,.02,z+.66).p(m.couro,TOR([[0,0],[.14,0],[.165,.04],[.12,.09],[0,.1]],24),x+k,.47,z+.66);}}
  /* o letreiro: moldura, lâmpadas com halo */
  F.p(m.ouro,CX_(3.5,.07,.08,.025),0,3.0,z0+.2).p(m.ouro,CX_(3.5,.07,.08,.025),0,2.1,z0+.2).p(m.ouro,CX_(.07,.96,.08,.025),-1.74,2.55,z0+.2).p(m.ouro,CX_(.07,.96,.08,.025),1.74,2.55,z0+.2).p(m.laca[2],CX_(3.4,.86,.05,.02),0,2.55,z0+.2);
  /* 777 em relevo: borda de ouro grossa e miolo vermelho saltado */for(const x of[-.78,0,.78]){const s=new T3.Shape();[[-.27,.31],[.27,.31],[.27,.18],[.03,-.31],[-.19,-.31],[.04,.14],[-.13,.14],[-.13,.07],[-.27,.07]].forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));F.p(m.ouro,new T3.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.045,bevelThickness:.035,bevelSegments:3}),x,2.55,z0+.25).p(m.laca[0],new T3.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.006,bevelThickness:.03,bevelSegments:3}),x,2.55,z0+.32);}
  for(let i=0;i<22;i++){const x=-W/2+.3+i*(W-.6)/21;F.p(m.ouro,C(.05,.04,.05,12),x,3.1,z0+.28,1.5708).p(m.lamp,ES(.042,10,8),x,3.1,z0+.32);if(i%2===0)F.p(m.halo,new T3.PlaneGeometry(.45,.45),x,3.1,z0+.36);}
  F.fecha(G);};
const salao=(G)=>{enfeita(G);const F=forja(),r=mesa(G,F,-1.9,.35,false);mesa(G,F,1.9,.35,true);F.fecha(G);return r;};
/* leque de verdade na mão: hastes e pano */
const leque=()=>{const G=new T3.Group(),pano=new T3.Mesh(new T3.RingGeometry(.04,.13,14,1,.5,2.14),mat('#ff6fa8',{side:2})),borda=new T3.Mesh(new T3.RingGeometry(.125,.14,14,1,.5,2.14),mat('#ffd77a',{side:2}));G.add(pano,borda);return G;};
/* o prédio: uma casa como as outras, aberta na frente para a gente ver o salão */
const CX=35.5,CZ=-10.3,W=8.6,D=7;
window.CASSINO_OBRA=X=>{const{trava}=X,L=window.MOVEIS.em(X.L,0,0),x=CX,z=CZ,pa='#6e1c48',cr='#efe0c8',z0=z-D/2,z1=z+D/2,x0=x-W/2,x1=x+W/2;
  L.de('madeira');L.cx('#4a2016',x,0,z,W,.03,D);L.de('reboco');L.mole(pa,x,0,z0,W+.1,3.0,.22,.05);for(const s of[-1,1]){L.mole(cr,x+s*W/2,0,z,.2,1.05,D,.05);L.mole(cr,x+s*(W/4+.55),0,z1,W/2-1.1,.58,.2,.05);}L.de(null);
  /* listras do papel de parede e a cimalha */for(let i=0;i<34;i++)L.cx('#86285c',x0+.2+i*(W-.4)/33,.96,z0+.114,.07,2.0,.008);
  L.mole('#4a1838',x,3.06,z0-.08,W+.66,.17,.62,.07).mole('#5c2248',x,3.23,z0-.08,W+.2,.15,.48,.06);
  /* vidraças */for(const a of[-2.9,2.9]){L.cx('#9fd8ff',x+a,1.28,z0+.13,1.08,1.16,.02);L.add(new THREE.CircleGeometry(.56,32,0,3.1416),'#b8e4ff',x+a,2.42,z0+.145);L.cx('#e8b84a',x+a,1.28,z0+.15,.035,1.68,.02).cx('#e8b84a',x+a,1.86,z0+.15,1.08,.035,.02);}
  trava(x,z0,W,.4);for(const s of[-1,1]){trava(x+s*W/2,z,.4,D);trava(x+s*(W/4+.55),z1,W/2-1.1,.4);}
  trava(x0+1.47,z0+.62,2.1,.5);trava(x1-1.45,z0+.85,2.4,.6);
  trava(x-1.9,z+.35,1.4,1.4);trava(x+1.9,z+.35,1.4,1.4);X.C.luz.push([x,2.8,z,'#ffd9a0']);};
const monta=()=>{const C=J.CIDADE;g=C.grupo;dono=null;damas=[];jog=null;if(!g||J.E.lug!=='bairro'||J.E.cid==='a51')return;const p=[CX,CZ];dono=new T3.Group();dono.position.set(CX,0,CZ);g.add(dono);
  roda=salao(dono);
  const base=J.gente.filter(m=>m.v.genero==='f'&&m.v.idade==='adulto'&&!m.v.idosa&&!m.v.pcd&&!m.v.liga&&!m.v.jog&&!m.v.circo&&!m.fant);if(!base.length||!window.Boneco)return;
  NOMES.forEach((nome,i)=>{const o=base[(i*3+1)%base.length].v,cor=i?'#2f5fb0':'#8a1f4c',v={...o,nome,idade:'adulto',idosa:true,topo:'top_longo',baixo:'saia_longa',top:{tipo:'liso',cor},base:{tipo:'liso',cor},sapato:'#2a1420',cabelo:'coque',cabeloCor:i?'#b9b2c4':'#d9d4dc',chapeu:null,env:null,liga:null,oculos:null,acess:[],rua:false,acessorio:null,mochila:null,extra:[],down:false,nan:false};
    const b=new Boneco(v);b.raiz.position.set(p[0]+(i?.75:-.75),0,p[1]+.45);b.raiz.rotation.y=i?-.55:.55;b.raiz.scale.multiplyScalar(1.08);g.add(b.raiz);b.animar('parado');b.expressao&&b.expressao(i?'ironico':'sorriso');const l=leque();l.position.set(i?-.2:.2,.58,.16);b.raiz.add(l);damas.push({b,v,nome,l,fala:0});});};
const diz=(d,tx)=>J.balao({g:d.b.raiz,b:d.b,v:d.v,nome:d.nome,id:d.nome==='Madame Camélia'?-31:-32,cens:0},tx,4.2);
/* ---------- a roleta ---------- */
const sorteia=()=>Math.random()*37|0,cor=n=>n===0?'verde':VERM.includes(n)?'vermelho':'preto';
window.CASSINO={liga(j){J=j;},lugar:()=>dono&&dono.position,damas:()=>damas,
 passo(dt){dt=dt>0?dt:0;if(!J||J.E.titulo||J.E.mundo)return;if(J.CIDADE.grupo!==g)monta();if(!dono)return;
  const perto=Math.abs(J.cam().position.x-dono.position.x)<14;
  giro=Math.max(.5,giro-dt*2.2);roda.rotation.y+=dt*giro;
  if(perto)damas.forEach((d,i)=>{d.b.atualizar(dt,false);d.l.rotation.z=Math.sin(performance.now()/330+i*2)*.3;});
  if(!perto)return;
  if((td-=dt)<=0){td=rnd(8,15);if(damas.length){const d=um(damas);diz(d,um(FALAS));d.b.falar&&d.b.falar(1.8);}}
  if(jog){jog.t-=dt;const m=jog.m;if(!J.gente.includes(m)||jog.t<=0){if(J.gente.includes(m)&&jog.chegou){const n=sorteia(),ganhou=cor(n)===jog.cor;J.balao(m,ganhou?`Deu ${n}! Ganhei um punhado de fichas!`:`Deu ${n}. Lá se foram minhas fichinhas.`,3.6,'fala');m.fazer(ganhou?'comemorar':'pensar',2.6,ganhou?'gargalhada':'triste');}jog=null;}return;}
  if((t-=dt)>0)return;t=rnd(14,24);const L=J.gente.filter(m=>m.adulto()&&!m.v.jog&&!m.v.liga&&!m.reag&&!m.conv&&!m.assentado&&!m.cens&&m.g.visible&&m.g.position.distanceTo(dono.position)<60);if(!L.length)return;
  const m=um(L),p=dono.position,o={m,t:45,cor:um(['vermelho','preto']),chegou:false};jog=o;m.andarAte(p.x-1.9+rnd(-.35,.35),p.z+1.5,()=>{if(jog!==o)return;o.chegou=true;o.t=4;m.virar(p);giro=11;J.balao(m,`Tudo no ${o.cor}!`,2.4);J.som('bip');});}};
PAGS.cassino={nome:'Cassino',ico:'<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="4"/><path d="M16 5v7M16 20v7M5 16h7M20 16h7"/>',
 abre(LCD){const{el,tit,item}=window.UI,n=fichas();LCD.append(tit('♣ Cassino do Trevo'));const s=el('p','',`Você tem ${n.fichas} fichas`),r=el('p','dica','Fichas de brincadeira: não valem dinheiro e voltam sozinhas quando acabam.');LCD.append(s,r);
  const aposta=(quer,paga)=>()=>{if(n.fichas<10){n.fichas=100;s.textContent='A casa repôs: 100 fichas';return;}const k=sorteia(),c=cor(k);giro=11;const ok=c===quer;n.fichas+=ok?10*paga:-10;s.textContent=`Você tem ${n.fichas} fichas`;r.textContent=`Saiu ${k}, ${c}. `+(ok?'Você ganhou!':'Não foi dessa vez.');J.som(ok?'estrela':'bip');J.salvar();};
  if(dono)LCD.append(item('Ir até o cassino',()=>{window.UI.fecha();setTimeout(()=>J.olha(dono.position),350);}));
  LCD.append(item('Apostar 10 no vermelho',aposta('vermelho',1)),item('Apostar 10 no preto',aposta('preto',1)),item('Apostar 10 no verde (paga muito)',aposta('verde',35)));}};
})();
