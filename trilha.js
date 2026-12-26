/* Trilha própria: violão dedilhado, feito na hora dentro do aparelho (corda de Karplus-Strong). Três músicas originais, baixinhas e sem pressa. */
(() => {
let J=null,no=null,rel=0;const cache=new Map();
const nota=(a,midi)=>{let b=cache.get(midi);if(b&&b.sampleRate===a.sampleRate)return b;const sr=a.sampleRate,f=440*Math.pow(2,(midi-69)/12),N=Math.round(sr/f),len=Math.round(sr*3.2),d=(b=a.createBuffer(1,len,sr)).getChannelData(0),r=new Float32Array(N);let p=0,s=midi*97+13;const rd=()=>(s=(s*16807)%2147483647)/2147483647*2-1;
  /* palhetada macia: o ruído inicial já vem filtrado, como polpa de dedo */for(let i=0;i<N;i++){p+=(rd()-p)*.45;r[i]=p;}let m=0;for(let i=0;i<N;i++)m+=r[i]/N;for(let i=0;i<N;i++)r[i]-=m;
  for(let i=0,k=0;i<len;i++){const n=(k+1)%N,v=r[k];d[i]=v*Math.min(1,i/90)*Math.min(1,(len-i)/4000);r[k]=(v+r[n])*.4985;k=n;}cache.set(midi,b);return b;};
/* acordes: baixo e três vozes (números MIDI); o desenho do dedilhado é a ordem */
const M={
 manha:{bpm:72,ac:[[50,62,66,69],[47,62,66,71],[43,62,67,71],[45,61,64,69],[50,64,66,69],[43,59,67,74],[45,62,64,69],[50,62,66,69]],des:[0,2,1,3,0,2,3,1],mel:[78,0,0,76,74,0,71,0,74,0,0,69,71,0,73,0]},
 chuva:{bpm:58,ac:[[45,60,64,69],[41,60,64,69],[43,59,62,67],[40,59,64,67],[45,60,64,71],[41,57,65,72],[38,57,62,65],[40,56,59,64]],des:[0,1,2,3,2,1,3,2],mel:[72,0,71,0,69,0,0,0,67,0,69,0,64,0,0,0]},
 casa:{bpm:66,ac:[[43,59,62,67],[48,60,64,67],[40,59,64,67],[50,57,62,66],[43,62,67,71],[48,60,67,76],[45,60,64,69],[50,62,66,69]],des:[0,3,1,2,0,2,1,3],mel:[74,0,0,0,76,0,74,0,71,0,0,0,69,0,71,0]}};
const para=(t=1.6)=>{if(!no)return;const{g,q}=no,a=J.ac();clearInterval(rel);no=null;g.gain.cancelScheduledValues(a.currentTime);g.gain.setValueAtTime(g.gain.value,a.currentTime);g.gain.linearRampToValueAtTime(0,a.currentTime+t);setTimeout(()=>{g.disconnect();q.disconnect();if(!no)window.MUSCEU=0;},t*1000+300);};
window.TRILHA={liga(j){J=j;},para,tocando:()=>no&&no.nome,
 toca(nome,seg=20){const a=J&&J.ac&&J.ac();if(!a||!J.E.som||!M[nome])return;if(no&&no.nome===nome){no.fim=a.currentTime+seg;return;}para(.6);
  const g=a.createGain(),lp=a.createBiquadFilter(),d=a.createDelay(.6),fb=a.createGain(),q=a.createGain();lp.type='lowpass';lp.frequency.value=2600;d.delayTime.value=.27;fb.gain.value=.26;q.gain.value=.22;
  g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.55,a.currentTime+1.5);lp.connect(g);lp.connect(d);d.connect(fb).connect(d);d.connect(q).connect(g);g.connect(a.destination);
  const m=M[nome],passo=30/m.bpm,o={nome,g,q,fim:a.currentTime+seg};no=o;window.MUSCEU=1;let i=0,t=a.currentTime+.15;
  const toca=(midi,quando,v)=>{const s=a.createBufferSource(),k=a.createGain();s.buffer=nota(a,midi);k.gain.value=v;s.connect(k).connect(lp);s.start(quando);};
  const anda=()=>{if(no!==o)return;if(a.currentTime>o.fim){para(3);return;}while(t<a.currentTime+.6){const c=m.ac[(i>>3)%m.ac.length],p=i%8,j=m.des[p],h=(Math.random()-.5)*.018;
      if(p===0||p===4)toca(c[0]+(p===4?7:0),t+h,.34);toca(c[j]+(j?0:12),t+h+.006,.20+(p%2?0:.05));
      const w=m.mel[(i>>1)%m.mel.length];if(w&&i%2===0&&(i>>6)%2===1)toca(w,t+h+.012,.17);i++;t+=passo*(p%2?.94:1.06);}};
  anda();rel=setInterval(anda,200);}};
})();
