/* Rotina: comer mordida por mordida, portas que abrem e fecham, ferramentas de trabalho e barriga de grávida */
(() => {
const T3=THREE,PI=Math.PI,S=Math.sin,K=Math.cos,P0=Boneco.prototype,lim=(x,a,b)=>x<a?a:x>b?b:x,su=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t;
/* ---------- comer: leva à boca, morde, baixa e mastiga ---------- */
const CIC=2.5,BOCA=[1.12,1.61,1.10],PRATO=[.80,1.25,1.05];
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
})();
