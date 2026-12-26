/* Rotina: comer mordida por mordida, portas que abrem e fecham, ferramentas de trabalho e barriga de grávida */
(() => {
const T3=THREE,PI=Math.PI,S=Math.sin,K=Math.cos,P0=Boneco.prototype,lim=(x,a,b)=>x<a?a:x>b?b:x,su=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t;
/* ---------- comer: leva à boca, morde, baixa e mastiga ---------- */
const CIC=2.5,BOCA=[1.18,.52,2.30],PRATO=[.72,.98,1.50];
const leva=ta=>{const u=(ta%CIC)/CIC;return su(0,.20,u)*(1-su(.34,.54,u));};
POSES.escovar=POSES.comer;
POSES.comer=(t,ta=t)=>{const k=leva(ta),u=(ta%CIC)/CIC,m=u>.34&&u<.95?S(t*17)*.022:0,mo=su(.18,.24,u)*(1-su(.27,.34,u));return{y:S(t*1.9)*.003,s:[.04+.05*k+mo*.03,S(t*.9)*.04,0],h:[.02+.10*k+mo*.10+m,S(t*.7)*.10*(1-k),S(t*1.1)*.05*(1-k)],aL:[.42,1.12,1.25],aR:[0,1,2].map(i=>mix(PRATO[i],BOCA[i],k)),lL:[.02,.04],lR:[0,.04],rapido:14};};
const at=P0.atualizar;P0.atualizar=function(dt,longe){at.call(this,dt,longe);
 if(this.anim!=='comer'){if(this.mast){this.mast=0;this.nMo=0;if(!(this.falando>0))this.redesenhar();}return;}if(longe)return;
 const u=(this.ta%CIC)/CIC,n=this.ta/CIC|0,f=u<.13?'':u<.24?'falaA':u<.34?'calma':u<.95?((this.ta*5.2|0)%2?'falaE':'calma'):'';
 if(this.falando>0)return;const q=f||'calma';if(q!==this.mast){this.mast=q;this.redesenhar(null,q);}
 /* a cada mordida a comida diminui */const c=this.naMao;if(u>.26&&this.mordN!==n){this.mordN=n;if(c&&c.userData.comida){c.userData.mo=(c.userData.mo||0)+1;c.scale.setScalar(Math.max(.34,1-c.userData.mo*.15));}this.mordeu=1;}};
/* ---------- mão na maçaneta, mão na barriga e gestos de trabalho ---------- */
POSES.abrirPorta=(t,ta=0)=>{const k=su(0,.22,ta),e=su(.22,.6,ta);return{s:[.05+.05*e,-.12*k+.16*e,0],h:[.06,-.10*k,0],aL:[.04,1.24,.3],aR:[.92*k+.16*e,mix(1.28,.98,k)+.12*e,mix(.28,.85,k)-.45*e],lL:[.12*e,.10],lR:[-.08*e,.04],rapido:16};};
POSES.barriga=t=>({y:S(t*1.6)*.003,s:[-.07,S(t*.6)*.07,0],h:[.26+S(t*.8)*.06,S(t*.5)*.10,S(t*.7)*.06],aL:[.44+S(t*1.7)*.05,1.02,1.62],aR:[.44+S(t*1.7+1)*.07,1.02,1.62],lL:[.02,.05],lR:[-.02,.05]});
POSES.varrer=t=>({y:-.004,s:[.16,S(t*3.2)*.22,0],h:[.18,-S(t*3.2)*.12,0],aL:[.78+S(t*3.2)*.10,.98,1.0],aR:[.62+S(t*3.2)*.18,1.0,1.1],lL:[.08+S(t*3.2)*.05,.10],lR:[-.08,.06]});
POSES.martelar=t=>{const u=(t*1.7)%1,k=u<.6?su(0,.6,u):1-su(.6,.74,u);return{s:[.12-.10*k,-.08*k,0],h:[.20-.08*k,0,0],aL:[.70,1.0,1.1],aR:[.72+1.05*k,.92,1.15+.55*k],lL:[.10,.10],lR:[-.06,.05],rapido:26};};
POSES.mexer=t=>({s:[.10,S(t*2)*.05,0],h:[.24,S(t*.8)*.10,0],aL:[.62,1.02,1.25],aR:[.80+S(t*5)*.09,.98+K(t*5)*.09,1.18+S(t*5+1)*.12],lL:[.04,.05],lR:[-.02,.04]});
POSES.atender=t=>{const k=su(.4,.9,.5+.5*S(t*1.3));return{s:[.05+.06*k,S(t*.6)*.10,0],h:[.08+.08*S(t*2.6),S(t*.6)*.16,0],aL:[.46,1.08,1.3],aR:[.66+.32*k,1.0,1.25-.55*k],lL:[.02,.04],lR:[-.02,.03]};};
/* ferramentas na mão */
const cil=(a,b,h,k,x=0,y=0,z=0,n=10)=>malha(new T3.CylinderGeometry(a,b,h,n),k,x,y,z),cx=(a,b,c,k,x=0,y=0,z=0)=>malha(new T3.BoxGeometry(a,b,c),k,x,y,z);
const FER={vassoura:g=>{g.add(cil(.009,.009,.62,'#c08a4c',0,-.10,.03),cx(.13,.05,.045,'#e8323f',0,-.42,.03),cx(.15,.09,.05,'#ffd86a',0,-.48,.03));},
 martelo:g=>{const a=cil(.010,.011,.20,'#c08a4c',.02,.02,.03);a.rotation.x=PI/2;g.add(a,cx(.045,.09,.045,'#8a92a4',.02,.02,.13));},
 colher:g=>{const p=cil(.075,.062,.06,'#8a92a4',-.07,-.07,.06,16),c=cil(.006,.006,.18,'#c08a4c',.0,.02,.05);c.rotation.z=.35;g.add(p,c,cil(.066,.066,.01,'#ff9a4a',-.07,-.038,.06,16));},
 maleta:g=>g.add(cx(.17,.12,.05,'#7a4a2a',.01,-.10,0),cx(.06,.02,.02,'#e8b84a',.01,-.03,0)),
 livro:g=>g.add(cx(.12,.02,.15,'#2f7fe0',.0,.01,.05),cx(.11,.012,.14,'#fffdf4',.0,.024,.05)),
 regador:g=>{const b=cil(.012,.018,.15,'#36b37e',.02,.0,.14);b.rotation.x=1.05;g.add(cil(.055,.06,.10,'#36b37e',.02,-.05,.04,14),b);},
 tesoura:g=>{for(const s of[-1,1]){const l=cx(.008,.10,.004,'#d8dee8',s*.008,.06,.03);l.rotation.z=s*.16;g.add(l,malha(new T3.TorusGeometry(.017,.005,6,12),'#e8323f',s*.018,-.006,.03));}},
 estetoscopio:g=>{const t=malha(new T3.TorusGeometry(.05,.006,6,16,4.6),'#2a3a5a',.0,-.03,.04);g.add(t,cil(.02,.02,.012,'#d8dee8',.05,-.06,.04,14));},
 bandeja:g=>g.add(cil(.11,.11,.012,'#d8dee8',0,.03,.05,20),cil(.025,.02,.06,'#ff8fc0',-.03,.065,.05),cil(.025,.02,.06,'#ffd21f',.04,.065,.04)),
 pincel:g=>{const a=cil(.005,.007,.17,'#c08a4c',.0,.05,.03);g.add(a,cil(.003,.010,.03,'#e8323f',0,.145,.03));},
 pao:g=>{const a=malha(new T3.SphereGeometry(.05,12,8),'#d8954a',.0,.0,.05);a.scale.set(1,.7,1.7);g.add(a);},
 bola:g=>g.add(malha(new T3.SphereGeometry(.07,14,10),'#ffffff',0,-.05,.05)),
 microfone:g=>g.add(cil(.012,.009,.12,'#2a2c36',0,.03,.04),malha(new T3.SphereGeometry(.024,12,8),'#8a92a4',0,.10,.04))};
window.FERRAMENTA=n=>{if(!FER[n])return null;const g=new T3.Group();FER[n](g);return g;};
/* ---------- barriga: empurra o próprio corpo e a roupa, sem peça solta ---------- */
const incha=b=>{const f=b.barr||0;b.corpo.traverse(m=>{if(!m.isSkinnedMesh||!m.geometry.attributes.skinIndex)return;let U=m.userData;if(U.gB&&m.geometry!==U.gB)U.gB=null;if(f<.01&&!U.gB)return;
 if(!U.gB){const o=m.geometry,g=new T3.BufferGeometry();for(const k in o.attributes)g.attributes[k]=o.attributes[k];g.setAttribute('position',o.attributes.position.clone());if(o.attributes.normal)g.setAttribute('normal',new T3.BufferAttribute(new Float32Array(o.attributes.position.count*3),3));g.setIndex(o.index);g.boundingSphere=o.boundingSphere;U.gO=o;U.gB=g;m.geometry=g;}
 const J=b.J,p0=U.gO.attributes.position,n0=U.gO.attributes.normal,p=U.gB.attributes.position,n=U.gB.attributes.normal,e=J[2][1]-J[0][1],yc=J[0][1]+e*.42,rx=e*.86,ry=e*.72,am=e*.80*f;
 for(let i=0;i<p0.count;i++){const x=p0.getX(i),y=p0.getY(i),z=p0.getZ(i),u=x/rx,v=(y-yc)/(y>yc?ry*1.06:ry*.86),d=u*u+v*v;let q=0;if(d<2.6&&Math.abs(x)<e*1.6)q=Math.exp(-d*1.25)*su(J[0][2]-e*.18,J[0][2]+e*.40,z)*su(2.6,1.9,d);p.setXYZ(i,x*(1+q*f*.22),y-q*am*.10,z+q*am);
  if(n){let a=n0.getX(i),c=n0.getY(i),g=n0.getZ(i);if(q>.001){a+=q*am*2.5*x/(rx*rx);c+=q*am*2.5*(y-yc)/(ry*ry);}const l=Math.hypot(a,c,g)||1;n.setXYZ(i,a/l,c/l,g/l);}}
 p.needsUpdate=true;if(n)n.needsUpdate=true;});};
P0.gravida=function(f){f=Math.round(lim(f,0,1)*40)/40;if(f===(this.barr||0))return;this.barr=f;incha(this);};
const ve=P0.vestir;P0.vestir=function(v){ve.call(this,v);if(this.barr)incha(this);};
/* ---------- portas ---------- */
window.PORTAS=J=>{const I={};let L=[],G=[],gr=null;
 const folha=(p,s)=>{const g=new T3.Group(),w=p.w/2,m=p.baixa,k=p.cor,c2=misturar(k,'#ffffff',.55),h=p.h;g.position.set(p.x+s*w,0,p.z);const F=new T3.Group();F.position.x=-s*w/2;F.add(cx(w-.02,h,.07,k,0,h/2+.03,0));
  if(m){for(const y of[.28,.72])F.add(cx(w-.16,h*.32,.085,c2,0,h*y+.03,0));}else{F.add(cx(w-.20,h*.34,.085,c2,0,h*.24,0));const v=new T3.Mesh(new T3.BoxGeometry(w-.24,h*.36,.085),new T3.MeshStandardMaterial({color:'#aee4ff',roughness:.12,emissive:'#7ac8f0',emissiveIntensity:.18}));v.position.set(0,h*.70,0);F.add(v,cx(.03,h*.36,.095,'#ffffff',0,h*.70,0),cx(w-.24,.03,.095,'#ffffff',0,h*.70,0));}
  for(const z of[-1,1])F.add(malha(new T3.SphereGeometry(.045,12,8),'#e8b84a',-s*(w/2-.10),m?h*.62:h*.46,z*.065));g.add(F);g.userData.s=s;return g;};
 I.monta=()=>{L=[];G=[];gr=null;const A=CIDADE.portas;if(!A||!A.length)return;gr=new T3.Group();CIDADE.grupo.add(gr);
  for(const p of A){const f=[folha(p,-1),folha(p,1)];f.forEach(q=>gr.add(q));L.push({...p,f,k:0,v:0,som:0});}
  for(const o of CIDADE.obj)if(o.tipo==='geladeira'&&o.porta){const g=new T3.Group(),k=o.porta.cor;g.position.set(o.porta.x+.41,0,o.porta.z);g.add(cx(.80,1.68,.07,k,-.41,.92,.02),cx(.045,.5,.05,'#8f95a8',-.74,1.05,.08),cx(.78,.02,.075,misturar(k,'#000000',.18),-.41,1.28,.022));const l=new T3.Mesh(new T3.PlaneGeometry(.74,1.6),new T3.MeshBasicMaterial({color:'#fff6d0'}));l.position.set(-.41-0,.92,-.03);l.visible=false;gr.add(g);g.updateMatrixWorld();l.position.set(o.porta.x,.92,o.porta.z-.012);gr.add(l);G.push({o,g,l,k:0,t:0});}};
 const abre=m=>{m.abreP=.62;m.b.ta=0;m.b.animar('abrirPorta');};
 I.anda=(dt)=>{if(gr&&!gr.parent){gr=null;L=[];G=[];}
  for(const d of L){let perto=0;for(const m of J.gente){if(!m.g.visible)continue;const p=m.g.position,dx=p.x-d.x,dz=p.z-d.z;if(Math.abs(dx)>d.w*.8||Math.abs(dz)>1.7)continue;const P=m.portaZ&&m.portaZ.d===d?m.portaZ:null,ad=Math.abs(dz),la=Math.sign(dz)||1;
    if(d.k<.04)d.sent=-la;if(ad<.62)perto=1;
    if(m.cam&&!m.abreP){const w=m.cam[m.ci],vai=w&&(w[1]-d.z)*dz<0;/* chega na porta fechada: para, põe a mão e empurra */if(vai&&!P&&ad<.80&&ad>.18){m.portaZ={d,la};if(d.k<.35&&!m.bebe()&&m.ma!=='correr'&&m.ma!=='panico')abre(m);perto=1;}
     /* passou e não vem ninguém: volta e fecha */else if(P&&P.la!==la&&ad>.70&&!P.f){P.f=1;const vem=J.gente.some(q=>q!==m&&q.g.visible&&Math.abs(q.g.position.x-d.x)<d.w&&Math.abs(q.g.position.z-d.z)<1.6);if(!vem&&!m.bebe()&&m.ma!=='correr'&&m.ma!=='panico'){m.abreP=.55;m.b.ta=0;m.b.animar('abrirPorta');m.alvoR=Math.atan2(d.x-p.x,d.z-p.z);d.fecha=.2;}}}
    if(P&&P.la===la&&m.abreP)perto=1;if(P&&!P.f)perto=1;}
   for(const m of J.gente)if(m.portaZ&&m.portaZ.d===d&&(Math.abs(m.g.position.z-d.z)>1.7||Math.abs(m.g.position.x-d.x)>d.w))m.portaZ=null;
   if(!perto)for(const b of BICHOS.l){const p=b.g.position;if(b.g.visible&&Math.abs(p.x-d.x)<d.w*.7&&Math.abs(p.z-d.z)<.9){perto=1;break;}}
   /* mola com um tiquinho de balanço no fim */const al=perto?1:0;d.v+=((al-d.k)*(al?46:30)-d.v*(al?9:8.4))*Math.min(dt,.04);d.k+=d.v*Math.min(dt,.04);if(d.k<0){d.k=0;if(d.v<-.6&&J.perto(d))J.som('tec');d.v=0;}if(al!==d.al){d.al=al;if(al&&J.perto(d))J.som('bip');}
   d.f.forEach(f=>f.rotation.y=f.userData.s*d.k*1.62*(d.sent||1));}
  for(const q of G){const m=q.o.uso,on=m&&m.acao&&m.b.anim==='comer'&&Math.hypot(m.g.position.x-q.o.x,m.g.position.z-q.o.z)<.8;q.t=on?q.t+dt:0;const al=on&&q.t<1.7?1:0;q.k+=(al-q.k)*(1-Math.exp(-dt*7));q.g.rotation.y=q.k*1.75;q.l.visible=q.k>.04;}};
 I.passo=(m,dt)=>{if(!(m.abreP>0))return false;m.abreP-=dt;if(m.abreP<=0){m.abreP=0;return false;}m.b.animar('abrirPorta');return true;};return I;};
})();
