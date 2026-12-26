/* Barba e bigode no lugar: cada mecha é levada para o rosto do homem, com o bigode entre o nariz e o lábio, a barba nascendo na linha da bochecha e a costeleta junto da orelha */
(() => {
const T3=THREE,P0=Boneco.prototype,su=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t,lim=x=>x<0?0:x>1?1:x;
const Z0=-.03,NF=73,NY=52,Y0=.69,Y1=.91,FM=1.9;
/* distância da pele ao eixo da cabeça, por ângulo e altura */
const campos={},campo=id=>{if(campos[id])return campos[id];const p=HUM.pele(id),A=p.p,K=i=>[A[i*3]/65535*1.8-.6,A[i*3+1]/65535*1.8-.6,A[i*3+2]/65535*1.8-.6],G=new Float32Array(NF*NY),I=p.ix||p.i||p.index||p.f;
 const po=(f,y,r)=>{const a=Math.round((f+FM)/(2*FM)*(NF-1)),b=Math.round((y-Y0)/(Y1-Y0)*(NY-1));if(a>=0&&a<NF&&b>=0&&b<NY&&r>G[b*NF+a])G[b*NF+a]=r;};
 const pt=(x,y,z)=>{if(y<Y0-.01||y>Y1+.01||Math.hypot(x,z-Z0)>.182)return;po(Math.atan2(x,z-Z0),y,Math.hypot(x,z-Z0));};
 for(let i=0;i<p.nv;i++)pt(...K(i));if(I)for(let t=0;t<I.length;t+=3){const a=K(I[t]),b=K(I[t+1]),c=K(I[t+2]);if(Math.max(a[1],b[1],c[1])<Y0||Math.min(a[1],b[1],c[1])>Y1)continue;for(let u=0;u<=4;u++)for(let v=0;v<=4-u;v++){const w=4-u-v;pt((a[0]*u+b[0]*v+c[0]*w)/4,(a[1]*u+b[1]*v+c[1]*w)/4,(a[2]*u+b[2]*v+c[2]*w)/4);}}
 for(let k=0;k<6;k++)for(let b=0;b<NY;b++)for(let a=0;a<NF;a++)if(!G[b*NF+a]){let s=0,n=0;for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=a+da,y=b+db;if(x>=0&&x<NF&&y>=0&&y<NY&&G[y*NF+x]>0){s+=G[y*NF+x];n++;}}if(n)G[b*NF+a]=-s/n;}else if(G[b*NF+a]<0)G[b*NF+a]=-G[b*NF+a];for(let i=0;i<G.length;i++)G[i]=Math.abs(G[i])||.12;
 return campos[id]=G;};
const raio=(G,f,y)=>{const a=Math.max(0,Math.min(NF-1.001,(f+FM)/(2*FM)*(NF-1))),b=Math.max(0,Math.min(NY-1.001,(y-Y0)/(Y1-Y0)*(NY-1))),i=a|0,j=b|0,u=a-i,v=b-j;return mix(mix(G[j*NF+i],G[j*NF+i+1],u),mix(G[(j+1)*NF+i],G[(j+1)*NF+i+1],u),v);};
/* mechas soltas: cada pedaço ligado da malha */
const pecas=g=>{const p=g.attributes.position,n=p.count,pai=new Int32Array(n).map((_,i)=>i),ac=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i;},V=new Map();for(let i=0;i<n;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e4)).join();if(V.has(k))pai[ac(i)]=ac(V.get(k));else V.set(k,i);}const I=g.index?g.index.array:null,m=I?I.length:n;for(let t=0;t<m;t+=3){const a=ac(I?I[t]:t);for(let k=1;k<3;k++){const b=ac(I?I[t+k]:t+k);if(b!==a)pai[b]=a;}}return[pai,ac];};
const feitas=new Map(),ajusta=(g0,t)=>{let g=feitas.get(g0);if(g)return g;g=g0.clone();const p=g.attributes.position,n=p.count,A=campo('adulto'),H=campo('homem'),[,ac]=pecas(g0),C=new Map();
 for(let i=0;i<n;i++){const k=ac(i);let c=C.get(k);if(!c)C.set(k,c={x:0,n:0,y0:9,y1:-9,z:0,mx:0});c.x+=p.getX(i);c.z+=p.getZ(i);c.n++;c.y0=Math.min(c.y0,p.getY(i));c.y1=Math.max(c.y1,p.getY(i));c.mx=Math.max(c.mx,Math.abs(p.getX(i)));}
 for(const c of C.values()){c.x/=c.n;c.z/=c.n;c.big=t===2||c.y0>.758&&Math.abs(c.x)<.112&&c.z>.062;}
 /* altura de cima e de baixo do bigode original, por distância do meio */const NB=9,fx=t===2?.74:.62,lo=new Float32Array(NB).fill(9),hi=new Float32Array(NB).fill(-9),bn=X=>Math.min(NB-1.001,Math.abs(X)/.066*(NB-1));for(let i=0;i<n;i++)if(C.get(ac(i)).big){const b=Math.round(bn(p.getX(i)*fx)),y=p.getY(i);lo[b]=Math.min(lo[b],y);hi[b]=Math.max(hi[b],y);}for(let k=0;k<NB;k++)for(let b=0;b<NB;b++)if(hi[b]<0){const q=[b-1,b+1].find(j=>hi[j]>0);if(q!==undefined){lo[b]=lo[q];hi[b]=hi[q];}}
 for(let i=0;i<n;i++){const c=C.get(ac(i));let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f0=Math.atan2(x,z-Z0),r0=Math.hypot(x,z-Z0),alt=r0-raio(A,f0,Math.max(.705,y));let X=x,Y;
  let dm=.022;if(c.big){/* bigode: nasce embaixo do nariz (a base dele fica em .799) e para em cima do lábio; nunca sobe nem passa da ponta do nariz */const a0=Math.abs(x*fx),b=bn(x*fx),ax=t===2&&a0>.042?.042+(a0-.042)*.24:a0,b0=b|0,u=b-b0,l=mix(lo[b0],lo[b0+1],u),h=mix(hi[b0],hi[b0+1],u),v=lim((y-l)/Math.max(.004,h-l)),cu=t===2?.75*Math.max(0,ax-.041):0,to=.7962+.0040*su(.022,.034,ax)-.30*Math.max(0,ax-.034)+cu,ba=.7800-.0095*su(.014,.044,ax)-.20*Math.max(0,ax-.044)+cu*1.3;X=Math.sign(x)*ax;Y=mix(ba,to,v);dm=mix(.0105,.0040,su(.45,1,v))+.0030*su(.020,.034,ax);}
  else{const l=su(.095,.150,Math.abs(x));Y=y>.774?.789+(y-.774)*mix(.26,.56,l):y+.015;X=x*mix(1.02,1.0,l);}
  const f=Math.atan2(X,z-Z0),b=Math.max(.704,Y),rb=raio(H,f,b),d=Math.max(c.big?.0022:.0025,Math.min(c.big?dm:mix(.05,.013,su(.060,.034,Math.abs(X))*su(.728,.752,Y)),alt+(c.big?.002:0))),k=c.big?1:su(.700,.765,Y),q=Math.max(-.014,Math.min(.010,rb-raio(A,f0,Math.max(.705,y)))),r=rb+d;
  /* junto à pele a mecha segue o rosto; do queixo para baixo ela só pende */p.setXYZ(i,mix(X+Math.sin(f)*q,Math.sin(f)*r,k),Y,mix(z+Math.cos(f)*q,Z0+Math.cos(f)*r,k));}
 g.attributes.position.needsUpdate=true;const N=g0.attributes.normal;if(!N)g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();feitas.set(g0,g);if(feitas.size>8)feitas.delete(feitas.keys().next().value);return g;};
const por=P0.por;P0.por=function(n,k){const r=por.call(this,n,k);if(n!=='barba'||!this.rig||this.rig.hom!=='h'||!this.ac.barba)return r;const o=this.ac.barba,t=(k&&k.t)||3;try{o.traverse(m=>{if(m.isMesh){m.geometry=ajusta(m.geometry,t);m.position.set(0,0,0);}});this.rig.g.add(o);o.position.set(0,0,0);o.scale.setScalar(1);}catch(e){console.warn('barba',e);}return r;};
window.BARBAS={campo,ajusta};
})();
