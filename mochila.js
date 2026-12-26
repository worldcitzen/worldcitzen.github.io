/* Mochilinha escolar: saco de lona estufado, com caimento, bolso, zíper de dentinhos, vivo na costura, garrafinha na rede e alças
   acolchoadas que passam por cima do ombro da pessoa (o caminho é medido no corpo e na roupa dela). */
(()=>{
const T3=THREE,PI=Math.PI,S=Math.sin,C=Math.cos,V=(x,y,z)=>new T3.Vector3(x,y,z),lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*(3-2*x);};
const W=.150,H=.186,DF=.058,DB=.016,N=2.7,sg=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
/* silhueta: cúpula larga em cima, cantos menores embaixo, barriga onde o peso cai */
const larg=t=>{let k=1;if(t>.60)k=Math.pow(Math.max(0,1-Math.pow((t-.60)/.40,2.35)),1/2.35);if(t<.15)k=Math.pow(Math.max(0,1-Math.pow((.15-t)/.15,2.5)),1/2.5);return W/2*k*(1.045-.12*t);};
const fundo=t=>{let k=1;if(t>.52)k=Math.pow(Math.max(0,1-Math.pow((t-.52)/.48,2.1)),1/1.9);if(t<.20)k=Math.pow(Math.max(0,1-Math.pow((.20-t)/.20,2.3)),1/2.3);return DF*k*(.92+.22*Math.exp(-(((t-.27)/.24)**2)));};
const costas=t=>{let k=1;if(t>.80)k=Math.sqrt(Math.max(0,1-((t-.80)/.20)**2));if(t<.12)k=Math.sqrt(Math.max(0,1-((.12-t)/.12)**2));return DB*k;};
/* rugas macias de pano: nascem nos cantos e onde o bolso repuxa */
const ruga=(x,y)=>{const t=y/H+.5,u=x/W;return .0011*S(u*19+t*7+1.2*S(t*9))*su(.9,.1,t)+.0016*S((u*.8+t)*31+S(u*7)*1.4)*Math.exp(-(((t-.10)/.13)**2))+.0013*S(t*26-Math.abs(u)*13)*su(.22,.46,Math.abs(u))*su(.95,.45,t);};
const pele=(x,y)=>{const t=lim(y/H+.5),a=larg(t),q=lim(Math.abs(x)/Math.max(1e-5,a));return fundo(t)*Math.pow(Math.max(0,1-Math.pow(q,N)),1/N)+ruga(x,y)*lim(1.6*(1-q));};
/* ---------- peças ---------- */
const peca=()=>({P:[],U:[],K:[],I:[]});
const grade=(o,nu,nv,f,vira)=>{const b=o.P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const r=f(i/nu,j/nv);o.P.push(r[0],r[1],r[2]);o.U.push(r[3]??0,r[4]??0);o.K.push(r[5]??1);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,c=a+nu+1;vira?o.I.push(a,c,a+1,a+1,c,c+1):o.I.push(a,a+1,c,a+1,c+1,c);}};
/* fita ou cordão ao longo de um caminho: w = meia largura, e = meia espessura, fora(p) diz para onde fica o lado de cima */
const fita=(o,L,fora,w,e,n=8,laco=false,kf,p=3)=>{const M=L.length,b=o.P.length/3;let s=0;for(let i=0;i<M;i++){const a=L[laco?(i-1+M)%M:Math.max(0,i-1)],c=L[laco?(i+1)%M:Math.min(M-1,i+1)],t=c.clone().sub(a).normalize(),u=fora(L[i],i/(M-1)).clone();u.addScaledVector(t,-u.dot(t)).normalize();const l=u.clone().cross(t).normalize(),ww=typeof w==='function'?w(i/(M-1)):w,ee=typeof e==='function'?e(i/(M-1)):e;if(i)s+=L[i].distanceTo(L[i-1]);for(let j=0;j<=n;j++){const q=j/n*2*PI,x=sg(C(q),2/p)*ww,y=sg(S(q),2/p)*ee;o.P.push(L[i].x+l.x*x+u.x*y,L[i].y+l.y*x+u.y*y,L[i].z+l.z*x+u.z*y);o.U.push(x*50,s*50);o.K.push(kf?kf(i,j,x/ww,y/ee):1);}}
 const R=laco?M:M-1;for(let i=0;i<R;i++)for(let j=0;j<n;j++){const a=b+i*(n+1)+j,c=b+((i+1)%M)*(n+1)+j;o.I.push(a,c,a+1,a+1,c,c+1);}
 if(!laco)for(const k of[0,M-1]){const m=o.P.length/3;o.P.push(L[k].x,L[k].y,L[k].z);o.U.push(0,0);o.K.push(1);for(let j=0;j<n;j++){const a=b+k*(n+1)+j;k?o.I.push(m,a,a+1):o.I.push(m,a+1,a);}}};
const bola=(o,x,y,z,rx,ry,rz,n=10,k=1)=>grade(o,n*2,n,(u,v)=>{const a=u*2*PI,b=v*PI;return[x+rx*S(b)*C(a),y+ry*C(b),z+rz*S(b)*S(a),u*4,v*4,k];});
const geo=o=>{const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(o.P,3));g.setAttribute('uv',new T3.Float32BufferAttribute(o.U,2));g.setIndex(o.I);g.computeVertexNormals();return g;};
/* costura fechada: a primeira e a última coluna têm o mesmo lugar, então dividem a normal */
const solda=g=>{const p=g.attributes.position,n=g.attributes.normal,M=new Map();for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)*2e5)+','+Math.round(p.getY(i)*2e5)+','+Math.round(p.getZ(i)*2e5),a=M.get(k);if(a)a.push(i);else M.set(k,[i]);}for(const L of M.values()){if(L.length<2)continue;let x=0,y=0,z=0;for(const i of L){x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i);}const l=Math.hypot(x,y,z)||1;if(l<.2)continue;for(const i of L)n.setXYZ(i,x/l,y/l,z/l);}return g;};
const contorno=(kx,ky,f,n=88)=>{const L=[];for(let i=0;i<n;i++){const q=i/n*2*PI;L.push(f(C(q),S(q)));}return L;};
/* o saco inteiro, de frente para +z. Devolve peças separadas por papel, para cada um pintar como quiser */
const saco=()=>{const O={pano:peca(),forro:peca(),vivo:peca(),fita:peca(),metal:peca(),dente:peca(),enfeite:peca(),miolo:peca(),rede:peca(),garrafa:peca(),tampa:peca()};
 /* corpo */const linha=v=>.5-.5*C(v*PI);
 const corpo=(o,t0,t1,nv,ex=0)=>grade(o,56,nv,(u,v)=>{const t=t0+(t1-t0)*(t0===0&&t1===1?linha(v):v),q=u*2*PI-PI/2,a=larg(t)+ex,c=C(q),s=S(q),x=a*sg(c,2/N),y=(t-.5)*H,z=s>0?(fundo(t)+ex)*Math.pow(s,2/N)+ruga(x,y)*lim(s*1.5)+ex*.3:-(costas(t)+ex)*Math.pow(-s,2/3.4);
   const ao=(1-.30*su(.16,.0,t))*(s>0?1:.72)*(1-.22*Math.exp(-(((t-.60)/.035)**2))*su(.2,.8,s));return[x,y,z,u*22,t*9,ao];});
 corpo(O.pano,0,1,44);
 /* fundo reforçado, de outra cor, com a borda um tico para fora */corpo(O.forro,.004,.17,12,.0011);
 /* vivo: cordãozinho na costura da frente, e outro na beirada do fundo */
 const beira=n=>{const L=[];for(let i=0;i<n;i++){const q=i/n*2*PI,t=.5-.5*C(q),x=larg(t)*.90*(S(q)<0?-1:1),y=(t-.5)*H*.93-.001;L.push(V(x,y,pele(x,y)+.0004));}const c=new T3.CatmullRomCurve3(L,true,'centripetal').getSpacedPoints(120);c.pop();return c;};
 fita(O.vivo,beira(96),p=>V(p.x*.4,p.y*.3,.06),.0019,.0019,6,true,null,2);
 {const L=[];for(let i=0;i<=48;i++){const q=i/48*2*PI-PI/2,a=larg(.17)+.001,s=S(q);L.push(V(a*sg(C(q),2/N),(.17-.5)*H,s>0?(fundo(.17)+.0012)*Math.pow(s,2/N):-(costas(.17)+.001)*Math.pow(-s,2/3.4)));}L.pop();fita(O.vivo,L,p=>V(p.x,0,p.z),.0013,.0013,5,true,null,2);}
 /* zíper grande: faixa escura que sobe pela lateral, dá a volta na cúpula e desce do outro lado; os dentinhos ficam no meio dela */
 {const Z=[],n=150;for(let i=0;i<=n;i++){const q=-.42+(PI+.84)*i/n,t=.52+.48*S(q)*.985,a=larg(lim(t)),d=fundo(lim(t)),th=.62;let x=C(q)>0?a:-a,y=(lim(t)-.5)*H;const kx=Math.min(1,Math.abs(C(q))*1.35);x=Math.sign(C(q))*a*Math.pow(C(th*.55),2/N)*Math.min(1,kx+.0);const s=S(th*.8);Z.push(V(x,y,d*Math.pow(s,2/N)*.86));}
  const P=[];for(let i=0;i<=120;i++){const q=-.36+(PI+.72)*i/120,c=C(q),s=S(q),k=.985,t=.54+.455*(s>0?Math.pow(s,.86):s*1.0),a=larg(lim(t)),y=(lim(t)-.5)*H,x=sg(c,2/3.0)*W/2*1.0,xx=Math.sign(c)*Math.min(Math.abs(x),a*k),zz=fundo(lim(t))*Math.pow(Math.max(0,1-Math.pow(lim(Math.abs(xx)/Math.max(1e-5,a)),N)),1/N);P.push(V(xx,y,Math.max(.010,zz)));}
  const cv=new T3.CatmullRomCurve3(P,false,'centripetal'),L=cv.getSpacedPoints(150),fo=p=>V(p.x*1.1,Math.max(0,p.y-.02)*1.6,p.z*.55+.004);
  fita(O.fita,L,fo,.0052,.0010,6);fita(O.dente,cv.getSpacedPoints(300),fo,(u=>.0019),(u=>.0019),4,false,(i)=>i%2?1:.38,2);
  for(const[u,s]of[[.40,1],[.455,-1]]){const p=cv.getPointAt(u),n=fo(p).normalize(),t=cv.getTangentAt(u),q=p.clone().addScaledVector(n,.0032);fita(O.metal,[q.clone().addScaledVector(t,-.0042),q.clone().addScaledVector(t,.0042)],()=>n,.0030,.0017,8,false,null,3.4);const c=q.clone().addScaledVector(n,.001);const D=[];for(let i=0;i<=8;i++)D.push(c.clone().add(V(s*.0012*S(i*.6),-.0026*i,.0007*i-.00006*i*i)));fita(O.enfeite,D,()=>n,(v=>.0014+.0010*su(.45,.75,v)),(v=>.0009+.0007*su(.45,.75,v)),7,false,null,2.4);}}
 /* bolso da frente: almofadinha com pence embaixo, vivo e zíper em arco */
 const by=-.036,bw=.050,bh=.040,alt=(u,v)=>{const r=Math.pow(Math.abs(u),3.4)+Math.pow(Math.abs(v),3.2);return .0185*Math.pow(Math.max(0,1-r),.42)*(1-.26*v);};
 const bol=(u,v)=>{const x=u*bw*(1-.05*v),y=by+v*bh;return[x,y,pele(x,y)-.0016+alt(u,v)+.0009*S(u*15+v*5)*(1-u*u)*su(.2,-.7,v)];};
 grade(O.pano2=peca(),34,28,(i,j)=>{const a=i*2-1,b=j*2-1,m=Math.max(Math.abs(a),Math.abs(b)),l=Math.hypot(a,b)||1,k=1,u=S(a*PI/2),v=S(b*PI/2);/* quadrado para superelipse */const r=Math.pow(Math.pow(Math.abs(u),3.4)+Math.pow(Math.abs(v),3.2),1/3.3),e=r>1e-6?Math.max(Math.abs(u),Math.abs(v))/r:1;const p=bol(u*e,v*e);const bd=Math.pow(Math.abs(u*e),3.4)+Math.pow(Math.abs(v*e),3.2);return[...p,p[0]*52,p[1]*52,1-.34*su(.72,1,bd)];});
 {const L=[];for(let i=0;i<72;i++){const q=i/72*2*PI,u=sg(C(q),2/3.3)*1.0,v=sg(S(q),2/3.2)*1.0,p=bol(u,v);L.push(V(p[0],p[1],p[2]+.0012));}fita(O.vivo,L,()=>V(0,0,1),.0016,.0016,6,true,null,2);}
 {const L=[];for(let i=0;i<=60;i++){const u=-.80+1.6*i/60,v=.52-.20*u*u,p=bol(u,v);L.push(V(p[0],p[1],p[2]+.0002));}const n=p=>V(0,.45,1);fita(O.fita,L,n,.0046,.0010,6);const cv=new T3.CatmullRomCurve3(L);fita(O.dente,cv.getSpacedPoints(130),n,.0016,.0017,4,false,i=>i%2?1:.38,2);const p=L[47].clone();p.z+=.0028;fita(O.metal,[p.clone().add(V(-.004,.0004,0)),p.clone().add(V(.004,-.0004,0))],()=>V(0,.3,1),.0028,.0016,8,false,null,3.4);const D=[];for(let i=0;i<=8;i++)D.push(p.clone().add(V(.0009*S(i*.7),-.0025*i,.0012+.0006*i-.00004*i*i)));fita(O.enfeite,D,()=>V(0,0,1),(v=>.0014+.0011*su(.45,.75,v)),(v=>.0009+.0007*su(.45,.75,v)),7,false,null,2.4);}
 /* etiqueta bordada: florzinha gorducha costurada no bolso */
 {const c=bol(-.02,-.24);for(let i=0;i<5;i++){const a=i/5*2*PI+PI/2;bola(O.enfeite,c[0]+C(a)*.0066,c[1]+S(a)*.0066,c[2]+.0006,.0052,.0052,.0019,7);}bola(O.miolo,c[0],c[1],c[2]+.0014,.0040,.0040,.0021,7);}
 /* alcinha de cima */
 {const L=[];for(let i=0;i<=22;i++){const q=i/22*PI;L.push(V(.019*C(q),H/2-.008+.021*Math.pow(S(q),.7),.004+.004*S(q)));}fita(O.fita,L,p=>V(p.x,p.y-H/2+.004,0),.0058,.0017,8);}
 /* rede de um lado, com garrafinha; do outro, rede vazia franzida */
 for(const s of[-1,1]){grade(O.rede,16,10,(u,v)=>{const q=(u-.5)*1.7,t=.05+.30*v,y=(t-.5)*H,a=larg(t),b=s>0?.0125*su(-.1,.35,v)*C(q*.85):.0035*C(q*.85)*S(v*PI);return[s*(a*(.985)+.0012+b-.012*q*q*.9*(1-.0)),y,.020*q*1.05+.010,q*11,v*11,.9];},s<0);
  const L=[];for(let i=0;i<=16;i++){const q=(i/16-.5)*1.7,t=.35,a=larg(t),b=s>0?.0125*C(q*.85):.0;L.push(V(s*(a*.985+.0014+b-.0108*q*q),(t-.5)*H,.021*q+.010));}fita(O.vivo,L,()=>V(s,0,0),.0020,.0014,6);}
 {const x=larg(.3)+.0035,z=.010,y0=-.5*H+.018;const R=[[0,.0],[.0085,.0004],[.0100,.0030],[.0101,.050],[.0098,.056],[.0070,.0625],[.0062,.0650],[.0062,.0668]];const cv=new T3.CatmullRomCurve3(R.map(r=>V(r[0],r[1],0)),false,'centripetal').getPoints(36);grade(O.garrafa,18,36,(u,v)=>{const p=cv[Math.round(v*36)],a=u*2*PI;return[x+Math.max(0,p.x)*C(a),y0+p.y,z+Math.max(0,p.x)*S(a),0,0,1];},true);
  const T=[[.0074,.0650],[.0078,.0660],[.0078,.0738],[.0070,.0752],[.0034,.0754],[.0032,.0800],[.0026,.0812],[0,.0814]];grade(O.tampa,18,T.length-1,(u,v)=>{const p=T[Math.round(v*(T.length-1))],a=u*2*PI;return[x+p[0]*C(a),y0+p[1],z+p[0]*S(a),0,0,1-.12*(Math.round(u*18)%2)];},true);}
 const R={};for(const k in O)if(O[k].I.length)R[k]={g:solda(geo(O[k])),K:O[k].K};return R;};
let SC=null;const pecas=()=>SC||(SC=saco());
/* ---------- tinta ---------- */
const mis=(a,b,k)=>'#'+new T3.Color(a).lerp(new T3.Color(b),k).getHexString();
const paleta=c=>{const h={};new T3.Color(c).getHSL(h);const esc=h.l<.24,viv=['#ff7a2f','#2fb3e8','#ffd21f','#ff6fab','#58c46a'],n=[...String(c)].reduce((a,x)=>a+x.charCodeAt(0),0)%viv.length;let ac=h.h<.05||h.h>.92?'#ffd21f':viv[n];const g={};new T3.Color(ac).getHSL(g);if(Math.min(Math.abs(g.h-h.h),1-Math.abs(g.h-h.h))<.09&&!esc)ac=viv[(n+1)%viv.length];
 const base=esc?mis(c,'#3a4672',.45):c;return{pano:base,pano2:mis(base,'#ffffff',esc?.10:.07),forro:mis(base,'#0c0a16',.52),vivo:ac,fita:mis(base,'#0c0a16',.72),metal:'#c9ced8',dente:'#b9bec9',enfeite:ac,miolo:'#fff3c8',rede:mis(base,'#0c0a16',.60),garrafa:mis(ac,'#ffffff',.30),tampa:mis(ac,'#101020',.45),alca:mis(base,'#0c0a16',.16),borda:mis(base,'#0c0a16',.62)};};
/* trama da lona: fios cruzados com falhinhas; serve de cor e de relevo */
let MT=null;const material=()=>{if(MT)return MT;const n=128,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),d=q.createImageData(n,n);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,fx=[],fy=[];for(let i=0;i<16;i++){fx.push(.86+r()*.14);fy.push(.86+r()*.14);}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x/8,b=y/8,i=a|0,j=b|0,u=a-i-.5,v=b-j-.5,cima=(i+j)%2,k=cima?C(u*PI)*.55+C(v*PI*.9)*.45:C(v*PI)*.55+C(u*PI*.9)*.45,l=(.60+.40*Math.pow(Math.max(0,k),.7))*(cima?fx[i%16]:fy[j%16])*(.97+r()*.03),p=(y*n+x)*4;d.data[p]=d.data[p+1]=d.data[p+2]=Math.round(255*lim(l*1.04));d.data[p+3]=255;}q.putImageData(d,0,0);
 const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=8;t.repeat.set(.5,.5);t.dispose=NADA;const m=MT=new T3.MeshStandardMaterial({vertexColors:true,map:t,bumpMap:t,bumpScale:.9,roughness:.80,metalness:0,side:2});m.dispose=NADA;return m;};
const junta=(L,cor)=>{let n=0,m=0;for(const k in L){n+=L[k].g.attributes.position.count;m+=L[k].g.index.count;}const P=new Float32Array(n*3),No=new Float32Array(n*3),U=new Float32Array(n*2),K=new Float32Array(n*3),I=new Uint32Array(m);let a=0,b=0;const c=new T3.Color();for(const k in L){const g=L[k].g,q=g.attributes.position.count;P.set(g.attributes.position.array,a*3);No.set(g.attributes.normal.array,a*3);U.set(g.attributes.uv.array,a*2);c.set(cor[k]);for(let i=0;i<q;i++){const z=L[k].K[i];K[(a+i)*3]=c.r*z;K[(a+i)*3+1]=c.g*z;K[(a+i)*3+2]=c.b*z;}const J=g.index.array;for(let i=0;i<J.length;i++)I[b+i]=J[i]+a;a+=q;b+=J.length;}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('normal',new T3.BufferAttribute(No,3));g.setAttribute('uv',new T3.BufferAttribute(U,2));g.setAttribute('color',new T3.BufferAttribute(K,3));g.setIndex(new T3.BufferAttribute(I,1));return g;};
const GC=new Map();const corpoG=c=>{let g=GC.get(c);if(!g){g=junta(pecas(),paleta(c));g.dispose=NADA;GC.set(c,g);}return g;};
/* ---------- no corpo ---------- */
/* o tronco em volta de um ponto: para cada ângulo, até onde vai a roupa. Cabelo e braço ficam de fora */
const mede=(b,o)=>{const p=b.mesh.geometry.attributes.position,X=.043,F=[],D=[],cy=o.y+.016,cz=o.z-.008,nF=36,nD=36,ry=o.y-.060;for(let i=0;i<nF;i++)F.push(0);for(let i=0;i<nD;i++)D.push(0);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y>o.y+.092||y<o.y-.10||z<o.z-.078||z>o.z+.082)continue;const ax=Math.abs(x);if(Math.abs(ax-X)<.011){const dy=y-cy,dz=z-cz,r=Math.hypot(dy,dz);if(r<.080){const k=((Math.atan2(dy,dz)/(2*PI)*nF)+nF*2|0)%nF;if(r>F[k])F[k]=r;}}
  if(Math.abs(y-ry)<.014&&ax<.100){const dz=z-cz,r=Math.hypot(ax,dz),k=((Math.atan2(dz,ax)/PI+.5)*nD)|0;if(r<.105&&r>(D[k]||0))D[k]=r;}}
 const enche=(L,pad,volta)=>{const n=L.length;for(let v=0;v<n;v++){let m=0;for(let i=0;i<n;i++)if(!L[i]){const a=L[volta?(i-1+n)%n:Math.max(0,i-1)],c=L[volta?(i+1)%n:Math.min(n-1,i+1)];if(a||c)L[i]=Math.max(a,c)*.99;else m=1;}if(!m)break;}for(let i=0;i<n;i++)if(!L[i])L[i]=pad;const Q=L.map((x,i)=>Math.max(x,.5*((L[volta?(i-1+n)%n:Math.max(0,i-1)])+(L[volta?(i+1)%n:Math.min(n-1,i+1)]))));return Q.map((x,i)=>.5*x+.25*(Q[volta?(i-1+n)%n:Math.max(0,i-1)]+Q[volta?(i+1)%n:Math.min(n-1,i+1)]));};
 const f=enche(F,.055,true),d=enche(D,.075,false),pega=(L,x,volta)=>{const n=L.length;x-=.5;const i=Math.floor(x),k=x-i,g=j=>L[volta?(j+n*2)%n:lim(j,0,n-1)];return g(i)*(1-k)+g(i+1)*k;};
 return{X,cy,cz,ry,em:a=>{const r=pega(f,((a/(2*PI))%1+1)%1*nF,true);return[cy+S(a)*r,cz+C(a)*r];},lado:a=>{const r=pega(d,(a/PI+.5)*nD,false);return[C(a)*r,cz+S(a)*r];}};};
const alcas=(b,o,cor,PZ,PY)=>{const M=mede(b,o),pal=paleta(cor),L={alca:peca(),borda:peca(),fita:peca(),metal:peca()};
 for(const s of[-1,1]){/* parte acolchoada: sai do alto da mochila, passa por cima do ombro e desce pela frente */
  const A=[],q0=PI*.86,q1=-.20;A.push(V(s*.034,PY+H*.36,PZ+.006));for(let i=0;i<=13;i++){const a=q0+(q1-q0)*i/13,r=M.em(a),nx=0;A.push(V(s*(M.X-.006*S(lim((PI*.86-a)/PI)*PI)+.006*su(.3,-.2,a)),r[0]+S(a)*.0042,r[1]+C(a)*.0042));}
  const cv=new T3.CatmullRomCurve3(A,false,'centripetal'),P=cv.getSpacedPoints(44),fora=p=>V(s*.012,p.y-M.cy,p.z-M.cz),w=u=>.0118*(1-.18*u)*(.80+.20*su(0,.12,u))*(.72+.28*su(1,.93,u)),e=u=>.0040*(.75+.25*su(0,.1,u))*(.62+.38*su(1,.95,u));
  const gomo=(i,j,x,y)=>(1-.16*Math.pow(Math.abs(x),4))*(Math.abs(Math.abs(x)-.72)<.12?.84:1);fita(L.alca,P,fora,w,e,14,false,gomo,2.7);
  /* debrum nas duas beiradas */for(const m of[-1,1]){const Q=P.map((p,i)=>{const a=P[Math.max(0,i-1)],c=P[Math.min(P.length-1,i+1)],t=c.clone().sub(a).normalize(),u=fora(p);u.addScaledVector(t,-u.dot(t)).normalize();return p.clone().addScaledVector(u.cross(t).normalize(),m*w(i/(P.length-1)));});fita(L.borda,Q,fora,.0016,.0024,6,false,null,2);}
  /* fivela e tira fina que volta por baixo do braço até o fundo da mochila */
  const f=P[P.length-1],B=[f.clone().add(V(0,.003,.001))];const y1=M.ry;for(let i=0;i<=9;i++){const a=PI/2*.62-(PI*.95)*i/9,r=M.lado(a),k=i/9;B.push(V(s*(r[0]+C(a)*.0022),f.y+(y1-f.y)*su(0,.6,k)-.020*k,r[1]+S(a)*.0022));}B.push(V(s*.050,PY-H*.40,PZ+.004));
  const cb=new T3.CatmullRomCurve3(B,false,'centripetal'),T=cb.getSpacedPoints(40),fb=p=>V(p.x,0,(p.z-M.cz));fita(L.fita,T,fb,.0046,.0010,6);
  const p0=T[1],p1=T[4];fita(L.metal,[p0.clone().addScaledVector(fb(p0).normalize(),.0016),p1.clone().addScaledVector(fb(p1).normalize(),.0016)],fb,.0078,.0017,10,false,null,4);
  /* sobra da tira pendurada */const n=T[3],D=[];for(let i=0;i<=8;i++)D.push(n.clone().addScaledVector(fb(n).normalize(),.0022+.0006*i).add(V(-s*.0004*i*i*.2,-.0034*i,0)));fita(L.fita,D,fb,.0042,.0009,6);}
 const R={};for(const k in L)R[k]={g:solda(geo(L[k])),K:L[k].K};pal.metal=mis(pal.fita,'#ffffff',.10);return junta(R,pal);};
window.MOCHILA={cor:paleta,pecas,geo:corpoG,material,
 poe(b,cor){const ch=b.ossos[OSSO.chest],o=V().setFromMatrixPosition(b.mesh.skeleton.boneInverses[OSSO.chest].clone().invert()),g=new T3.Group(),M=mede(b,o),m=new T3.Mesh(corpoG(cor),material());
  /* encosta nas costas: o ponto mais para trás do tronco na altura da mochila */let zb=0;for(let a=PI*.80;a<PI*1.12;a+=.08)zb=Math.min(zb,M.em(a)[1]);const PY=o.y-.010,PZ=zb-.0010-DB*.55;m.rotation.y=PI;m.position.set(0,PY,PZ);m.rotation.x=-.05;const l=new T3.Mesh(alcas(b,o,cor,PZ,PY),material());for(const k of[m,l])k.castShadow=k.receiveShadow=true;g.add(m,l);g.position.copy(o).multiplyScalar(-1);ch.add(g);g.userData={mochila:1,m,l,p:m.position.clone(),r:m.rotation.clone(),onde:0};return g;},
 /* sentou: tira a mochila e deixa no chão, do lado. Deitou: some para dormir. Levantou: põe de volta */
 cuida(M){const g=M.moc,u=g.userData,b=M.b,A=b.ossos[OSSO.thighL].quaternion,B=b.ossos[OSSO.thighR].quaternion,s=M.sn?2:Math.abs(A.x)>.42&&Math.abs(B.x)>.42?1:0;if(b.fant||u.onde===s)return;u.onde=s;const m=u.m;u.l.visible=!s;m.visible=s<2;
  if(s===1){const w=V(),e=b.raiz.getWorldScale(w).x;M.g.add(m);m.scale.setScalar(e);m.position.set(.40*e/1.9,H*e*.5-.002,.12);m.rotation.set(-.10,.5,0);}
  else{g.add(m);m.scale.setScalar(1);m.position.copy(u.p);m.rotation.copy(u.r);}}};
})();
