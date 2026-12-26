/* Hora de dormir: senta na beirada, boceja, deita, puxa o cobertor com as mãos, vira de lado, respira, acorda, espreguiça, se descobre e arruma a cama.
   Todos os cobertores do lugar são uma malha só; cada um se molda aos ossos de quem está embaixo. */
(() => {
const T3=THREE,PI=Math.PI,S=Math.sin,lim=(x,a,b)=>x<a?a:x>b?b:x,su=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- poses ---------- */
const yc=(b,f)=>b.leito?b.leito.alt/b.esc-b.hipY+f:-b.hipY+f;
Object.assign(POSES,{
 sentarCama:(t,ta,b)=>{const L=b.leito||{},z=L.boceja||0;return{y:yc(b,.05),s:[.06+S(t*1.6)*.015-z*.16,S(t*.5)*.05,0],h:[.06-z*.30,S(t*.45)*.18*(1-z),0],aL:[mix(.42,.30,z),1.14,mix(.70,.55,z)],aR:[mix(.42,1.22,z),mix(1.14,1.02,z),mix(.70,2.25,z)],lL:[1.5,1.45,.05],lR:[1.5,1.45,.05],pe:0};},
 /* k: 0 sentado na beirada, 1 deitado de costas */
 deitar:(t,ta,b)=>{const k=b.leito?b.leito.k:1,q=su(.18,.98,k),l=su(.05,.80,k),m=S(PI*q);return{q:[-PI/2*q,0,0],y:mix(yc(b,.05),yc(b,.092),q),s:[.10*(1-q)+.34*m,0,0],h:[.16*(1-q)+.38*m+.16*q,0,0],aL:[mix(.3,.10,q)-.62*m,mix(1.05,1.02,q),mix(.5,.35,q)],aR:[mix(.3,.10,q)-.62*m,mix(1.05,1.02,q),mix(.5,.35,q)],lL:[1.5*(1-l)+.05,1.45*(1-l)+.06,.05],lR:[1.42*(1-su(.12,.9,k))+.05,1.40*(1-su(.12,.9,k))+.06,.05],pe:0,rapido:20};},
 /* u: 0 mãos lá embaixo na barra do cobertor, 1 cobertor no peito */
 cobrir:(t,ta,b)=>{const u=b.leito?b.leito.u:1,e=su(0,1,u);return{q:[-PI/2,0,0],y:yc(b,.092),s:[mix(.46,.06,e),0,0],h:[mix(.42,.18,e),0,0],aL:[mix(.45,-.02,e),mix(1.38,1.08,e),mix(.05,1.84,e)],aR:[mix(.45,-.02,e),mix(1.38,1.08,e),mix(.05,1.84,e)],lL:[.05,.06,.05],lR:[.05,.06,.05],pe:.85,rapido:20};},
 dormirC:(t,ta,b)=>{const L=b.leito||{lado:0},a=L.lado,k=Math.abs(a),r=S(t*1.45)*.022,f=(x,y)=>mix(x,y,k),i=a>0,n=((b.v&&b.v.nome||'').length)%3,X=[f([-.18,.02,.10][n],.92),f([1.0,1.5,-.35][n],1.12),f([.70,1.44,1.25][n],1.55)],Y=[f([.02,-.16,-.16][n],.62),f([1.5,1.02,1.02][n],1.05),f([1.44,.62,.62][n],1.95)],l1=[f(.05,.86),f(.06,1.22),.05],l2=[f(.05,.50),f(.08,.92),.05];return{q:[-PI/2,a*1.18,0],y:yc(b,.092+.040*k),s:[f(.07,.14)+r,0,0],h:[f(.17,.10)+r*.4,f(.10,0)*(1-k),0],aL:i?Y:X,aR:i?X:Y,lL:i?l2:l1,lR:i?l1:l2,pe:f(.85,.35),rapido:3.4};},
 espreguicar:(t,ta,b)=>{const k=S(PI*lim(ta/1.3,0,1));return{q:[-PI/2,0,0],y:yc(b,.092+.010*k),s:[.07-.20*k,0,S(t*9)*.02*k],h:[.17-.30*k,0,0],aL:[.42+.5*k,mix(1.02,-1.05,k),mix(1.7,.35,k)],aR:[.42+.4*k,mix(1.02,-.95,k),mix(1.7,.55,k)],lL:[.03,.03,.08*k+.03],lR:[.03,.03,.08*k+.03],pe:.7+.3*k,rapido:9};},
 arrumar:(t,ta)=>{const a=S(ta*5.2);return{y:-.012,s:[.42+a*.05,a*.16,0],h:[.12,-a*.10,0],aL:[.98+a*.16,1.05,.32],aR:[.98-a*.16,1.05,.32],lL:[.16,.20,.05],lR:[-.10,.12,.05],rapido:14};}});
/* ---------- cobertor ---------- */
const NU=15,NV=19,NP=NU*NV,V=new T3.Vector3(),C8=[0,2,4,7,10,11,12,13,14,15,16];
window.SONO=J=>{const I={},gente=J.gente;let camas=[],mesh=null,G=null,P,N,qd=0,rel=0;
 const corpo=(L,x,z)=>{let s=0;for(let i=0;i<L.length;i++){const c=L[i],dx=c[3]-c[0],dz=c[5]-c[2],q=dx*dx+dz*dz;let t=q>1e-6?((x-c[0])*dx+(z-c[2])*dz)/q:0;t=t<0?0:t>1?1:t;const a=x-c[0]-dx*t,b=z-c[2]-dz*t,d=Math.sqrt(a*a+b*b),r=c[6],tp=c[1]+(c[4]-c[1])*t+r;if(tp<=0)continue;const f=r*.62+.16+tp*.55;if(d>=f)continue;let k=d<r*.62?1:1-(d-r*.62)/(f-r*.62);k=k*k*(3-2*k);const h=tp*k,h3=h*h*h;s+=h3*h3;}return s>0?Math.pow(s,1/6):0;};
 /* desenha um cobertor: e = quanto está puxado (1 = cama feita), sk = torto, caps = corpo embaixo, maos = quem segura a barra */
 const forma=c=>{const o=c.i*NP,Lb=c.l-(c.bebe?.40:.56),hw=c.w/2+.02,hg=c.bebe?.04:.21,zf=c.l/2-.02,L=c.caps||[],M=c.maos,F=c.i*1.7,am=c.pega||0;
  for(let j=0;j<NV;j++){const t=j/(NV-1);for(let i=0;i<NU;i++){const u=i/(NU-1)*2-1,ee=lim(c.e+c.sk*u*.13*(1-c.e)*2.2,.12,1.02),fo=1-ee,sT=mix(.36,Lb,ee),s=sT*Math.pow(t,1+.95*fo);let z=zf-s;const xr=u*(hw+hg),ov=Math.max(0,Math.abs(xr)-hw),sx=xr<0?-1:1;let x=ov?sx*hw:xr,y=.030+(L.length?corpo(L,x,z):0)+fo*.17*Math.abs(S(t*PI*4.3+u*.9+F))*S(PI*Math.min(1,t*1.02+.04))+.011*S(u*6.3+t*8+F)*S(t*11-u*3+F);
    if(t<.075){const q=1-t/.075;y-=q*q*.10;z+=q*.012;}if(ov){x=sx*(hw+.022+.030*(ov/hg)*(1+.8*S(t*19+u*4+F)));y-=ov*1.02;}
    if(M&&am>.01&&t>.62){const w=su(.62,1,t)*am;for(const h of M){const g=Math.exp(-(((x-h[0])/.20)**2))*w;if(g>.01)y=Math.max(y,mix(y,h[1]+.028,g));}}
    if(j===NV-1){y-=.026;z+=.045;}const k=(o+j*NU+i)*3;P[k]=c.x+x;P[k+1]=c.y+Math.max(y,ov?-.6:.004);P[k+2]=c.z+z;}}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=(o+j*NU+(i?i-1:i))*3,b=(o+j*NU+(i<NU-1?i+1:i))*3,d=(o+(j?j-1:j)*NU+i)*3,f=(o+(j<NV-1?j+1:j)*NU+i)*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[f]-P[d],vy=P[f+1]-P[d+1],vz=P[f+2]-P[d+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1,k=(o+j*NU+i)*3;N[k]=nx/l;N[k+1]=ny/l;N[k+2]=nz/l;}
  const A=G.attributes;for(const q of[A.position,A.normal]){q.addUpdateRange&&q.addUpdateRange(o*3,NP*3);q.needsUpdate=true;}};
 I.monta=()=>{camas=[];mesh=null;const A=CIDADE.camas;if(!A||!A.length||!CIDADE.grupo)return;const n=A.length;P=new Float32Array(n*NP*3);N=new Float32Array(n*NP*3);const cor=new Float32Array(n*NP*3),uv=new Float32Array(n*NP*2),tx=new Float32Array(n*NP),ix=[],K=new T3.Color(),K2=new T3.Color(),TI=SUPERF.TI;G=new T3.BufferGeometry();
  A.forEach((a,q)=>{const es=q%4===1,c={...a,i:q,e:es?rnd(.62,.80):1,sk:es?rnd(-1,1):0,caps:null,maos:null,pega:0,arr:es?rnd(20,70):0,q:null};c.alvo=c.e;camas.push(c);const pt=q%5,k0=a.k,k1=misturar(k0,'#ffffff',.55),k2=misturar(k0,'#2a1030',.22),ly=[TI.gomo,TI.la,TI.gomo,TI.tecido,TI.la][pt];
   for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const o=q*NP+j*NU+i,t=j/(NV-1),li=t>.90?'#fffaf0':t>.84?k2:pt===1?((j>>1)%2?k0:k1):pt===3?((i>>1)%2?k0:misturar(k0,'#ffffff',.22)):pt===4?(((j>>1)+(i>>1))%2?k0:k1):k0;K.set(li);cor[o*3]=K.r;cor[o*3+1]=K.g;cor[o*3+2]=K.b;uv[o*2]=(i/(NU-1)-.5)*(a.w+.42);uv[o*2+1]=t*(a.l-.5);tx[o]=t>.86?TI.tecido:ly;}
   for(let j=0;j<NV-1;j++)for(let i=0;i<NU-1;i++){const o=q*NP+j*NU+i;ix.push(o,o+1,o+NU,o+1,o+NU+1,o+NU);}});
  G.setAttribute('position',new T3.BufferAttribute(P,3).setUsage(T3.DynamicDrawUsage));G.setAttribute('normal',new T3.BufferAttribute(N,3).setUsage(T3.DynamicDrawUsage));G.setAttribute('color',new T3.BufferAttribute(cor,3));G.setAttribute('uv',new T3.BufferAttribute(uv,2));G.setAttribute('tx',new T3.BufferAttribute(tx,1));G.setIndex(ix);
  camas.forEach(forma);mesh=new T3.Mesh(G,texturizar(new T3.MeshStandardMaterial({vertexColors:true,side:2,roughness:.95}),.8,'uv'));mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;CIDADE.grupo.add(mesh);};
 I.cama=(x,z,r=1.2)=>{let m=null,d=r;for(const c of camas){const q=Math.hypot(c.x-x,c.z-z);if(q<d){d=q;m=c;}}return m;};I.camas=()=>camas;
 I.pode=(m,o)=>{if(!mesh||!mesh.parent)return false;const c=I.cama(o.x,o.z,o.bebe?.9:1.2);return!!c&&!c.q&&!!c.bebe===!!o.bebe;};
 /* os ossos de quem dorme viram roliços embaixo do pano */
 const pesa=(c,m)=>{const b=m.b,O=b.ossos,k=b.esc/1.9,p={},nz=1+.055*S(b.t*1.45);for(const i of C8){O[i].getWorldPosition(V);p[i]=[V.x-c.x,V.y-c.y,V.z-c.z];}const cp=(a,d,r,ya=0,yb=0)=>[p[a][0],p[a][1]+ya,p[a][2],p[d][0],p[d][1]+yb,p[d][2],r*k];
  c.caps=[cp(2,0,.165*nz),cp(11,12,.112),cp(14,15,.112),cp(12,13,.088),cp(15,16,.088)];for(const i of[13,16]){/* do tornozelo até a ponta do pé */V.set(0,-.02,.13);O[i].localToWorld(V);c.caps.push([p[i][0],p[i][1],p[i][2],V.x-c.x,V.y-c.y,V.z-c.z,.082*k]);}c.mp=[p[7],p[10]];};
 const vai=(s,f)=>{s.f=f;s.t=0;};
 I.deita=(m,o,T,exp,fim)=>{const c=I.cama(o.x,o.z),l=o.livre||[c.x,c.z+c.l/2+.5],b=m.b,lat=Math.abs(l[0]-c.x)>.5?Math.sign(l[0]-c.x):0,N0=c.z-c.l/2+(c.bebe?.40:.60),hz=N0+(b.J[4][1]-b.J[0][1])*b.esc;c.q=m;m.assentado=l;m.dormindo=1;b.leito={alt:c.y,k:0,u:0,lado:0,boceja:0};
  m.sn={c,o,T,exp,f:'',t:0,lat,P0:[l[0],l[1]],P1:lat?[c.x+lat*(c.w/2-.06),c.z+.10]:[c.x,c.z+c.l/2-.10],P2:[c.x,hz],ry:lat?lat*PI/2:0,al:0,tv:rnd(4,9),zz:rnd(1.5,4),bebe:!!c.bebe};
  m.fazer(c.bebe?'dormirC':'parado',1e6,c.bebe?'dormindo':m.b.exp,()=>{});m.acao.fim=()=>{};m.sn.fim=fim;if(c.bebe){m.g.position.set(c.x,0,hz);m.alvoR=0;m.g.rotation.y=0;b.leito.k=1;c.alvo=.72;vai(m.sn,'dorme');}else vai(m.sn,'vira');};
 I.larga=m=>{const s=m.sn;if(!s)return;const c=s.c;m.sn=null;m.dormindo=0;m.b.leito=null;if(c.q===m){c.q=null;c.caps=null;c.maos=null;c.pega=0;if(!s.feita){c.alvo=rnd(.50,.74);c.sk=rnd(-1,1);c.arr=rnd(18,45);}}};
 const passo=(m,dt)=>{const s=m.sn,c=s.c,b=m.b,L=b.leito,g=m.g,p=g.position,put=(a,d,k)=>{p.x=mix(a[0],d[0],k);p.z=mix(a[1],d[1],k);p.y=0;},vira=r=>{let a=r-g.rotation.y;a=Math.atan2(S(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*8);m.alvoR=undefined;};if(m.acao)m.acao.t=1e6;s.t+=dt;const t=s.t;c.maos=null;c.pega=0;
  switch(s.f){
   case'vira':b.animar('parado');vira(s.ry);if(t>.5){vai(s,'senta');b.expressao('sono');if(c.alvo>.8){c.alvo=.46;c.sk=(s.lat||1)*.5;c.vel=3.2;}}break;
   case'senta':b.animar('sentarCama');vira(s.ry);put(s.P0,s.P1,su(0,.7,t));if(t>.95)vai(s,'boceja');break;
   case'boceja':b.animar('sentarCama');put(s.P1,s.P1,0);L.boceja=su(.1,.45,t)*(1-su(1.0,1.4,t));if(t>.3&&!s.bo){s.bo=1;b.expressao(ROSTO.lista.bocejo?'bocejo':'sono');}if(t>1.5){L.boceja=0;vai(s,'deita');b.expressao('sono');}break;
   case'deita':{const k=lim(t/1.35,0,1);L.k=k;b.animar('deitar');put(s.P1,s.P2,su(.1,.95,k));const r=s.ry*(1-su(0,.62,k));g.rotation.y=r;m.alvoR=undefined;if(k>=1){vai(s,'cobre');}break;}
   case'cobre':{b.animar('cobrir');put(s.P2,s.P2,0);g.rotation.y=0;const u=lim((t-.35)/1.25,0,1);L.u=u;c.pega=su(.12,.38,t)*(1-su(1.62,1.95,t));c.segue=1;if(t>1.95){c.segue=0;c.alvo=c.e;c.sk*=.3;vai(s,'dorme');b.expressao('dormindo');m.desc=s.o.d2||'dormindo';}break;}
   case'dorme':{b.animar('dormirC');g.rotation.y=0;m.alvoR=undefined;s.tv-=dt;if(s.tv<0){s.tv=rnd(6,14);s.al=s.bebe?0:s.al?0:Math.random()<.5?1:-1;}L.lado+=(s.al-L.lado)*Math.min(1,dt*1.6);p.x=c.x-L.lado*.06;p.z=s.P2[1];p.y=0;s.zz-=dt;if(s.zz<0){s.zz=rnd(3.2,6);if(!s.bebe||Math.random()<.4)J.simbolo(m,Math.random()<.5?'z':'Z','#7ab0ff');}if(t>s.T){if(s.bebe){const f=s.fim;s.feita=0;f&&f();return;}vai(s,'espreg');b.expressao(ROSTO.lista.bocejo?'bocejo':'sono');}break;}
   case'espreg':L.lado+=(0-L.lado)*Math.min(1,dt*7);p.x=c.x-L.lado*.06;b.animar(Math.abs(L.lado)>.25&&t<.5?'dormirC':'espreguicar');if(t>1.5){L.lado=0;vai(s,'descobre');b.expressao('neutro');}break;
   case'descobre':b.animar('cobrir');L.u=1-lim((t-.25)/.85,0,1);c.pega=su(.08,.25,t)*(1-su(1.0,1.2,t));c.segue=1;if(t>1.2){c.segue=0;c.alvo=c.e;c.sk=(s.lat||1)*.6;vai(s,'ergue');}break;
   case'ergue':{const k=1-lim(t/1.2,0,1);L.k=k;b.animar('deitar');put(s.P1,s.P2,su(.1,.95,k));g.rotation.y=s.ry*(1-su(0,.62,k));m.alvoR=undefined;if(k<=0){vai(s,'pe');b.expressao(['sorriso','feliz','sono','neutro'][Math.random()*4|0]);}break;}
   case'pe':if(!s.rb){s.rb=1;m.robe&&m.robe();}b.animar(t<.35?'sentarCama':'parado');put(s.P1,s.P0,su(.35,.85,t));if(t>.9){vai(s,'arruma');c.caps=null;}break;
   case'arruma':{c.caps=null;put(s.P0,s.P0,0);vira(s.lat?-s.lat*PI/2:PI);if(t>.35){b.animar('arrumar');c.alvo=1;c.vel=1.15;c.sk*=Math.exp(-dt*2.4);}if(t>1.9){s.feita=1;c.e=c.alvo=1;c.sk=0;forma(c);const f=s.fim;f&&f();}break;}}};
 /* edredom com vida própria (a soneca de casal usa) */I.monte=(c,L)=>{if(L){c.vivo=1;c.caps=L;c.alvo=1;c.vel=6;c.sk=0;}else if(c.vivo){c.vivo=0;c.caps=null;c.alvo=rnd(.5,.7);c.vel=2;c.sk=rnd(-1,1);c.arr=rnd(12,30);}};
 I.anda=dt=>{if(!mesh)return;if(!mesh.parent){mesh=null;camas=[];return;}qd++;const cam=J.cam(),cx=cam.position.x;
  for(const m of gente)if(m.sn)passo(m,dt);
  for(const c of camas){const m=c.q;if(m&&(!m.sn||m.sn.c!==c||!gente.includes(m))){c.q=null;c.caps=null;c.maos=null;c.pega=0;}
   if(!m&&c.arr>0){c.arr-=dt;if(c.arr<=0){c.alvo=1;c.vel=.7;}}
   const f=m&&m.sn?m.sn.f:'',lon=Math.abs(c.x-cx)>24,ativo=!!f&&!/vira|senta|boceja|pe/.test(f);let muda=c.vivo&&!lon?1:0;
   if(ativo&&m.sn&&f!=='arruma'){if(!lon&&(f!=='dorme'||(qd+c.i)%2===0||Math.abs(m.b.leito.lado-m.sn.al)>.05)){pesa(c,m);muda=1;}}
   if(c.segue&&m&&c.mp){/* a barra vai junto com as mãos */c.maos=c.mp;const z=(c.mp[0][2]+c.mp[1][2])/2-.02,Lb=c.l-.56,e=lim((c.l/2-.02-z-.36)/(Lb-.36),.30,.93);c.e+=(e-c.e)*Math.min(1,dt*(6+20*c.pega));muda=1;}
   else if(Math.abs(c.e-c.alvo)>.002){c.e+=(c.alvo-c.e)*Math.min(1,dt*(c.vel||2.4));if(!f&&c.alvo===1)c.sk*=Math.exp(-dt*2);muda=1;}
   if(muda)forma(c);}};
 return I;};
})();
