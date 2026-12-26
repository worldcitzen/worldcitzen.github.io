/* Cabelos em mechas do circo, feitos a partir das referências do Nico: cada um é uma lista de fitas com caminho próprio */
(() => {
const PI=Math.PI,S=Math.sin,K=Math.cos,C=[0,.903,-.052],rz=i=>{const x=S(i*127.1+3.7)*43758.5453;return x-Math.floor(x);},mi=(a,b,t)=>a+(b-a)*t;
/* ponto da cabeça: az 0 = testa, th 0 = topo; depois da orelha desce reto */
const pt=(az,th,lf=.01)=>{const s=Math.min(th,PI/2),q=th>PI/2?th-PI/2:0,f=th>PI/2?1-q*.06:1,fr=Math.max(0,K(az));return[S(az)*(.146*S(s)*f+lf*S(s)),C[1]+.114*K(s)-q*.112+lf*K(s),C[2]+K(az)*((.138+.012*fr)*S(s)*f+lf*S(s))-.006];};
const spl=(P,n)=>{const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p)),false,'centripetal');return c.getSpacedPoints(n).map(v=>v.toArray());};
const faz=monta=>{const p=[],uv=[],cor=[],F=[];let k=0;
 /* fita: A caminho, w meia largura, e grossura, lado: vetor fixo da largura, pf perfil da largura, col coluna de cor */
 const fita=(A,w,o={})=>{const n=A.length-1,b=p.length/3,u0=o.col!==undefined?o.col:.552+rz(k++)*.14;for(let i=0;i<=n;i++){const u=i/n,a=A[Math.max(0,i-1)],c=A[Math.min(n,i+1)],d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];const ld=typeof o.lado==='function'?o.lado(u,i):o.lado;let s,ou;
   if(ld){const m=(ld[0]*d[0]+ld[1]*d[1]+ld[2]*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+1e-12);s=[ld[0]-d[0]*m,ld[1]-d[1]*m,ld[2]-d[2]*m];ou=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]];const r=[A[0][0]-C[0],0,A[0][2]-C[2]];if((o.fora||0)===0&&ou[0]*r[0]+ou[2]*r[2]<0&&i===0)o.inv=-1;const q=o.inv||1;ou=ou.map(x=>x*q);s=s.map(x=>x*q);}
   else{ou=[A[i][0]-C[0],(A[i][1]>C[1]-.03?A[i][1]-C[1]+.03:0),A[i][2]-C[2]];s=[d[1]*ou[2]-d[2]*ou[1],d[2]*ou[0]-d[0]*ou[2],d[0]*ou[1]-d[1]*ou[0]];}
   const L=Math.hypot(...s)||1,N=Math.hypot(...ou)||1,g=w*(o.pf?o.pf(u):i===n?.04:Math.min(1,.5+u*2.2)*(1-Math.pow(u,3)*.8));s=s.map(x=>x/L*g);const h=ou.map(x=>x/N*(o.e||g*.42));
   p.push(A[i][0]-s[0],A[i][1]-s[1],A[i][2]-s[2],A[i][0]+h[0],A[i][1]+h[1],A[i][2]+h[2],A[i][0]+s[0],A[i][1]+s[1],A[i][2]+s[2],A[i][0]-h[0]*.35,A[i][1]-h[1]*.35,A[i][2]-h[2]*.35);const v=.516+(o.v0||0)*.46+u*.462*(1-(o.v0||0)),du=o.col!==undefined?.006:.018;uv.push(u0,v,u0+du,v,u0+du*2,v,u0+du,v);
   if(i<n)for(const[x,y]of[[0,1],[1,2],[2,3],[3,0]]){const q=b+i*4;F.push(q+x,q+y,q+4+x,q+y,q+4+y,q+4+x);}}};
 /* capacete liso que cobre a cabeça, com risca */
 const casca=(t1=2.0,lf=.006,fr=.62,n=20)=>{for(let i=0;i<n;i++){const az=(i+.5)/n*2*PI,f=K(az),t=f>.62?fr:f>.2?mi(t1*.75,fr,(f-.2)/.42):t1;const A=[];for(let j=0;j<=6;j++)A.push(pt(az,.04+(t-.04)*j/6,lf));fita(A,.032,{pf:u=>.35+.75*S(Math.min(1,u*1.25)*PI/2)});}};
 monta({fita,casca,pt,spl,rz,mi});
 const n=F.length,o={p:new Uint16Array(n*3),n:new Int8Array(n*3),uv:new Uint16Array(n*2),si:new Uint8Array(n*4),sw:new Uint8Array(n*4),f:new Uint32Array(n)},nv=p.length/3,sm=new Float32Array(nv*3),fn=[];
 for(let i=0;i<n;i+=3){const a=F[i]*3,b=F[i+1]*3,c=F[i+2]*3,U=[0,1,2].map(j=>p[b+j]-p[a+j]),W=[0,1,2].map(j=>p[c+j]-p[a+j]),N=[U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]];fn.push(N);for(const v of[a,b,c])for(let j=0;j<3;j++)sm[v+j]+=N[j];}
 const lim=x=>Math.max(0,Math.min(65535,x));for(let i=0;i<n;i++){const v=F[i],N=fn[i/3|0],l=Math.hypot(...N)||1,q=Math.hypot(sm[v*3],sm[v*3+1],sm[v*3+2])||1;for(let j=0;j<3;j++){o.p[i*3+j]=lim((p[v*3+j]+.6)/1.8*65535);o.n[i*3+j]=Math.max(-127,Math.min(127,(N[j]/l*.4+sm[v*3+j]/q*.6)*127));}o.uv[i*2]=uv[v*2]*65535;o.uv[i*2+1]=uv[v*2+1]*65535;const y=p[v*3+1],w=Math.round(Math.max(0,Math.min(1,(.80-y)/.28))*120);o.si[i*4]=4;o.si[i*4+1]=17;o.sw[i*4]=255-w;o.sw[i*4+1]=w;o.f[i]=i;}
 return{nv:n,...o};};
/* desce da cabeça e cai solto: az de saída, th inicial, ponto da orelha, depois a lista de pontos */
const queda=(X,az,t0,t1,lf,resto,n=18)=>{const A=[];for(let j=0;j<=4;j++)A.push(X.pt(az,t0+(t1-t0)*j/4,lf));return X.spl([...A,...resto],n);};
const FIOS=window.FIOS={
/* lilás: franja aberta no meio, comprido e com cachos redondos só nas pontas */
lilas:faz(X=>{const{fita,casca,pt,spl,rz}=X;casca(2.1,.006,.66);
 for(let i=0;i<9;i++){const az=1.3+i*(2*PI-2.6)/8,x=S(az)*.155,z=C[2]+K(az)*.15;fita(queda(X,az,.1,1.75,.012,[[x*1.05,.68,z],[x*1.12,.56,z*1.0-.01],[x*1.0,.46,z-.005]]),.043,{pf:u=>u>.97?.5:Math.min(1,.5+u*2)});}
 for(const g of[-1,1]){for(let i=0;i<3;i++){const az=g*(.30+i*.20);fita(spl([pt(g*.05,.12,.016),pt(g*.22,.55,.022),pt(az*1.1,1.05+i*.06,.024),pt(g*(.86+i*.14),1.50,.022),[g*(.150+i*.006),.800-i*.02,.055-i*.02],[g*(.128+i*.012),.735-i*.025,.085-i*.02]],14),.026-i*.002);}
  for(let i=0;i<7;i++){const az=g*(.95+i*.31),R=.165+rz(i)*.02,x=S(az)*R,z=C[2]+K(az)*R*.95,y0=.52-rz(i+4)*.07,r=.044+rz(i+9)*.012,P=[];const o=[S(az),K(az)];for(let j=0;j<=7;j++){const a=j/7*PI*1.75;P.push([x*1.16+o[0]*(r*(1-K(a)))*-1.,y0-S(a)*r*1.25,z*1.0+o[1]*(r*(1-K(a)))*-1.]);}fita(queda(X,az,.14,1.62,.018,[[x*1.05,.70,z],[x*1.16,.60,z],...P],46),.030,{lado:[K(az),0,-S(az)],pf:u=>u<.3?.5+u*1.7:u>.9?1-(u-.9)*7.5:1});const r2=.036;const Q=[];for(let j=0;j<=6;j++){const a=j/6*PI*1.7;Q.push([x*1.10+o[0]*r2*(1-K(a)),y0+.09-S(a)*r2*1.2,z+o[1]*r2*(1-K(a))]);}fita(queda(X,az+g*.14,.2,1.6,.024,[[x*1.04,.72,z],...Q],38),.023,{lado:[K(az),0,-S(az)]});}}}),
/* castanho: franja reta, mechas que fazem gancho no queixo e caracóis grandes para dentro */
caracois:faz(X=>{const{fita,casca,pt,spl}=X;casca(2.1,.008,.72);
 for(let i=0;i<8;i++){const az=-.62+i*.177;const A=[];for(let j=0;j<=6;j++)A.push(pt(az*(.35+.65*Math.min(1,j/3)),.10+j/6*1.24,.018+.010*S(j/6*PI)));fita(A,.021,{pf:u=>Math.min(1,.45+u*1.5)});}
 for(let i=0;i<11;i++){const az=1.25+i*(2*PI-2.5)/10,x=S(az)*.158,z=C[2]+K(az)*.15;fita(queda(X,az,.1,1.75,.014,[[x*1.03,.66,z],[x*1.12,.52,z],[x*1.04,.40+Math.abs(i-5)*.008,z-.01]]),.040);}
 for(const g of[-1,1]){fita(spl([pt(g*.4,.2,.026),pt(g*.95,.75,.034),pt(g*1.12,1.35,.034),[g*.170,.800,.035],[g*.148,.735,.085],[g*.100,.712,.112],[g*.062,.722,.118]],18),.023);fita(spl([pt(g*.5,.2,.024),pt(g*1.1,.8,.03),pt(g*1.22,1.4,.032),[g*.172,.775,.02],[g*.152,.705,.07],[g*.108,.688,.10],[g*.078,.694,.108]],18),.017);
  const gancho=(x0,y0,z0,r,az,w,vv=1.45)=>{const P=[];for(let j=0;j<=9;j++){const a=j/9*PI*vv;P.push([g*(x0-r*(1-K(a))),y0-S(a)*r*1.15,z0+j*.002]);}fita(queda(X,g*az,.16,1.6,.024,[[g*.168,.72,z0*.5],[g*(x0-.012),.64,z0*.8],...P],46),w,{lado:(u)=>[g*.25,0,1],e:w*.55,pf:u=>u<.2?.5+u*2.5:u>.85?1-(u-.85)*6:1});};
  gancho(.205,.555,.060,.048,1.0,.026);gancho(.232,.465,.030,.052,1.3,.028);gancho(.175,.440,.075,.036,1.15,.021);gancho(.262,.400,-.03,.050,1.65,.028,1.6);
  /* asinha solta para fora */const P=[];for(let j=0;j<=8;j++){const a=j/8*PI*1.5;P.push([g*(.235+.036*(1-K(a))),.43-S(a)*.042,-.07]);}fita(queda(X,g*1.8,.3,1.6,.028,[[g*.21,.66,-.06],[g*.262,.55,-.07],...P],42),.016,{lado:[0,0,1],e:.008});}}),
/* mel: franja reta, camadas com a ponta para dentro e duas maria-chiquinhas mínimas */
mel:faz(X=>{const{fita,casca,pt,spl,rz}=X;casca(2.1,.008,.74);
 for(let i=0;i<7;i++){const az=-.52+i*.173;const A=[];for(let j=0;j<=6;j++)A.push(pt(az*(.3+.7*Math.min(1,j/3)),.10+j/6*1.22,.018+.012*S(j/6*PI)));fita(A,.022,{pf:u=>Math.min(1,.45+u*1.5)});}
 for(let i=0;i<13;i++){const az=1.15+i*(2*PI-2.3)/12,x=S(az)*.165,z=C[2]+K(az)*.158;fita(queda(X,az,.1,1.75,.020,[[x*1.10,.70,z],[x*1.20,.58,z],[x*1.02,.455+rz(i)*.03,z*.9]]),.040);}
 for(const g of[-1,1]){for(let i=0;i<5;i++){const t=i/4,az=g*(.72+t*.42),y=.775-t*.175;fita(spl([pt(g*.28,.15,.026),pt(g*(.66+t*.2),.70,.034+t*.006),pt(az*1.15,1.35,.034+t*.008),[g*(.168+t*.018),y+.06,.045-t*.02],[g*(.160+t*.014),y,.075-t*.02],[g*(.104+t*.026),y-.044,.110-t*.02]],16),.024);}
  for(let i=0;i<6;i++){const a=(i-2.5)*.34,x=.168,y=.972;fita(spl([[g*x,y,-.03],[g*(x+.040),y+.032,-.03+a*.02],[g*(x+.078+i*.004),y-.005+a*.01,-.03+a*.045],[g*(x+.088+rz(i)*.012),y-.085-rz(i+3)*.03,-.03+a*.06]],9),.013,{lado:[0,0,1],e:.007});}}}),
/* preta: duas maria-chiquinhas altas que descem em espiral de fita */
mariola:faz(X=>{const{fita,casca,pt,spl}=X;casca(1.95,.008,.60,24);
 for(const g of[-1,1]){for(let i=0;i<4;i++){const t=i/3;fita(spl([pt(g*.04,.10,.018),pt(g*(.30+t*.1),.50,.030),pt(g*(.62+t*.16),.98,.034),pt(g*(.86+t*.16),1.42,.030),[g*(.142+t*.008),.800-t*.018,.066-t*.015],[g*(.104+t*.014),.742-t*.02,.105-t*.012]],14),.023-t*.002);}
  const bx=.165,by=.965,bz=-.065;for(let i=0;i<5;i++){const a=i/5*2*PI,ox=K(a)*.020,oz=S(a)*.022;fita(spl([[g*bx,by,bz],[g*(bx+.055+ox*.5),by+.020,bz+oz],[g*(bx+.098+ox),by-.065,bz+oz*1.5],[g*(bx+.105+ox),by-.19,bz+oz*1.5],[g*(bx+.060+ox),by-.295,bz+.012+oz],[g*(bx+.078+ox*.6),by-.36,bz+.012+oz*.6]],16),.024);}
  /* o saca-rolhas */for(const f of[0,PI]){const A=[],N=56;for(let i=0;i<=N;i++){const u=i/N,a=f+u*PI*2*2.6,r=.040*(1-u*.35);A.push([g*(bx+.080+K(a)*r),by-.335-u*.235,bz+.012+S(a)*r]);}fita(A,.024,{lado:[0,1,0],fora:1,e:.008,inv:g,pf:u=>u<.1?.5+u*5:u>.8?1-(u-.8)*4.6:1});}}}),
/* loira bagunçada com mechas arco-íris */
arcoiris:faz(X=>{const{fita,casca,pt,spl,rz}=X;casca(2.15,.008,.60);
 for(let i=0;i<8;i++){const t=i/7,az=.70-t*1.36;fita(spl([pt(.1,.05,.02),pt(az*.6+.1,.45,.036),pt(az*1.0,.90,.036),pt(az*1.18-.10,1.24+rz(i)*.22+(i===0||i===7?.25:0),.022)],10),.022);}
 for(let i=0;i<17;i++){const az=1.2+i*(2*PI-2.4)/16,x=S(az)*.165,z=C[2]+K(az)*.155,y=.50-rz(i+5)*.10;fita(queda(X,az,.1,1.7,.014+rz(i)*.014,[[x*1.06,.70,z],[x*(1.10+rz(i+2)*.14),.60,z],[x*(1.02+rz(i+8)*.34),y,z-.01]]),.030);}
 for(const g of[-1,1]){for(let i=0;i<4;i++){const t=i/3;fita(spl([pt(g*.3,.2,.026),pt(g*(.8+t*.2),.85,.034),pt(g*(1.05+t*.2),1.45,.036),[g*(.178+t*.012),.76-t*.08,.04-t*.03],[g*(.150+t*.02),.69-t*.09,.070-t*.03]],14),.020);const s=i%2?1:.9;fita(spl([[0,1.035,-.06],[g*(.07+t*.03),1.085+t*.016,-.05+t*.02-.03*i],[g*(.15+t*.03)*s,1.045-t*.05,-.05-.02*i],[g*(.215+t*.016),.95-t*.10,-.05-.02*i],[g*(.262+t*.01),.90-t*.14,-.05]],12),.014);}}
 const cor=[[[0,1.03,-.05],[-.05,1.085,.0],[-.110,1.065,.045],[-.152,.990,.065],[-.140,.935,.085]],[[.01,1.03,-.04],[.035,1.055,.045],[.030,.985,.112],[.040,.915,.126],[-.012,.868,.128]],[[.02,1.03,-.05],[.085,1.05,.0],[.160,.97,.03],[.182,.85,.035],[.172,.76,.055],[.118,.715,.095]],[[-.02,1.03,-.06],[-.11,1.04,-.03],[-.178,.93,0],[-.190,.79,.0],[-.205,.66,.01],[-.222,.60,.02]],[[-.14,.83,-.02],[-.184,.70,.02],[-.196,.58,.03],[-.262,.46,.035]],[[.14,.83,-.02],[.186,.68,.02],[.192,.55,.03],[.205,.42,.035]]];cor.forEach((P,i)=>fita(spl(P,16),[.022,.021,.021,.018,.018,.017][i],{col:.508}));})};
/* reto: franja arredondada e cortina lisa comprida, com o corte reto */
FIOS.reto=faz(X=>{const{fita,casca,pt}=X;casca(1.9,.010,.70,24);const bl=u=>Math.min(1,.55+u*2.2);
 for(let i=0;i<9;i++){const az=-.70+i*.175,A=[];for(let j=0;j<=7;j++)A.push(pt(az*(.3+.7*Math.min(1,j/3)),.08+j/7*(1.22+.16*az*az),.020+.014*S(j/7*PI)));fita(A,.022,{pf:bl});}
 for(let i=0;i<18;i++){const az=.86+i*(2*PI-1.72)/17,lat=Math.abs(S(az)),x=S(az)*.158,z=C[2]+K(az)*.150,A=[];for(let j=0;j<=5;j++)A.push(pt(az,.08+j/5*1.67,.016));for(let j=1;j<=7;j++){const u=j/7;A.push([x*(1.03+u*.20),.80-u*.375,z*(1+u*.10)]);}fita(A,.036,{pf:bl});}});
FIOS.faz=faz;FIOS.queda=queda;FIOS.lista=['lilas','caracois','mel','mariola','arcoiris'];
/* cores de fábrica */FIOS.cor={lilas:['#8f7c92','#c4aec2'],caracois:['#4a3c38','#85736a'],mel:['#9a6236','#d09a64'],mariola:['#0e0c0f','#3a3436'],arcoiris:['#8c7258','#d8c096']};
})();
