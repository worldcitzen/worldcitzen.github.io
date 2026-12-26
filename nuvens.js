/* Céu: nuvens de vapor iluminadas de cima, poente, estrelas e lua. As nuvens são uma folha só, repartida por todas as cidades. */
(() => {
const T3=THREE;let TX=null;
const folha=()=>{if(TX)return TX;const im=new Image(),t=TX=new T3.Texture(im);t.wrapS=T3.RepeatWrapping;t.colorSpace=T3.NoColorSpace;t.premultiplyAlpha=false;t.dispose=()=>{};t.anisotropy=2;t.tem={value:0};im.onload=()=>{t.needsUpdate=true;t.tem.value=1;};im.src='nuvens.webp';return t;};
window.CEU={folha,
 veste(m,uT,gira){const t=folha(),u=m.ceuU={nuv:{value:t},tem:t.tem,uT,gi:{value:gira},n:{value:0}};m.onBeforeCompile=s=>{Object.assign(s.uniforms,{nuv:u.nuv,tem:u.tem,uTc:uT,gi:u.gi,nn:u.n});
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D nuv;uniform float tem,uTc,gi,nn;
float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}`).replace('#include <map_fragment>',`
vec3 base=texture2D(map,vMapUv).rgb;float el=(vMapUv.y-.5)*3.2143;/* 0 no horizonte, 1 a 56 graus */
float po=nn*(1.-nn)*4.;/* perto de 1 no poente */
vec3 cu=base*diffuseColor.rgb;
/* poente: laranja embaixo, rosa no meio, roxo em cima */
vec3 pq=mix(vec3(1.,.50,.20),vec3(.93,.30,.42),smoothstep(0.,.35,el));pq=mix(pq,vec3(.30,.22,.52),smoothstep(.25,.95,el));cu=mix(cu,pq,po*.62*smoothstep(1.35,.0,el));
/* brilho da cidade no pé do céu, à noite */
cu+=vec3(.20,.10,.22)*nn*nn*exp(-max(el,0.)*5.)*.55;
/* estrelas */
if(nn>.35&&el>.02){vec2 g=vec2(vMapUv.x*260.,vMapUv.y*130.),c=floor(g),f=fract(g)-.5;float r=hs(c);if(r>.90){vec2 o=(vec2(hs(c+3.1),hs(c+7.7))-.5)*.7;float d=length(f-o),b=smoothstep(.10+.05*hs(c+1.),.0,d)*(.45+.55*hs(c+9.))*(.75+.25*sin(uTc*(1.+3.*r)+r*90.));cu+=mix(vec3(.75,.86,1.),vec3(1.,.90,.74),hs(c+5.))*b*smoothstep(.35,.8,nn)*smoothstep(.02,.25,el);}}
/* nuvens, andando bem devagar */
if(tem>.5&&el>-.01&&el<1.){vec4 q=texture2D(nuv,vec2(vMapUv.x+gi+uTc*.00022,clamp(el,0.,1.)));float l=q.r;
 vec3 som=mix(vec3(.36,.52,.78),vec3(.42,.20,.36),po),lu=mix(vec3(1.),vec3(1.,.66,.46),po);som=mix(som,vec3(.030,.040,.115),smoothstep(.45,1.,nn));lu=mix(lu,vec3(.20,.24,.46),smoothstep(.45,1.,nn));
 vec3 v=mix(som,lu,smoothstep(.12,.98,l));v=mix(v,cu,.30*smoothstep(.30,.0,el));/* as de longe pegam a cor do ar */cu=mix(cu,v,q.a*smoothstep(-.01,.05,el));}
diffuseColor.rgb=cu;`);};m.customProgramCacheKey=()=>'ceu1';},
 hora(m,n){m.ceuU&&(m.ceuU.n.value=n);}};
})();
