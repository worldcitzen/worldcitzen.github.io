'use strict';
/* Tela filmada por uma câmera: o desenho arco-íris que aparece quando a grade da tela briga com a grade da câmera.
   Um canvas pequeno, 12 quadros por segundo e só enquanto a tela está aberta. */
window.FILTRO=(alvo,{q=.5,forca=.55}={})=>{
 const c=document.createElement('canvas'),x=c.getContext('2d'),f=document.createElement('i');c.className='moi';f.className='faixa';c.setAttribute('aria-hidden','true');f.setAttribute('aria-hidden','true');
 const N=1024,LUT=new Float32Array(N);for(let i=0;i<N;i++)LUT[i]=Math.cos(i/N*6.28318);
 const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;let W=0,H=0,im,A,B,G,K,L,on=0,id=0,t0=0,s=Math.random()*50;
 function medida(){const w=Math.max(40,Math.round(alvo.clientWidth*q)),h=Math.max(40,Math.round(alvo.clientHeight*q));if(w===W&&h===H)return;W=c.width=w;H=c.height=h;im=x.createImageData(W,H);const n=W*H;A=new Float32Array(n);B=new Float32Array(n);G=new Float32Array(n);K=new Float32Array(n);L=new Float32Array(n);
  for(let j=0,i=0;j<H;j++)for(let k=0;k<W;k++,i++){const u=k/W,v=j/W,hh=H/W,
    /* a tela vista meio torta e curva: três morros e uma sela */
    m1=Math.exp(-((u-.86)**2/.030+(v-hh*.20)**2/.055)),m2=Math.exp(-((u-.30)**2/.060+(v-hh*.86)**2/.020)),m3=Math.exp(-((u-.10)**2/.02+(v-hh*.42)**2/.05)),sl=(u-.52)*(v-hh*.42)*11+((u-.52)**2-(v-hh*.42)**2)*11;
   A[i]=N*(sl+m1*4.4+m2*4.8+m3*2.2+Math.sin(u*5+v*3)*.35);
   B[i]=N*(Math.sin(u*4.2+v*2.2)*2.3+m1*2.2+m2*1.6+u*u*2.5);
   G[i]=N*(Math.sin(v*4+u*1.3)*1.9+m2*1.4);
   K[i]=.36+.70*Math.min(1,m1*1.25+m2*1.2+m3*.55+Math.exp(-((v-hh*.40-(u-.5)*-.35)**2/.012))*.75);
   L[i]=Math.max(0,1-Math.hypot(u-.12,(v-hh*.10))*2.4);}}
 function pinta(t){medida();const d=im.data,n=W*H,m=N-1,a1=Math.round((t*.10+Math.sin(t*.7+s)*.35)*N)+N*4096,b1=Math.round((Math.sin(t*.9+s)*.45+t*.21)*N)+N*4096,g1=Math.round((Math.sin(t*.63+s*2)*.5)*N)+N*4096,c1=N/3|0,c2=c1*2,F=forca;
  for(let i=0,p=0;i<n;i++,p+=4){const a=(A[i]+a1)|0,b=(B[i]+b1)|0,g=(G[i]+g1)|0,k=K[i],l=LUT[b&m]*25+LUT[g&m]*13,dt=L[i]>0?(LUT[b>>2&m]*LUT[g>>2&m]>.12?34*L[i]:-6*L[i]):0,f=k*62*F,bs=128+(l+dt)*F;
   d[p]=bs+LUT[a&m]*f;d[p+1]=bs+LUT[a+c1&m]*f*.86;d[p+2]=bs+LUT[a+c2&m]*f;d[p+3]=255;}
  x.putImageData(im,0,0);}
 function passo(ts){if(!on)return;if(ts-t0>82&&!document.hidden){t0=ts;pinta(ts/1000);}id=requestAnimationFrame(passo);}
 return{c,f,pinta,liga(){if(on)return;if(!c.parentNode)alvo.append(f,c);on=1;pinta(performance.now()/1000);if(!calma)id=requestAnimationFrame(passo);},desliga(){on=0;cancelAnimationFrame(id);}};};
