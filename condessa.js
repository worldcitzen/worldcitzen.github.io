/* Condessa Caracol: só com as imagens do Nico (corpo, cabelo, boca, olho fechado e a alameda). Um passeio de cada vez, numa tomada contínua. */
(() => {
const S=Math.sin,K=Math.cos,PI=Math.PI,abs=Math.abs,lim=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,su=x=>{x=lim(x,0,1);return x*x*x*(x*(x*6-15)+10);},W=640,H=480,LN='#1d1426';
const D=window.DESENHOS,kit=D.kit;let c=null,P={},BG=null,fino=5;const C=window.CONDESSA={ok:false};
const img=b=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src='data:image/webp;base64,'+b;});
let pedi=0;C.pede=()=>{if(pedi||C.ok)return;pedi=1;const s=document.createElement('script');s.src='condessa_dados.js';s.onload=async()=>{try{const d=window.CONDD;for(const k in d.p){const[b,x,y,w,h]=d.p[k];P[k]={i:await img(b),x,y,w,h};}BG=await img(d.alameda);C.ok=true;window.CONDD=null;}catch(e){}};s.onerror=()=>{pedi=0;};document.head.append(s);};setTimeout(C.pede,5000);
const pc=(p,dx=0,dy=0)=>c.drawImage(p.i,p.x+dx,p.y+dy,p.w,p.h);
/* peça que ondula: as fatias são montadas numa tela à parte, sem emenda, e só depois entram na cena */
const TL={},fatias=(k,des,y1)=>{const p=P[k],e=p.i.height/p.h,m=Math.ceil(40*e),L=TL[k+(p.k||'')]||(TL[k+(p.k||'')]=(()=>{const v=document.createElement('canvas');v.width=p.i.width+m*2;v.height=Math.ceil((y1-p.y)*e);return v;})()),q=L.getContext('2d'),h=p.k?2:fino;q.clearRect(0,0,L.width,L.height);for(let y=0;y<L.height;y+=h){const n=Math.min(h,L.height-y);q.drawImage(p.i,0,y,p.i.width,n,m+des(p.y+(y+n/2)/e)*e,y,p.i.width,n);}c.drawImage(L,p.x-m/e,p.y,L.width/e,L.height/e);};
/* ---------- fala: a boca segue as sílabas da frase, com pausa na vírgula e no ponto ---------- */
const AB={a:1,á:1,â:.9,ã:.85,à:1,e:.62,é:.8,ê:.6,i:.36,í:.38,o:.74,ó:.86,ô:.68,õ:.66,u:.40,ú:.42},FE={},frase=x=>FE[x]||(FE[x]=(()=>{const L=[[0,0,1]];let t=.08,ant=0;for(const k of x.toLowerCase()){if(k in AB){if(ant){L[L.length-1][1]=Math.max(L[L.length-1][1],AB[k]);continue;}t+=.085;L.push([t,AB[k],/[oóôõuú]/.test(k)?.80:/[ií]/.test(k)?1.08:1]);t+=.085;ant=1;continue;}ant=0;if(/[mbp]/.test(k)){t+=.02;L.push([t,.02,1]);}else if(/[,;:]/.test(k)){t+=.05;L.push([t,0,1]);t+=.26;L.push([t,0,1]);}else if(/[.!?…]/.test(k)){t+=.06;L.push([t,0,1]);t+=.42;L.push([t,0,1]);}else if(/[a-zç]/.test(k)&&L[L.length-1][1]>.3){L.push([t+.012,L[L.length-1][1]*.45,1]);}}L.push([t+.12,0,1]);return{L,d:t+.12};})()),
 abre=(x,t)=>{const{L,d}=frase(x);if(t<=0||t>=d)return[0,1];let i=1;while(i<L.length-1&&L[i][0]<t)i++;const a=L[i-1],b=L[i],g=lim((t-a[0])/Math.max(.001,b[0]-a[0]),0,1),q=g*g*(3-2*g);return[mix(a[1],b[1],q),mix(a[2],b[2],q)];};
/* ---------- rosto ---------- */
const olhos=f=>{if(f<=.01)return;if(f>=.995)return pc(P.fechado);c.save();/* a pálpebra desce com os cílios e no fim encosta */c.globalAlpha=lim(f*5,0,1);pc(P.palpebra,0,-15*(1-f));if(f>.72){c.globalAlpha=su((f-.72)/.28);pc(P.fechado);}c.restore();};
const boca=(a,w)=>{if(a<.045)return;const al=lim((a-.045)*9,0,1),L=31*w*(1-.06*a),h=4+a*20;c.save();c.globalAlpha=al;pc(P.semBoca);c.drawImage(P.boca.i,515.3-L/2,200.5-a*1.8,L,h+3);c.restore();};
/* piscadas espaçadas, nunca iguais */
const pisca=T=>{const n=Math.floor(T/3.3),q=S(n*12.9898)*43758.5453,g=T-n*3.3-(.6+(q-Math.floor(q))*1.9);return g<0||g>.34?0:g<.10?su(g/.10):g<.15?1:1-su((g-.15)/.19);};
/* ---------- braços: ombro, cotovelo ---------- */
const OM=[384,334],CO=[238,398],PELE='#fbdfd8',R0=[-.62,-.24],POSE={para:[R0,R0],peito:[[-.18,-2.98],R0],pensa:[R0,[.12,-3.42]],aponta:[R0,[.26,.10]],acena:[R0,[.38,1.02]],abre:[[-.24,.20],[-.24,.20]],cabelo:[[.30,-3.62],R0],juntas:[[-.42,-2.35],[-.42,-2.35]]};
const disco=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=PELE;c.fill();};
const braco=(l,a,b,parte)=>{const p=P.braco;c.save();if(l){c.translate(1033,0);c.scale(-1,1);}c.translate(OM[0],OM[1]);c.rotate(a);c.translate(-OM[0],-OM[1]);if(parte===1){c.save();c.translate(374,342);c.rotate(-.4);c.scale(1.28,1);disco(0,0,24);c.restore();c.save();c.beginPath();c.rect(CO[0]-3,250,200,320);c.clip();pc(p);c.restore();}else{c.translate(CO[0],CO[1]);c.rotate(b);c.translate(-CO[0],-CO[1]);disco(CO[0],CO[1],24.3);c.save();c.beginPath();c.rect(-20,250,CO[0]+23,320);c.clip();pc(p);c.restore();}c.restore();};
/* ---------- a Condessa; pés em (517,1526). e: estado já misturado, T: tempo corrido ---------- */
const condessa=(e,T,a,w)=>{const m=e.passo,v=T*4.6,cor=mix(S(T*1.5)*1.8,abs(S(v))*5,m),inc=S(T*.8)*.005+S(v)*.012*m,te=Math.tan(e.cab+S(T*.95)*.012+S(v+.6)*.012*m+a*.006),cz=y=>y<255?(255-y)*te:0;
 const ba=y=>{const u=Math.pow(lim((y-70)/740,0,1),1.35);return cz(y)+u*(S(T*1.15-y*.0052)*7+S(T*.53+y*.003)*4+S(v-y*.0055)*8*m);},tronco=()=>{c.translate(517,680-cor);c.rotate(inc);c.translate(-517,-680);};
 c.save();tronco();fatias('cabelo',ba,808);c.restore();
 for(const l of[0,1]){const s=Math.max(0,S(v+(l?PI:0)));c.save();if(l){c.translate(1033,0);c.scale(-1,1);}c.translate(0,-s*s*38*m);pc(P.perna);c.restore();}
 c.save();tronco();const B=e.b.map((q,i)=>[q[0]+S(T*1.3+i*1.4)*.014+S(v+i*PI)*.06*m,q[1]+S(T*1.1+i*2)*.02+(i===1?e.ace*S(T*5.2)*.24:0)]);for(const i of[0,1])braco(i,B[i][0],0,1);
 fatias('frente',cz,256);c.save();c.beginPath();c.rect(200,255,640,480);c.clip();pc(P.frente);c.restore();
 c.save();c.transform(1,0,-te,1,255*te,0);boca(a,w);olhos(Math.max(e.fe,pisca(T)));c.restore();
 for(const i of[0,1])braco(i,B[i][0],B[i][1],2);c.restore();};
/* ---------- cena: tudo parte de onde a anterior parou ---------- */
const ESC=.262,fundo=(p,z,y)=>{const e=.64*z,w=(BG.w0||BG.width)*e*1200/1040,h=(BG.h0||BG.height)*e*900/780;c.drawImage(BG,(W-w)*p,(H-h)*y,w,h);};
const estado=(s,t)=>{const o=s[5],a=o.corta?null:s._a,g=su(t/1.8),ga=o.passo?su(lim(t/(s[1]-.15),0,1)*.92+.04):g,A=a?a[5]:o,mi=(k,q=g)=>mix(A[k],o[k],q),pa=POSE[a?A.pose:o.pose],pb=POSE[o.pose],gb=su(t/.95),env=su(t/.5)*(1-su((t-(s[1]-.75))/.7));return{x:mi('x',ga),k:mi('k',ga),y:mi('y',ga),cab:mi('cab'),bx:mi('bx',ga),bz:mi('bz',ga),by:mi('by',ga),fe:mix(A.fe,o.fe,su(t/.4)),ace:mix(A.pose==='acena'?1:0,o.pose==='acena'?1:0,gb),passo:o.passo?env:0,b:pb.map((q,i)=>q.map((v,j)=>mix(pa[i][j],v,gb)))};};
const desenha=(s,t)=>{const e=estado(s,t),T=s._t+t,[a,w]=s[3]?abre(s[3][1],t-.45):[0,1];fundo(e.bx,e.bz,e.by);/* sombra no chão */c.save();c.translate(e.x,e.y+2);c.scale(1,.15);const r=330*e.k,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(24,12,30,.5)');g.addColorStop(1,'rgba(24,12,30,0)');c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();c.save();c.translate(e.x,e.y);c.scale(e.k,e.k);c.translate(-517,-1526);condessa(e,T,a,w);c.restore();/* corte suave quando ela vai para longe */const es=Math.max(s[5].corta?1-su(t/.7):0,s._p&&s._p[5].corta?su((t-(s[1]-.45))/.45):0);if(es>0){c.fillStyle='rgba(18,12,24,'+es+')';c.fillRect(0,0,W,H);}};
/* telinha de poucos pontos: as peças já entram reduzidas, e o desenho custa bem menos */let PM=null,BM=null;const mini=i=>{const w=i.width,h=i.height;return(q=>{if(q>=.95)return i;const v=document.createElement('canvas');v.width=Math.ceil(w*q);v.height=Math.ceil(h*q);const x=v.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,v.width,v.height);return v;});},pequeno=f=>{if(!PM){PM={};for(const k in P){const p=P[k];PM[k]={...p,i:mini(p.i)(.6*p.h/p.i.height),k:'m'};}BM=mini(BG)(Math.min(1,520/BG.width));BM.w0=BG.width;BM.h0=BG.height;}const a=P,b=BG;P=PM;BG=BM;try{f();}finally{P=a;BG=b;}};
const cena0=C.cena=(ctx,s,t,cc)=>{if(ctx.canvas.width<=220&&P!==PM&&C.ok)return pequeno(()=>cena0(ctx,s,t,cc));c=ctx;fino=6;c.save();c.imageSmoothingQuality='high';desenha(s,t);c.restore();if(cc&&s[3])kit.legenda(c,s[3][1],'#ffe4ea',t-.2,s[1]-.2);};
C.abertura=(ctx,s,e,t,AB_)=>{c=ctx;fino=6;c.save();c.imageSmoothingQuality='high';fundo(.5,1.06-t*.012,.7);c.globalAlpha=su((t-.35)/.8);kit.texto('Condessa Caracol',W/2,196+(1-su((t-.35)/.9))*14,60,'#ffe4ea',590,'#2a0c1c',15);c.globalAlpha=su((t-1)/.7);kit.texto(e.t,W/2,262,34,'#ffe14a');c.globalAlpha=1;c.restore();kit.iris(su(t*1.7));};
/* ---------- roteiros. q: enquadramento; pose; f: olhos fechados; a: vem andando ---------- */
const Q={longe:{x:352,k:.105,y:300,bx:.5,bz:1.05,by:.7},inteira:{x:320,k:.262,y:438,bx:.5,bz:1.05,by:.7},lado:{x:220,k:.262,y:438,bx:.72,bz:1.10,by:.7},meio:{x:320,k:.43,y:706,bx:.5,bz:1.14,by:.66},perto:{x:320,k:.80,y:1262,bx:.5,bz:1.30,by:.60},pes:{x:320,k:.62,y:430,bx:.5,bz:1.22,by:1}};
const ce=(fala,q,pose='para',o={})=>['alameda',o.d||+(frase(fala).d+1.35).toFixed(2),[{q:0,an:'para'}],fala?[0,fala]:null,'',{...Q[q],pose,cab:0,fe:0,passo:0,...o}],ep=(t,c)=>{let T=2.6;c.forEach((s,i)=>{s._a=i?c[i-1]:null;s._p=c[i+1]||null;s._t=T;T+=s[1];});return{t,c};};
const vem=(fala,o={})=>{const s=ce(fala,'inteira','para',{passo:1,...o});return s;};
const SE={id:'condessa',t:'Condessa Caracol',d:'Todo fim de tarde ela passeia na alameda e conversa com quem está em casa.',k:['#f2b8c8','#7a3a5a'],foto:1,mod:C,h:'condessa',ep:[
 ep('Um Passeio na Alameda',[
  ce('','longe','para',{d:.9}),
  vem('Oi! Que bom que você veio passear comigo.',{d:4.6}),
  ce('Eu sou a Condessa Caracol, e esta é a minha alameda.','meio','peito',{cab:.03}),
  ce('Eu venho aqui todo fim de tarde, quando o sol fica dourado.','lado','aponta',{cab:-.03}),
  ce('Às vezes o dia é difícil. O meu também foi.','perto','para',{cab:.05}),
  ce('Quando isso acontece, eu fecho os olhos…','perto','peito',{cab:.02}),
  ce('…respiro bem fundo… e escuto as árvores.','perto','peito',{fe:1,cab:-.02}),
  ce('Pronto. O dia não mudou, mas eu estou mais calma.','meio','abre',{cab:.02}),
  ce('Se precisar, volte amanhã. Eu guardo um lugar para você.','inteira','acena',{cab:.04})]),
 ep('O Meu Cabelo',[
  ce('Todo mundo me pergunta a mesma coisa.','meio','para',{cab:.02}),
  ce('“Condessa, esse cabelo é de verdade?”','perto','pensa',{cab:.05}),
  ce('É, sim. Ele cresce desde que eu era menina.','perto','cabelo',{cab:-.03}),
  ce('Lavar leva a manhã inteira. Secar leva a tarde.','meio','abre',{cab:.02}),
  ce('É por isso que eu só saio no fim do dia!','inteira','abre',{cab:-.02}),
  ce('Uma vez eu pensei em cortar bem curtinho.','perto','pensa',{cab:.04}),
  ce('Fechei os olhos e imaginei… Não era eu.','perto','peito',{fe:1,cab:-.02}),
  ce('Então fiquei com ele. Dá trabalho, mas eu gosto de mim assim.','meio','cabelo',{cab:.03}),
  ce('Goste de você também. Até amanhã!','inteira','acena',{cab:.04})]),
 ep('Sapatos Novos',[
  ce('Hoje eu estou estreando sapatos novos.','inteira','abre',{cab:.02}),
  ce('Olhe só. São lindos, e são muito altos.','pes','para'),
  ce('O problema é que eu ainda não sei andar com eles.','meio','peito',{cab:.05}),
  ce('Tem um banco ali do lado. Dá vontade de sentar.','lado','aponta',{cab:-.03}),
  ce('Mas, se eu sentar agora, não chego até você.','perto','pensa',{cab:.04}),
  ce('Então eu vou lá do começo, e venho bem devagar.','longe','para',{corta:1}),
  vem('Um passo… depois o outro… sem pressa nenhuma.'),
  ce('Viu? Cheguei. Devagar também chega.','perto','peito',{cab:.03}),
  ce('Amanhã eu venho de chinelo. Tchau!','inteira','acena',{cab:.04})])]};
D.poe(SE,['Eu também vou respirar fundo hoje.','Devagar também chega. Anotei.','Ela falou comigo, tenho certeza.','Vou passear na alameda amanhã.']);
})();
