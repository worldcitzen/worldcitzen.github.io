/* Mãos que seguram de verdade: cada objeto tem um jeito de pegar. Os dedos se fecham em volta dele, a palma encosta e o braço leva até onde faz sentido */
(()=>{
const T3=THREE,PI=Math.PI,S=Math.sin,P0=Boneco.prototype,V=(x,y,z)=>new T3.Vector3(x,y,z),su=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);},B=(x,y,z)=>new T3.Quaternion().setFromRotationMatrix(new T3.Matrix4().makeBasis(V(...x),V(...y),V(...z)));
/* como o objeto fica no quadro da mão direita: dedos para -x, palma para -y, polegar para +z */
const PE=B([1,0,0],[0,0,1],[0,-1,0]),PALMA=B([-1,0,0],[0,-1,0],[0,0,1]),PENDE=B([0,-1,0],[1,0,0],[0,0,1]),FONE=B([1,0,0],[0,-1,0],[0,0,-1]);
/* r: raio do que está dentro da mão; x: onde os dedos começam a dobrar; pega: altura do objeto em que a mão segura */
const haste=(r,pega,o={})=>({q:PE,r,x:.084,pega,am:3,G:[-.090,-.185,.165],M:[-.12,1,.08],...o});
const TIPO={
 maca:()=>haste(.042,0,{x:.062,am:2.0,G:[-.075,-.175,.155]}),flores:()=>haste(.012,-.045,{G:[-.070,-.165,.165],M:[-.10,1,.16]}),espelho:()=>haste(.010,-.020,{giro:PI*.42,G:[-.085,-.130,.170],M:[-.06,1,-.06]}),cajado:()=>haste(.012,.0,{G:[-.125,-.150,.150],M:[-.02,1,.0]}),agulha:()=>haste(.007,-.030,{G:[-.085,-.150,.170]}),
 palito:()=>haste(.012,-.030,{giro:PI*.40,G:[-.050,-.105,.175],M:[-.16,1,-.10]}),chuva:()=>haste(.008,.02,{G:[-.095,-.115,.140],M:[.04,1,-.02]}),
 alca:()=>({q:PENDE,r:.010,x:.084,pega:0,am:3,pende:1,G:[-.155,-.330,.045],M:[.12,.05,1]}),
 cesta:()=>({...TIPO.alca(),G:[-.170,-.315,.095]}),
 fone:()=>({q:FONE,r:.010,x:.078,ox:.052,oy:.020,am:1.9,cy:.017,G:[-.012,-.130,.180],M:[-.10,.80,.55]})};
const cx=new T3.Box3(),medida=g=>{const p=g.position.clone(),q=g.quaternion.clone(),s=g.scale.clone(),pai=g.parent;pai&&pai.remove(g);g.position.set(0,0,0);g.quaternion.identity();g.scale.setScalar(1);g.updateMatrixWorld(true);cx.setFromObject(g);g.position.copy(p);g.quaternion.copy(q);g.scale.copy(s);const t=cx.getSize(V(0,0,0)),c=cx.getCenter(V(0,0,0));return{w:Math.max(t.x,t.z)/2,m:Math.min(t.x,t.z)/2,h:t.y,y0:cx.min.y,c};};
const comida=g=>{const t=g.userData.comida,i=g.children[0];i.position.set(0,0,0);const redu={burger:.92,sad:.9,milho:.62,frutas:.55,muffin:.86,cupcake:.86,pipoca:.8}[t]||1;i.scale.multiplyScalar(redu);const d=medida(g),y=f=>-(d.y0+d.h*f),R=(f,k)=>i.position.set(-d.c.x,y(f),-d.c.z)&&k;
 if(/milho|frutas/.test(t))return R(0,{q:PALMA,r:0,prato:1,ox:.058,oy:.020,x:.070,cy:.10,am:.30,pega:0,G:[-.075,-.190,.165],M:[-1,.0,.30]});
 if(t==='sad')return R(1,TIPO.alca());
 if(t==='burger')return R(.5,haste(d.w*.96,0,{x:.060,am:.95,duas:1,G:[0,-.150,.215],M:[0,1,.10],boca:[0,-.034,.222]}));
 if(/muffin|cupcake/.test(t))return R(.30,haste(d.w*.74,0,{x:.066,am:2.2,boca:[-.020,-.052,.165]}));
 /* copo, garrafa, caixinha: em pé, com a mão em volta */const c=Math.min(.040,t==='batata'||t==='pipoca'?(d.w+d.m)/2*.86:d.w*.88);return R(.42,haste(c,0,{giro:/batata|pipoca/.test(t)?-.95:0,x:.072,am:2.3,boca:/agua|refri/.test(t)?[-.030,-.055,.160]:[-.035,-.075,.160],vira:/agua/.test(t)?.75:0}));};
const espec=o=>{const u=o.userData;if(u.cabo||u.mic)return null;if(u.esp!==undefined)return u.esp;let e=null;if(u.flip)e=TIPO.fone();else if(u.comida)e=comida(o);else if(u.pega&&TIPO[u.pega])e=TIPO[u.pega]();else if(u.guarda)e=TIPO.chuva();else if(!u.tex){const d=medida(o);if(d.h>.001)e=haste(Math.min(.03,Math.max(.008,d.m)),0);}
 if(e){e.cy=e.cy??e.r+.011;e.ox=e.ox??e.x;e.oy=e.oy??e.cy;}return u.esp=e;};
/* ---------- os dedos ---------- */
const curva=(b,g,osso,sg,q)=>{const p=g.attributes.position,n=g.attributes.normal,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,W=b.J[osso],e=b.hE,x0=q.x*e,cy=-q.cy*e,R=q.cy*1.22*e;for(let i=0;i<p.count;i++){let w=0;for(let k=0;k<4;k++)if(si.getComponent(i,k)===osso)w+=sw.getComponent(i,k);if(w<.6)continue;const x=(p.getX(i)-W[0])*sg,y=p.getY(i)-W[1],z=p.getZ(i)-W[2],s=x-x0;
  /* polegar: sai do lado e dobra por cima, fechando o anel */if(z>.030*e&&x<.088*e&&x>.012*e&&!q.prato){if(q.joia){p.setZ(i,W[2]+.030*e+(z-.030*e)*1.22);continue;}const t=su(.030*e,.062*e,z),a=t*Math.min(.95,.45+q.cy*8);const yy=y-.006*e*t,dz=z-.030*e;p.setY(i,W[1]+yy*Math.cos(a)-dz*S(a));p.setZ(i,W[2]+.030*e+dz*Math.cos(a)+yy*S(a)*.3);continue;}
  if(s<=0)continue;const a=Math.min(q.am,s/R),r=y-cy,s0=S(a),c0=Math.cos(a),so=s>q.am*R?s-q.am*R:0;p.setXYZ(i,W[0]+sg*(x0+s0*r+c0*so),W[1]+cy+c0*r-s0*so,p.getZ(i));if(n){const nx=n.getX(i)*sg,ny=n.getY(i);n.setXYZ(i,sg*(nx*c0+ny*s0),-nx*s0+ny*c0,n.getZ(i));}}};
const GU=new WeakMap();
const fechaMao=(b,q)=>{const M=b.mesh;if(!M||b.gAb)return;const g0=window.LOD?LOD.base(M):M.geometry,k=[q.x,q.cy,q.am,q.duas||0,q.prato||0,q.joia||0].join();let c=GU.get(g0);if(!c)GU.set(g0,c=[]);let h=c.find(x=>x.k===k);if(!h){/* só posição e luz mudam; o resto é o mesmo corpo */const g=new T3.BufferGeometry();for(const a in g0.attributes)g.setAttribute(a,/position|normal/.test(a)?g0.attributes[a].clone():g0.attributes[a]);g.setIndex(g0.index);g.boundingSphere=g0.boundingSphere;g.boundingBox=g0.boundingBox;curva(b,g,10,-1,q);if(q.duas)curva(b,g,7,1,q);h={k,g};window.LOD&&LOD.herda&&LOD.herda(g0,g);c.push(h);if(c.length>3)c.shift().g.dispose();}b.gAb=g0;b.gMao=1;M.geometry=b.cont.geometry=h.g;};
const abreMao=b=>{if(!b.gMao)return;b.gMao=0;if(b.gAb&&b.mesh){b.mesh.geometry=b.cont.geometry=b.gAb;}b.gAb=null;};
const medeE=b=>{b.hE=(b.J[10][0]-b.J[8][0])/-.2453;};
const poe=(b,o,q)=>{const e=b.hE;o.position.set(-q.ox*e,-q.oy*e,0);o.quaternion.copy(q.q);if(q.giro)o.rotateY(q.giro);if(q.pega)o.position.add(V(0,-q.pega,0).applyQuaternion(q.q));};
const sg0=P0.segurar;P0.segurar=function(obj,lado){medeE(this);abreMao(this);this.pega=null;/* o personagem do jogador já vem de punho fechado por causa do microfone: abre a mão para comer e fecha de novo depois */const fer=o=>o&&(o.userData.cabo||o.userData.mic);if(this.v.punho&&obj&&!fer(obj)){this.puR=1;this.v.punho=0;this.vestir(this.v);}else if(this.puR&&!(obj&&!fer(obj))){this.puR=0;this.v.punho=1;this.vestir(this.v);}sg0.call(this,obj,lado);if(!obj||this.v.punho)return;const q=espec(obj);if(!q)return;if(this.naMao.parent!==this.ossos[10])this.ossos[10].add(obj);this.pega=q;this.pegaO=obj;this.fmT=0;fechaMao(this,q);poe(this,obj,q);};
const ve=P0.vestir;P0.vestir=function(v){if(this.gMao){this.gMao=0;}ve.call(this,v);if(this.pega&&this.naMao&&!v.punho)fechaMao(this,this.pega);};
/* ---------- o braço ---------- */
const CALMO=/^(parado|andar|conversar|pensar|comer|celular|ligar|teste|sentar|sentarBorda|sentarChao|escolher)$/,CIC=2.5,leva=ta=>{const u=(ta%CIC)/CIC;return su(0,.20,u)*(1-su(.34,.54,u));},G=V(0,0,0),MM=V(0,1,0),Q=new T3.Quaternion(),Q2=new T3.Quaternion();
const at=P0.atualizar;P0.atualizar=function(dt,longe){at.call(this,dt,longe);const o=this.ossos;
 /* guarda-chuva vem do clima, sem passar por segurar */if(this.chuva&&!this.naMao&&!this.pega){const g=o[10].children.find(c=>c.userData.guarda);if(g&&!this.v.punho){medeE(this);const q=espec(g);this.pega=q;this.pegaO=g;fechaMao(this,q);poe(this,g,q);}}else if(this.pega&&this.pegaO.userData.guarda&&!this.chuva){abreMao(this);this.pega=null;}
 const q=this.pega;if(!q||!this.pegaO||!this.pegaO.parent){this.hk=(this.hk||0)*Math.exp(-dt*8);return;}
 const e=this.hE,t=this.t,ob=this.pegaO,an=this.anim,fo=ob.userData.flip,J=this.J,y0=(J[4][1]-J[2][1])/e;let g=q.G,m=q.M,on=CALMO.test(an)?1:0;
 if(fo){if(an==='ligar'){g=[-.158,.088,.030];m=[.02,.80,-.60];}else if(an!=='celular')on=0;/* a tampa abre com mola e fecha antes de guardar */this.tf=(this.tf||0)+dt;const ab=this.fechaF?Math.max(0,1-(this.fechaF+=dt)*4):Math.min(1,Math.max(0,this.tf-.22)*3.2),mo=ab<1?ab*ab*(3-2*ab):1+Math.exp(-(this.tf-.53)*9)*S((this.tf-.53)*26)*.16,fim=an==='ligar'?-1.15:-.80;fo.t.rotation.x=1.52+(fim-1.52)*mo;fo.tela.material.color.set(an==='celular'&&S(t*7)>.6?'#ffffff':'#bfe8ff');}
 let k=0;if(an==='comer'&&q.boca){k=leva(this.ta);g=g.map((v,i)=>v+(q.boca[i]-v)*k);if(q.vira)m=[m[0]+.1*k,m[1],m[2]-q.vira*k*1.6];}
 const anda=an==='andar'?S(t*7.2)*.010:0,al=1-Math.exp(-dt*13),K0=this.hk===undefined||this.hk<.03;G.set(g[0]*e,(y0+g[1]+anda+S(t*1.9)*.002)*e,g[2]*e);MM.set(...m).normalize();if(!this.hG||K0){this.hG=G.clone();this.hM=MM.clone();}else{this.hG.lerp(G,al);this.hM.lerp(MM,al).normalize();}
 this.hk=(this.hk||0)+(on-(this.hk||0))*(1-Math.exp(-dt*9));
 if(this.hk>.01){const k2=this.hk*this.hk*(3-2*this.hk);this.agX=q.ox;this.agY=q.oy;this.agarra(1,this.hG,this.hM,k2,e);if(q.duas)this.agarra(0,this.hG,this.hM,k2,e);this.agX=this.agY=undefined;
  /* prato numa mão, a outra leva a comida à boca; no celular, a outra mão digita */if(q.prato&&an==='comer'||fo&&an==='celular'){const c=q.prato?leva(this.ta):0;if(q.prato)G.set((.045-.020*c)*e,(y0-.150+.115*c)*e,(.185-.02*c)*e);else G.set((.075+S(t*9)*.004)*e,(y0-.165+Math.abs(S(t*13))*.006)*e,.185*e);this.agX=.105;this.agY=.012;this.agarra(0,G,MM.set(.25,.75,.6).normalize(),k2,e);this.agX=this.agY=undefined;}}
 /* sacola e cesta pendem sempre para baixo */if(q.pende){Q.copy(o[0].quaternion);for(const i of[1,2,8,9,10])Q.multiply(o[i].quaternion);ob.quaternion.copy(Q.invert());}};
const gc=window.guardaChuva;window.guardaChuva=k=>{const g=gc(k);g.userData.guarda=1;return g;};
window.MAOS={espec,forma:(b,q)=>{if(b.v.punho||b.pega)return;medeE(b);abreMao(b);if(q)fechaMao(b,q);}};
})();
