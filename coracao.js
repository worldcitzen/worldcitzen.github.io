/* Coração: é comum os idosos passarem mal na rua. O corpo continua normal; o coração de resina vermelha acende por cima do peito, batendo com a linha do monitor. Só se salva quem tem alguém mais novo por perto para ligar para a ambulância; e velho não gosta de visita. */
(()=>{
const T3=THREE;let GEO=null;const OBJ=[];
const geo=async()=>{if(GEO)return GEO;const D=CORD,b=Uint8Array.from(atob(D.z),c=>c.charCodeAt(0)),B=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
 const q=new Uint16Array(B,0,D.nv*3),n=new Int8Array(B,D.nv*6,D.nv*3),o=D.nv*6+D.nv*3+(D.nv*3)%2,I=new Uint16Array(B,o,D.ni),P=new Float32Array(D.nv*3);for(let i=0;i<P.length;i++)P[i]=D.lo[i%3]+(D.hi[i%3]-D.lo[i%3])*q[i]/65535;
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('normal',new T3.BufferAttribute(new Int8Array(n),3,true));g.setIndex(new T3.BufferAttribute(new Uint16Array(I),1));g.computeBoundingSphere();window.CORD=null;return GEO=g;};
const FIM='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
/* resina: vermelho fundo nas bordas, janelas de estúdio refletidas e luz própria a cada batida */
const RES={vertexShader:'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
 fragmentShader:`varying vec3 vN,vV,vP;uniform float B,F;
float jan(vec3 r,vec2 c,vec2 t,float s){vec2 d=abs(r.xy-c)-t;return (1.-smoothstep(-s,s,d.x))*(1.-smoothstep(-s,s,d.y))*step(0.,r.z+.35);}
void main(){vec3 N=normalize(vN),V=normalize(vV),R=reflect(-V,N);float nv=clamp(dot(N,V),0.,1.);
vec3 c=mix(vec3(.045,.0,.002),vec3(.20,.002,.004),smoothstep(.12,.85,nv));c=mix(c,vec3(.42,.010,.009),smoothstep(-.5,-1.,vP.y)*.35+smoothstep(.55,1.,vP.y)*.30);
c+=vec3(.34,.060,.066)*jan(R,vec2(-.46,.20),vec2(.36,.52),.045)*.62;c+=vec3(.22,.035,.045)*jan(R,vec2(.62,.05),vec2(.17,.60),.05)*.50;
c+=vec3(1.,.93,.92)*(jan(R,vec2(-.22,.70),vec2(.10,.045),.03)+jan(R,vec2(.30,.62),vec2(.035,.09),.03))*.95;c+=vec3(.80,.16,.15)*pow(1.-nv,4.)*.35;
float q=length(vP.xy-vec2(.02,-.05));c+=(vec3(1.,.03,.015)*.30+vec3(1.,.22,.10)*exp(-q*q*4.5)*.50)*B;
gl_FragColor=vec4(c*1.55,F);`+FIM};
const CH='varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* clarão: halo, vasinhos acesos que se espalham e o miolo branco da batida */
const HALO={vertexShader:CH,fragmentShader:`varying vec2 u;uniform float B,F,T;
float h(float n){return fract(sin(n*91.7)*4375.5);}
void main(){float r=length(u),a=atan(u.y,u.x),s=0.;for(int i=0;i<11;i++){float k=float(i),g=k*.571+h(k)*.4-3.1416,w=g+sin(r*(6.+4.*h(k+3.))+k*2.)*.16*(.3+r);float d=abs(mod(a-w+3.1416,6.2832)-3.1416)*r;s+=smoothstep(.016+.010*(1.-r),.0,d)*smoothstep(.45+.5*h(k+7.),.20,r)*smoothstep(.10,.26,r);}
float m=exp(-r*r*7.)*mix(.35,1.,smoothstep(.06,.30,r)),e=smoothstep(1.,.55,r);vec3 c=vec3(1.,.03,.012)*(m*(.10+.30*B)+s*(.10+.34*B))+vec3(1.,.50,.36)*exp(-r*r*260.)*B*.55;
gl_FragColor=vec4(c*e*F*2.6,1.);`+FIM};
/* linha do monitor: entra pela esquerda e termina dentro do coração */
const ECG={vertexShader:CH,fragmentShader:`varying vec2 u;uniform float F,K,A;
float bt(float x,float c,float w,float h){return h*max(0.,1.-abs(x-c)/w);}
float f(float x){float y=bt(x,.17,.030,-.20)+bt(x,.245,.050,.95)+bt(x,.325,.040,-.42);float t=(x-.68)/.15;return y*A+.36*A*exp(-t*t);}
void main(){float x=u.x*.5+.5,y=u.y*1.05,d=9.;for(int i=-7;i<=7;i++){float a=x+float(i)*.0062,b=a+.0062;vec2 p=vec2(a*3.,f(a)),q=vec2(b*3.,f(b)),z=vec2(x*3.,y)-p,g=q-p;d=min(d,length(z-g*clamp(dot(z,g)/dot(g,g),0.,1.)));}
float v=smoothstep(K+.02,K-.02,x)*smoothstep(K-1.05,K-.55,x),l=smoothstep(.026,.010,d),g=exp(-d*d*420.);float e=smoothstep(0.,.05,x)*smoothstep(1.,.80,x);
gl_FragColor=vec4((vec3(.9,.97,1.)*l+vec3(.10,.38,.85)*g*.55)*v*e*F,1.);`+FIM};
const mat=(o,u,x)=>new T3.ShaderMaterial({...o,uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),transparent:true,depthWrite:false,...x});
const objeto=async(i=0)=>{if(OBJ[i])return OBJ[i];const g=await geo(),q=new T3.PlaneGeometry(1,1),som={blending:T3.AdditiveBlending,depthTest:false};
 const c=new T3.Mesh(g,mat(RES,{B:0,F:1},{depthWrite:true})),h=new T3.Mesh(q,mat(HALO,{B:0,F:1,T:0},som)),l=new T3.Mesh(q,mat(ECG,{F:1,K:0,A:1},som));c.renderOrder=6;h.renderOrder=7;l.renderOrder=8;const G=new T3.Group();G.add(c,h,l);for(const m of[c,h,l]){m.frustumCulled=false;m.castShadow=false;}return OBJ[i]=OBJ[i]||{G,c,h,l};};
const MT=new T3.Matrix4(),OF=new T3.Matrix4(),Q=new T3.Quaternion(),P=new T3.Vector3(),V=new T3.Vector3(),S1=new T3.Vector3();
/* a batida: tum-tum */
const batida=f=>{f=((f%1)+1)%1;const p=(c,w)=>Math.exp(-(((f-c)/w)**2));return p(.10,.055)+p(.30,.060)*.55;};
/* prende o coração no peito e vira a luz para quem olha */
const poe=(O,b,cam,fase,forca,calma)=>{const o=b.ossos[OSSO.chest],B=batida(fase),e=b.esc,s=.082*e*(1+B*.13);b.raiz.updateMatrixWorld(true);
 OF.makeTranslation(.030,.002,.098);MT.multiplyMatrices(o.matrixWorld,OF);MT.decompose(P,Q,S1);O.c.position.copy(P);O.c.quaternion.copy(Q);O.c.rotateZ(-.16);O.c.scale.set(s,s,s*.72);
 cam.getWorldPosition(V);const d=V.sub(P).normalize();O.h.position.copy(P).addScaledVector(d,.05);cam.getWorldQuaternion(O.h.quaternion);O.h.scale.setScalar(.62*e*(1+B*.10));
 O.l.quaternion.copy(O.h.quaternion);const w=.66*e;V.set(-w*.5,0,0).applyQuaternion(O.l.quaternion);O.l.position.copy(O.h.position).add(V);O.l.scale.set(w,w*.70,1);
 O.c.material.uniforms.B.value=B*(1-calma*.55);O.c.material.uniforms.F.value=forca;O.h.material.uniforms.B.value=B*(1-calma*.6);O.h.material.uniforms.F.value=forca*(1-calma*.35);const L=O.l.material.uniforms;L.F.value=forca;L.A.value=1-calma*.35;const f=((fase%1)+1)%1;L.K.value=.05+f*1.25;};
const C=window.CORACAO=J=>{const{E,gente,um,rnd}=J,A={t:rnd(25,50),a:null,xo:8};
 const ok=m=>gente.includes(m),diz=(m,t,s=4.5)=>ok(m)&&J.balao(m,J.fala(m,t),s),ela=m=>m.v.genero==='f',mor=()=>J.fant();
 const mus=q=>window.MUSICA&&MUSICA.de(q);const solto=q=>!q.v.circo&&!q.v.jog&&!q.fant&&!q.reag&&!q.cens&&!q.ent&&q.g.visible&&!/dorm/.test(q.desc||'');
 const apaga=x=>{if(x&&x.O&&x.O.G.parent)x.O.G.parent.remove(x.O.G);};
 const para=()=>{const a=A.a;if(!a)return;A.a=null;for(const x of a.X){apaga(x);if(ok(x.m)&&!x.m.fant){x.m.reag=false;x.m.desc='passeando';if(x.m.acao&&/infarto/.test(x.m.b.anim))x.m.acao={t:.1};}}if(a.h&&ok(a.h))a.h.reag=false;};
 const cai=async(m,i)=>{const x={m,f:rnd(0,1),v:0,c:0,ba:-1,s:0};m.soltar();{const p=m.g.position,k=CIDADE.livreP(p.x,p.z);if(k>=0){const q=CIDADE.pos(k);if(Math.hypot(q[0]-p.x,q[1]-p.z)<4)p.set(q[0],0,q[1]);}}m.cam=null;if(m.conv){m.conv.conv=null;m.conv=null;}m.papo=null;m.plano=[];m.reag=true;m.desc='com dor forte no peito';m.fazer('infarto',99,'assustado');x.O=await objeto(i);x.O.G.visible=false;ok(m)&&m.g.parent.add(x.O.G);return x;};
 /* só gente que não é idosa, e que está por perto de verdade, ouve e liga */
 const alguem=(m,r=8.5)=>gente.filter(q=>q!==m&&q.adulto()&&!q.v.idosa&&solto(q)&&!q.conv&&!q.assentado&&!q.gr&&q.g.position.distanceTo(m.g.position)<r).sort((x,y)=>x.g.position.distanceTo(m.g.position)-y.g.position.distanceTo(m.g.position))[0];
 const outro=m=>gente.filter(q=>q!==m&&q.v.idosa&&solto(q)&&q.g.position.distanceTo(m.g.position)<12).sort((x,y)=>x.g.position.distanceTo(m.g.position)-y.g.position.distanceTo(m.g.position))[0];
 A.faz=async m=>{if(A.a)return false;m=m||um(gente.filter(q=>q.v.idosa&&solto(q)&&(!mus(q)||Math.random()<.2)));if(!m)return false;const a=A.a={X:[],m,t:0,e:0};const x=await cai(m,0);if(A.a!==a||!ok(m)){A.a=null;apaga(x);return false;}a.X.push(x);diz(m,um(['Ai… meu peito…','Meu coração… está apertando…','Alguém me ajuda… é o peito…']));J.olha(m.g.position);J.aviso('ALGUÉM PASSOU MAL!');E.n_cor=(E.n_cor||0)+1;return true;};
 const socorre=(a,h)=>{a.h=h;const m=a.m,p=m.g.position;h.plano=[];h.cam=null;h.reag=true;h.desc='socorrendo '+m.nome;const s=h.g.position.x<p.x?-1:1;h.andarAte(p.x+s*.95,p.z+.15,()=>{if(A.a!==a)return;h.virar(p);h.fazer('ligar',99,'assustado');diz(h,um(['Alô, ambulância? É urgente, dor no peito!','Mandem uma ambulância, rápido! É o coração!']),5);if(CIDADE.roda)TRANSITO.socorro(p.x,p.z);a.am=a.t;},true);};
 const PASSOS=[[1.4,a=>{const h=alguem(a.m);if(h)socorre(a,h);}],
  [3.6,a=>{if(a.h)return;const q=outro(a.m);if(!q)return diz(a.m,um(['Ninguém… eu mandei todo mundo embora…','Cadê todo mundo? Ah, é. Eu enxotei.']),4);/* dois velhinhos sozinhos: o susto derruba o segundo */q.virar(a.m.g.position);diz(q,um([a.m.nome+'?! Não me assusta assim que eu… AI!','Eu não sei mexer nesse celular! Ai… o meu também!']),3.6);a.v2=cai(q,1).then(x=>{if(A.a===a)a.X.push(x);else apaga(x);});}],
  [6.4,a=>{for(const x of a.X){x.m.fazer('infartoChao',99,'triste');x.m.desc=a.h?'sentado, esperando socorro':'sozinho, passando mal';x.s=1;}}],
  [11,a=>{if(a.h)diz(a.h,um(['Fica sentado, respira devagar. Já estão vindo!','Estou aqui com você. Eles já estão chegando!']),4.5);else diz(a.m,um(['Eu devia… ter atendido… a visita…','Alô? ALÔ? …é a calculadora…']),4);}],
  [18,a=>{if(a.h){a.cal=1;for(const x of a.X){x.m.b.expressao('timido');}diz(a.m,um(['Está passando… obrigado por ficar comigo.','Já está melhor… que susto, minha gente.']),4.6);a.h.fazer('abracar',5,'timido');return;}
   /* ninguém ligou */for(const x of a.X)if(mus(x.m))x.mus=1;a.mo=1;}],
  [25,a=>{a.some=1;for(const x of a.X)x.m.fazer('acenar',4,'sorriso');diz(a.m,um(['Vou direto fazer os exames, prometo!','Coração velho, mas teimoso. Vou ao médico agora! E continuo não querendo visita!']),4.6);const g=ela(a.m);J.mail('Posto de saúde',a.m.nome+' foi '+(g?'socorrida':'socorrido')+' a tempo',a.h.nome+' estava por perto, ligou para a ambulância na hora, e isso fez a diferença. '+(g?'Ela':'Ele')+' passa bem e já reclamou da comida.',a.m);}],
  [27.2,()=>para()]];
 const TX=['Estava '+'só, sem ninguém por perto para chamar a ambulância. ','Não gostava de visita, e desta vez ninguém ouviu. '];
 A.anda=dt=>{const a=A.a;if(a){if(!a.X.length)return;if(E.titulo){para();return;}a.X=a.X.filter(x=>{if(ok(x.m)&&!x.m.fant)return true;apaga(x);return false;});if(!a.X.length){para();return;}a.t+=dt;/* alguém ainda pode aparecer a tempo */if(!a.h&&a.t>2&&a.t<15&&(a.pr=(a.pr||0)-dt)<=0){a.pr=.7;const h=alguem(a.m,7);if(h)socorre(a,h);}
   if(a.mo){/* parte um de cada vez, para cada alma ter a sua despedida */if(!mor().alma&&!mor().pos){const x=a.X[0];if(x.mus){/* músico aguenta no ritmo */const m=x.m;apaga(x);a.X.shift();m.reag=false;m.desc='passeando';m.fazer('comemorar',4,'orgulhoso');diz(m,'Meu coração voltou… e voltou no compasso!');if(!a.X.length)A.a=null;}else if(mor().morre(x.m)){if(mor().alma)mor().alma.tx=um(TX);apaga(x);a.X.shift();if(!a.X.length)A.a=null;}else if((a.es=(a.es||0)+dt)>6){para();return;}}}
   else while(A.a===a&&a.e<PASSOS.length&&a.t>=PASSOS[a.e][0])PASSOS[a.e++][1](a);
   if(A.a!==a)return;for(const x of a.X){x.m.reag=true;x.m.conv=null;if(a.t>7.5&&!x.s){x.s=1;x.m.fazer('infartoChao',99,'triste');}x.c+=((a.cal?1:0)-x.c)*(1-Math.exp(-dt*.9));x.v=Math.max(0,Math.min(1,x.v+(a.some?-dt*.8:dt*1.4)));/* dispara e falha; depois acalma, ou vai parando */const fr=a.mo?.55:1,r=(1.95-.85*x.c+(1-x.c)*.45*Math.sin(a.t*1.9))*fr;x.f+=dt*r;x.O.G.visible=x.v>.01&&!E.ar;poe(x.O,x.m.b,J.cam(),x.f,x.v*(a.mo?.7:1),x.c);
    const k=Math.floor(x.f-.08);if(k!==x.ba){x.ba=k;const d=J.cam().position.distanceTo(x.m.g.position),v=Math.max(0,1-d/26)*x.v;if(v>.05&&!E.ar){J.nota(66,0,.16,.16*v,'sine');J.nota(54,.11/r*1.9,.18,.12*v,'sine');J.nota(1050,0,.05,.012*v,'sine');}}}return;}
  if(E.titulo||E.ar)return;
  /* velho não gosta de visita: chegou perto, leva bronca e vai embora */A.xo-=dt;if(A.xo<=0){A.xo=rnd(3.5,7);const P=[];for(const m of gente)if(m.v.idosa&&solto(m)&&!m.conv&&!m.assentado)for(const q of gente)if(!q.v.idosa&&!q.bebe()&&solto(q)&&!q.conv&&!q.assentado&&q.g.position.distanceTo(m.g.position)<3.4)P.push([m,q]);const c=um(P);if(c){const[m,q]=c,p=m.g.position;m.cam=null;m.virar(q.g.position);m.fazer('discutir',3.6,um(['bravo','emburrado','furioso']));diz(m,um(['Xô! Eu não chamei ninguém!','Visita? Hoje? Nem hoje, nem amanhã!','Já falou oi? Então tchau!','Aqui não é ponto de ônibus!','Trouxe bolo? Deixa o bolo e VAI!','Eu estou ótimo SOZINHO!']),3.4);q.cam=null;q.plano=[];const s=q.g.position.x<p.x?-1:1;q.virar(p);q.fazer('parado',1.5,um(['magoado','surpreso','emburrado']),()=>{q.desc='indo embora da visita';q.andarAte(Math.max(-60,Math.min(60,q.g.position.x+s*rnd(8,13))),q.g.position.z);});E.n_xo=(E.n_xo||0)+1;}}
  if(window.LUTO_&&LUTO_.tema())return;if(E.mundo||J.ocupado()||(J.outro&&J.outro()))return;A.t-=dt;if(A.t<=0){A.t=rnd(45,90);A.faz().then(v=>{if(!v&&!A.a)A.t=rnd(15,30);});}};
 A.limpa=()=>{para();A.t=rnd(25,50);};return A;};
C.objeto=objeto;C.poe=poe;
})();
