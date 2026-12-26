/* Pipoca e Paçoca: marionetes de foto (peças de gaejoook) visitando uma casa de verdade. Entra na grade dos desenhos da TV. */
(() => {
const S=Math.sin,K=Math.cos,PI=Math.PI,abs=Math.abs,lim=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,su=x=>{x=lim(x,0,1);return x*x*(3-2*x);},W=640,H=480,LN='#1d1426';
const D=window.DESENHOS,kit=D.kit,NOME=['Pipoca','Paçoca'],COR=['#8af0ff','#ffd06a'];let c=null,AT=null,FO={},PO=null;
const C=window.CAES={ok:false};
/* fotos chegam depois que o jogo já abriu, para não atrasar a entrada */
const img=b=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src='data:image/webp;base64,'+b;});
C.abre=async()=>{const d=window.CAOD;if(!d||C.ok)return;try{const a=await img(d.cao);/* o Paçoca é o mesmo cachorrinho, um tico mais caramelo */const v=document.createElement('canvas');v.width=a.width;v.height=a.height;const q=v.getContext('2d');q.drawImage(a,0,0);q.globalCompositeOperation='multiply';q.fillStyle='#f3d3b0';q.fillRect(0,0,v.width,v.height);q.globalCompositeOperation='destination-in';q.drawImage(a,0,0);AT=[a,v];PO=d.pos;for(const k in d.casa)FO[k]=await img(d.casa[k]);C.ok=true;window.CAOD=null;}catch(e){}};
let pedi=0;C.pede=()=>{if(pedi||C.ok)return;pedi=1;const s=document.createElement('script');s.src='caes_dados.js';s.onerror=()=>{pedi=0;};document.head.append(s);};
setTimeout(C.pede,6000);
/* ---------- peças ---------- */
const pc=(q,k,x,y)=>{const[a,b,w,h]=PO[k];c.drawImage(AT[q],a,b,w,h,x,y,w/2,h/2);},gira=(x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);c.translate(-x,-y);f();c.restore();},el=(x,y,a,b,k,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7);c.fillStyle=k;c.fill();},fo=(P,k)=>{c.beginPath();P(c);c.fillStyle=k;c.fill();},lg=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
/* pano com sombra e dobra, para combinar com a foto */
const laco=(x,y,e,a)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(e,e);c.shadowColor='rgba(40,20,10,.45)';c.shadowBlur=5;c.shadowOffsetY=2;for(const s of[-1,1]){fo(q=>{q.moveTo(0,0);q.bezierCurveTo(s*6,-13,s*22,-15,s*22,-6);q.bezierCurveTo(s*24,2,s*22,12,s*18,11);q.bezierCurveTo(s*12,11,s*5,6,0,0);},lg(-14,12,'#4fd6dc','#138a9c'));}c.shadowColor='transparent';for(const s of[-1,1])fo(q=>{q.moveTo(s*4,-1);q.quadraticCurveTo(s*12,-6,s*17,-5);q.quadraticCurveTo(s*11,-2,s*4,1);},'rgba(5,60,80,.42)');el(0,0,5,5.5,lg(-5,6,'#7feaf0','#1a98a8'));c.restore();};
const lenco=()=>{c.save();c.shadowColor='rgba(40,20,10,.4)';c.shadowBlur=6;c.shadowOffsetY=3;fo(q=>{q.moveTo(-47,90);q.quadraticCurveTo(0,112,46,90);q.quadraticCurveTo(44,104,24,117);q.quadraticCurveTo(8,130,-3,144);q.quadraticCurveTo(-12,128,-28,116);q.quadraticCurveTo(-46,104,-47,90);},lg(92,144,'#c8242c','#f0484a'));c.shadowColor='transparent';for(const[x,y]of[[-24,108],[-8,113],[10,112],[26,106],[-14,122],[3,124],[-4,134]])el(x,y,2.2,2.2,'rgba(255,240,230,.85)');c.restore();};
const chapeu=()=>{c.save();c.shadowColor='rgba(20,10,5,.45)';c.shadowBlur=6;c.shadowOffsetY=3;el(66,17,47,9,lg(8,27,'#8a6238','#543618'));fo(q=>{q.moveTo(33,16);q.bezierCurveTo(32,-20,48,-24,66,-20);q.bezierCurveTo(84,-24,100,-20,99,16);q.quadraticCurveTo(66,25,33,16);},lg(-22,18,'#b08050','#74502c'));c.shadowColor='transparent';fo(q=>{q.moveTo(33,7);q.quadraticCurveTo(66,16,99,7);q.lineTo(99,16);q.quadraticCurveTo(66,25,33,16);},'#2a1a12');c.restore();};
const lupa=()=>{c.save();c.shadowColor='rgba(20,10,5,.4)';c.shadowBlur=5;c.strokeStyle='#5a3418';c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(0,-26);c.stroke();c.lineWidth=6;c.strokeStyle='#d8b050';c.beginPath();c.arc(0,-46,20,0,7);c.stroke();c.shadowColor='transparent';el(0,-46,17,17,'rgba(190,230,255,.38)');el(-6,-53,6,3.5,'rgba(255,255,255,.8)',-.6);c.restore();};
/* boca: a foto não tem boca aberta, então o focinho ganha uma que abre com a fala */
const BC={f:[72.5,86.5],t:[80,86.5],p:[111,88]},boca=(g,f)=>{const b=BC[g];if(!b||f<.05)return;const[x,y]=b,h=2+f*8,w=g==='p'?7:9+f*1.5;c.save();el(x,y+h*.75,w+2.2,h+2,'rgba(190,150,120,.55)');c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y+2.4,x+w,y);c.quadraticCurveTo(x+w*.9,y+h*2,x,y+h*2);c.quadraticCurveTo(x-w*.9,y+h*2,x-w,y);c.fillStyle='#43141a';c.fill();c.clip();el(x,y+h*1.75,w*.72,h*.85,'#e8808a');el(x,y+h*1.45,w*.16,h*.6,'rgba(150,40,60,.35)');c.restore();};
const FECHA=[3,1,4,3,4,4],COL={f:0,t:1,p:2,v:3,c:4};
/* ---------- um cachorro inteiro; chão em y=0 ---------- */
/* q: 0 Pipoca, 1 Paçoca; an: ação; g: ângulo da cabeça; ex: 0 sorriso 1 alegre 2 normal 3 sereno 4 sono 5 bravo */
const cao=(o,t,f)=>{const{q,an,g='f',ex=0}=o,M=o.mov||MV0,mv=M.v>.02,pis=(t*.31+q*.43)%1>.965,e=pis?FECHA[ex]:ex,cz=an==='cruza',tr=an==='treme'?S(t*46)*2.2:0,dan=an==='danca';
 const incl=M.incl+S(t*2.1+q)*.012*(1-M.v)+(dan?S(t*3.4)*.07:0),resp=1+S(t*3+q)*.008,/* o corpo desce até a pata de apoio encostar no chão */pY=(a,x,y,h)=>x*S(a)+(y-h)*Math.cos(a),desce=276.5-200-Math.max(pY(.20-M.pe[0][0],18,72,M.pe[0][1]),pY(-.20-M.pe[1][0],-24,73,M.pe[1][1]));c.save();c.translate(tr,cz?-289:-275+desce);
 gira(0,240,incl,()=>{
  /* rabo abanando atrás */const ab=an==='treme'||ex===5?0:S(t*(ex<2?16:7))*(ex<2?13:5);if(g==='p')gira(-34,206,-.2,()=>pc(q,'rabo',-79-ab*.5,176+abs(ab)*.3));else if(g!=='c')gira(34,206,.2,()=>pc(q,'rabo',36+ab*.5,176+abs(ab)*.3));
  if(cz){pc(q,'cruza',-73.5,88);}
  else{const[l1,h1]=M.pe[0],[l2,h2]=M.pe[1];gira(-24,200,.20-l1,()=>pc(q,'pE',-48,188-h1));gira(24,200,-.20-l2,()=>pc(q,'pD',-12,179-h2));
   c.save();c.translate(0,150);c.scale(resp,resp);c.translate(0,-150);pc(q,'tronco',-67.5,83);c.restore();if(g==='c')gira(0,200,ab*.03,()=>pc(q,'rabo',-20,176));
   const ac=an==='acena',dois=an==='dois'||dan,ap=an==='aponta',cv=an==='cava',a1=cv?-.35+S(t*13)*.35:S(t*2.3)*.04+M.pe[0][0]*.9,a2=cv?.35+S(t*13+PI)*.35:S(t*2.3+1)*.04+M.pe[1][0]*.9;
   if(dois)gira(-46,120,-.42+S(t*(dan?6.8:8))*.18,()=>pc(q,'aE',-71,24));else gira(-50,112,a1+(o.lupa?-.0:0),()=>pc(q,'bE',-68,96));
   if(o.lupa)gira(46,120,.50+S(t*1.6)*.05,()=>{/* o cabo sai da patinha */c.save();c.translate(46,46);lupa();c.restore();pc(q,'aD',21,27);});
   else if(ac||dois)gira(46,120,.46+S(t*(dan?6.8:8)+(dan?0:.8))*.20,()=>pc(q,'aD',21,27));else if(ap)gira(46,122,1.28+S(t*5)*.07,()=>pc(q,'aD',21,29));else gira(50,112,a2,()=>pc(q,'bD',23,97));}
  if(o.lama)for(const[x,y,r]of[[-30,128,8],[-22,136,5],[18,168,10],[30,176,5],[-14,196,7],[38,132,5],[-26,244,6],[24,250,5]])el(x*(q?-1:1),y,r,r*.8,'rgba(82,54,30,.82)',x);
  if(q===1&&g!=='c'&&g!=='v')lenco();
  /* cabeça de marionete: balança no pescoço e pula com cada sílaba */
  gira(0,92,S(t*2.6+q*2)*.022+M.cab+(f?S(t*15)*.03:0)+(o.cab||0),()=>{c.save();c.translate(-69,7-f*2.6);pc(q,'h'+e+COL[g],0,0);boca(g,f);if(o.lama)for(const[x,y,r]of[[34,34,7],[42,28,4],[98,70,6],[52,92,4]])el(q?134-x:x,y,r,r*.8,'rgba(82,54,30,.82)',x);if(o.det)chapeu();else if(q===0&&g!=='c')laco(g==='p'?50:g==='v'?40:99,17,1,g==='p'?-.1:.35);c.restore();});});
 c.restore();};
const sombra=(x,y,s,k=1)=>{c.save();c.translate(x,y);c.scale(1,.17);const g=c.createRadialGradient(0,0,4,0,0,78*s);g.addColorStop(0,`rgba(20,12,6,${.55*k})`);g.addColorStop(1,'rgba(20,12,6,0)');c.fillStyle=g;c.fillRect(-90*s,-90*s,180*s,180*s);c.restore();};
/* ---------- física: chão, passada, peso e salto ---------- */
/* passo: enquanto o pé está no chão ele não escorrega (anda para trás na mesma velocidade em que o corpo vai para a frente); só depois levanta e troca */
const MV0={v:0,incl:0,cab:0,pe:[[0,0],[0,0]],y:0,am:0},PERNA=72,passada=(d,am,A,no)=>{const u=((d/(2*A*PERNA/no))%1+1)%1,p=k=>{const w=(u+k)%1;if(w<no)return[mix(A,-A,w/no)*am,0];const z=(w-no)/(1-no);return[mix(-A,A,su(z))*am,S(z*PI)*13*am];};return[p(0),p(.5)];};
/* posição, velocidade e aceleração de quem anda: arranca, mantém e freia */
const trajeto=(a,t,d)=>{const D=a.x1-a.x0;if(!D)return[a.x0,0,0];const R=a.solto?0:.45,F=a.solto?0:.5,T=a.para?a.para:d,Vm=D/(T-(R+F)/2);if(t>=T)return a.solto?[a.x0+Vm*t,Vm,0]:[a.x1,0,0];if(R&&t<R)return[a.x0+Vm*t*t/(2*R),Vm*t/R,Vm/R];if(F&&t>T-F){const z=T-t;return[a.x1-Vm*z*z/(2*F),Vm*z/F,-Vm/F];}return[a.x0+Vm*(t-R/2),Vm,0];};
/* salto de verdade: agacha, sobe perdendo velocidade, cai ganhando, amassa na chegada */
const G=1500,salto=(t,h)=>{const v=Math.sqrt(2*G*h),voo=2*v/G,ag=.15,ch=.17,T=ag+voo+ch,u=t%T;if(u<ag)return[0,-.09*S(u/ag*PI/2)];if(u<ag+voo){const z=u-ag;return[v*z-G*z*z/2,.05*(1-2*z/voo)*(z<voo/2?1:-1)];}return[0,-.09*(1-(u-ag-voo)/ch)*K((u-ag-voo)/ch*PI*.5)];};
/* cada cômodo: linha do horizonte e tamanho; quanto mais perto da câmera, maior o cachorro */
const SALA={frente:[232,1.16],fundos:[222,1.10],sala:[228,1.12],corredor:[232,1.12],quarto:[226,1.10],cozinha:[232,1.02],cozinha2:[236,1.06],copa:[228,1.12],copa2:[228,1.12]},tam=(f,y)=>(y-SALA[f][0])*SALA[f][1]/271;
const DENTRO=/sala|corredor|quarto|copa/,PO_=(p,z)=>[(W-720*z)*p,(H-480*z)*.5];
C.cena=(ctx,s,t,cc)=>{c=ctx;const[fu,d,L,fa,fx,o={}]=s,g=su(t/d),P=o.p||[.4,.6],Z=o.z||[1.02,1.06],z=mix(Z[0],Z[1],g),[X0,Y0]=PO_(mix(P[0],P[1],g),z);c.save();c.imageSmoothingQuality='high';/* foto e cachorros no mesmo mundo: a câmera anda e os pés continuam no lugar */c.translate(X0,Y0);c.scale(z,z);c.drawImage(FO[fu],0,0,720,480);if(o.escuro){c.fillStyle='rgba(10,12,40,'+o.escuro+')';c.fillRect(-20,-20,760,520);}
 const N=L.map((a,i)=>{const y=a.y||410,e=tam(fu,y),[x,vx,ax]=trajeto(a,t,d),dir=a.v||1,co=a.an==='corre',A=co?.42:.30,no=co?.50:.58,am=lim(abs(vx)/(co?210:60),0,1),dist=abs(x-a.x0)/e,sal=/pula/.test(a.an)?salto(t+i*.21,46):/dois|danca/.test(a.an)?salto(t+i*.24,a.an==='danca'?9:15):[0,0];return{a,i,x,y,e,mov:{v:am,pe:passada(dist,am,A,no),incl:lim(vx/e*(co?.00030:.00018)+ax/e*.00010,-.16,.16)*dir,cab:lim(-ax/e*.00016,-.12,.12)*dir},h:sal[0],am:sal[1]};}).sort((p,q)=>p.y-q.y);
 for(const n of N)sombra(n.x,n.y,n.e*(1-n.h/170),1-n.h/110);
 for(const n of N){const a=o.lama?{...n.a,lama:1}:{...n.a},{x,y,e,h}=n,v=a.v||1,fala=fa&&fa[0]===a.q&&t>.25&&t<d*.84,f=fala?lim(abs(S(t*11))*.75+abs(S(t*6.7))*.45-.12,0,1):0;a.mov=n.mov;
  if(DENTRO.test(fu)&&a.an!=='deita'){c.save();c.globalAlpha=.10;c.translate(x,y+h*.6*e);c.scale(e*v,-e*.8);c.beginPath();c.rect(-120,-70,240,72);c.clip();cao(a,t,0);c.restore();}
  c.save();c.translate(x,y-h*e);if(a.an==='deita'){/* deitado de lado, com o peso no chão */c.scale(e*v,e);c.translate(0,-62);c.rotate(-PI/2);c.translate(0,140);}else c.scale(e*v*(1-n.am*.7),e*(1+n.am));cao(a,t,f);c.restore();
  if(a.an==='cava'){/* terra em arco: sai da pata, cai com a gravidade e fica no chão */const lado=a.terra||1;for(let j=0;j<12;j++){const T=1.5,u=(t+j*T/12)%T,vx=70+j*37%80,vy=250+j*53%120,Gt=900,q=2*vy/Gt,w=Math.min(u,q),X=x+lado*(62*e+vx*w*e),Y=y-(vy*w-Gt*w*w/2)*e+3;c.globalAlpha=u>q?lim(1-(u-q)/(T-q),0,1):1;el(X,Y,(3.4+j%3*1.4)*e,(2.8+j%2*1.4)*e,j%2?'#5a3a20':'#7a5230',j);c.globalAlpha=1;}}
  if(a.zz)for(let j=0;j<3;j++){const k=(t*.38+j/3)%1;c.globalAlpha=S(k*PI);kit.texto('Z',x-60*e+k*26,y-150*e-k*70,16+k*16,'#fff');c.globalAlpha=1;}}
 c.restore();if(o.eco)o.eco.forEach(([x,y],j)=>{const k=t-.5-j*.38;if(k>0){c.globalAlpha=lim(1-j*.22,0,1)*su(k*4)*(1-su((k-1.2)*1.6));kit.texto('AU!',x,y,46-j*8,'#fff');c.globalAlpha=1;}});if(cc&&fa)kit.legenda(c,fa[1],COR[fa[0]],t,d);};
C.abertura=(ctx,s,e,t,AB)=>{const z=1.05-t*.008;C.cena(ctx,['frente',9,[A(0,205,205,'acena','f',1),A(1,505,505,'para','f',0)],null,'',{p:[.5,.5],z:[1.04,1.05]}],t,false);c.save();c.globalAlpha=su((t-.3)*2);kit.texto('Pipoca e Paçoca',W/2,50,56,'#fff',590,LN,15);kit.texto('CASA À VISTA',W/2,100,34,'#ffe14a',500,LN,11);c.globalAlpha=su((t-1)*2);kit.texto(e.t,W/2,452,31,'#8af0ff');c.restore();kit.iris(su(t*2));if(t>AB-.35)kit.iris(1-su((t-(AB-.35))/.35));};
/* ---------- episódios ---------- */
const A=(q,x0,x1,an,g,ex,m)=>({q,x0,x1,an,g,ex,...m}),PI_=0,PA_=1,E={v:-1};
const SE={id:'caes',foto:1,t:'Pipoca e Paçoca: Casa à Vista',d:'Dois cachorrinhos mostram uma casa que está à venda. Eles não têm licença. Têm focinho.',k:['#2f9a6a','#8af0ff'],cred:'Marionete do cachorrinho: gaejoook',ep:[
 {t:'Vende-se, com Eco',c:[
  ['frente',3.8,[A(0,205,205,'acena','f',0),A(1,505,505,'para','f',0)],[0,'Eu sou a Pipoca, ele é o Paçoca, e isto é uma CASA!'],'',{p:[.4,.5]}],
  ['frente',3.0,[A(1,505,505,'cruza','f',2),A(0,205,205,'para','t',0)],[1,'Cheira a oportunidade. E a gato.'],'',{p:[.5,.65],z:[1.06,1.10]}],
  ['sala',3.6,[A(0,-90,330,'anda','p',0,{para:3.2})],[0,'Sala enorme! Sem nenhum móvel no caminho!'],'',{p:[.1,.5]}],
  ['sala',3.2,[A(0,330,330,'dois','f',1)],[0,'E tem eco! AU!'],'',{eco:[[92,92],[214,62],[560,82],[572,232]],p:[.5,.5]}],
  ['corredor',3.8,[A(1,520,520,'para','t',2,{v:-1,cab:-.12}),A(0,190,190,'para','t',2)],[1,'Esse ventilador corre atrás do próprio rabo há anos.'],'',{p:[.3,.4]}],
  ['corredor',2.4,[A(1,520,520,'cruza','f',3),A(0,190,190,'para','t',0)],[1,'Respeito.'],'',{p:[.4,.44],z:[1.06,1.10]}],
  ['cozinha',3.4,[A(1,290,350,'anda','p',0,{para:1.7,y:434})],[1,'Olha! Um armário que guarda o frio!'],'',{p:[.4,.6]}],
  ['cozinha',3.0,[A(1,350,350,'para','c',0,{y:434})],[1,'Abri… e está VAZIO!'],'',{p:[.6,.62],z:[1.06,1.12]}],
  ['quarto',3.6,[A(0,190,190,'aponta','t',0),A(1,520,520,'para','f',0)],[0,'Duas janelas: uma para latir e outra para latir mais.'],'',{p:[.35,.55]}],
  ['fundos',3.6,[A(1,430,430,'cava','t',1,{terra:1}),A(0,170,170,'para','t',2)],[1,'O quintal! É aqui que eu enterro o contrato!'],'',{p:[.3,.5]}],
  ['frente',3.6,[A(0,195,195,'dois','f',1),A(1,515,515,'danca','f',1)],[0,'Vendida! Aceitamos dinheiro, cartão e osso.']]]},
 {t:'O Barulho no Corredor',c:[
  ['quarto',3.4,[A(0,215,215,'deita','f',4,{zz:1}),A(1,540,540,'para','f',4)],[1,'Hora da soneca…'],'',{escuro:.34}],
  ['quarto',2.8,[A(1,520,520,'treme','f',2),A(0,195,195,'treme','f',2)],[1,'Pipoca! O corredor fez BLOP!'],'',{escuro:.34}],
  ['copa',3.4,[A(1,530,530,'para','t',2,{v:-1}),A(0,240,240,'para','t',2)],[1,'Vai você. A sua patinha é mais corajosa.'],'',{escuro:.2}],
  ['copa',2.8,[A(0,240,240,'cruza','f',5),A(1,530,530,'para','t',3,{v:-1})],[0,'É a MESMA patinha!'],'',{escuro:.2,z:[1.06,1.10]}],
  ['corredor',4.0,[A(0,290,520,'anda','p',2,{para:3.6}),A(1,60,250,'anda','p',2,{para:3.6})],[0,'Devagar… é depois daquela porta…'],'',{escuro:.26,p:[.2,.9]}],
  ['corredor',3.0,[A(0,520,520,'treme','f',2),A(1,250,250,'treme','f',2)],[0,'É uma… BANHEIRA!!!'],'',{p:[.9,1],z:[1.06,1.12]}],
  ['sala',2.6,[A(0,470,-190,'corre','p',2,{v:-1,solto:1}),A(1,790,130,'corre','p',2,{v:-1,solto:1})],[1,'Banheira quer dizer BANHO!'],'',{p:[.7,.3]}],
  ['copa2',2.6,[A(0,470,-190,'corre','p',2,{v:-1,solto:1}),A(1,790,130,'corre','p',5,{v:-1,solto:1})],[1,'Pela porta! Pela porta!'],'',{p:[.7,.3]}],
  ['fundos',3.4,[A(0,190,190,'dois','f',1),A(1,520,520,'pula','f',1)],[0,'Livres! E rolamos na lama para comemorar!'],'',{lama:1}],
  ['fundos',3.4,[A(1,520,520,'cruza','f',4),A(0,190,190,'para','f',2)],[1,'Pipoca… e lama quer dizer o quê?'],'',{lama:1,z:[1.04,1.08]}],
  ['fundos',2.4,[A(0,190,190,'treme','f',4),A(1,520,520,'treme','f',4)],[0,'…Banho.'],'',{lama:1,z:[1.08,1.14]}]]},
 {t:'Quem Roubou o Sofá?',c:[
  ['sala',3.0,[A(1,-120,350,'corre','p',2,{para:2.5})],[1,'Cheguei, sofá! Vim te amar!'],'',{p:[.2,.5]}],
  ['sala',3.0,[A(1,350,350,'treme','f',2)],[1,'ROUBARAM O SOFÁ!'],'',{p:[.5,.5],z:[1.06,1.14]}],
  ['copa2',3.6,[A(0,300,300,'para','f',5,{det:1,lupa:1})],[0,'Detetive Pipoca. Ninguém sai. Ninguém senta.'],'',{p:[.3,.45]}],
  ['cozinha',3.6,[A(0,300,300,'para','p',5,{det:1,lupa:1,y:434})],[0,'Suspeita número um: a geladeira. Muito fria.'],'',{p:[.45,.65]}],
  ['cozinha',3.2,[A(1,300,300,'aponta','t',2,{y:434})],[1,'Perguntei tudo. Ela só faz vrrrrr.'],'',{p:[.65,.65],z:[1.06,1.10]}],
  ['copa',3.6,[A(0,220,220,'para','t',5,{det:1,lupa:1,cab:-.12}),A(1,560,560,'para','t',2,{v:-1,cab:.12})],[0,'Suspeito dois: o ventilador. Vive dando voltas.'],'',{p:[.45,.65]}],
  ['quarto',3.6,[A(0,195,195,'cruza','f',2,{det:1}),A(1,520,520,'para','t',2,{v:-1})],[0,'Paçoca… a casa está à venda. Ela já veio vazia.']],
  ['quarto',3.0,[A(1,520,520,'dois','f',5),A(0,195,195,'para','t',2,{det:1})],[1,'ENTÃO FOI O CORRETOR!']],
  ['frente',3.2,[A(0,200,200,'para','t',2,{det:1}),A(1,510,510,'para','t',3,{v:-1})],[0,'Paçoca. O corretor somos NÓS.'],'',{p:[.4,.5]}],
  ['frente',3.6,[A(1,515,515,'danca','f',1),A(0,195,195,'danca','f',1,{det:1})],[1,'Caso encerrado! Cadê o meu biscoito?']]]}]};
D.poe(SE,['Comprei a casa. Veio com dois cachorros.','A geladeira é inocente!','Meu ventilador também corre atrás do rabo.','O Paçoca me entende.']);
})();
