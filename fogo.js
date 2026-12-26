/* Fogo que se comporta como fogo: sobe, lambe, se parte, solta fagulha e fumaça, obedece ao vento e apanha da chuva */
(() => {
const T3=THREE,rz=i=>{const x=Math.sin(i*91.17+3.7)*43758.5453;return x-Math.floor(x);};
const U={t:{value:0},v:{value:.2},f:{value:1},s:{value:1}},F=window.FOGO={U};
const VS=`attribute vec4 dado;attribute vec3 lugar;uniform float t,v,f,s;varying vec2 q;varying float k,sd,vida;
void main(){k=dado.x;sd=dado.y;float w=dado.z,h=dado.w;vec3 c=lugar;vec2 p=position.xy;q=vec2(p.x*2.,p.y);vida=1.;
 if(k<.5){h*=f*(.86+.16*sin(t*5.3+sd*40.)+.10*sin(t*11.7+sd*17.));w*=.75+.25*f;}
 else if(k<1.5){float a=fract(t*(.13+.05*fract(sd*7.3))+sd);vida=a;c.y+=.55+a*(2.6+1.3*fract(sd*3.1));c.x+=v*a*a*2.6+sin(t*.9+sd*30.)*.16*a;c.z+=cos(t*.7+sd*21.)*.14*a;float g=.35+a*1.35;w*=g;h*=g;}
 else{float a=fract(t*(.42+.35*fract(sd*5.7))+sd*3.);vida=a;float r=.10+.34*a;c.y+=.30+a*(1.5+1.5*fract(sd*9.1))*f;c.x+=sin(sd*80.+a*9.)*r+v*a*1.6;c.z+=cos(sd*57.+a*7.)*r;w*=(1.-a*.7);h=w;p.y-=.5;}
 vec3 o=(modelMatrix*vec4(c,1.)).xyz,d=cameraPosition-o;vec3 r=normalize(vec3(d.z,0.,-d.x));vec3 u=k<.5?vec3(0.,1.,0.):normalize(cross(normalize(d),r));
 o+=r*p.x*w+u*p.y*h;gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);}`;
const FS=`uniform float t,v,f,s;varying vec2 q;varying float k,sd,vida;
float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float N(vec2 p){vec2 i=floor(p),g=fract(p);g=g*g*(3.-2.*g);return mix(mix(H(i),H(i+vec2(1,0)),g.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),g.x),g.y);}
float B(vec2 p){return N(p)*.55+N(p*2.1+7.)*.28+N(p*4.3+13.)*.17;}
void main(){
 if(k<.5){float y=q.y,tt=t*1.55+sd*37.;/* o calor puxa o desenho para cima e o vento deita a ponta */
  float n=B(vec2(q.x*1.35+sd*9.,y*1.7-tt)),m=B(vec2(q.x*2.6-sd*5.,y*3.1-tt*1.7));float x=q.x-v*.9*y*y+(n-.5)*1.25*y+(m-.5)*.55*y;
  float w=.80*pow(max(0.,1.-y),.62)*smoothstep(-.10,.16,y);float d=1.-abs(x)/max(w,.001);float q1=d+(m-.52)*1.15*(.35+y)-y*y*.22;
  /* línguas que se soltam no alto */q1-=smoothstep(.50,1.,y)*(1.-smoothstep(.40,.62,N(vec2(x*2.+sd*4.,y*3.2-tt*1.25))))*1.1;
  float a=smoothstep(.02,.20,q1);if(a<.03)discard;float T=clamp(q1*1.05+.30-y*.62,0.,1.);
  vec3 c=mix(vec3(.62,.05,.01),vec3(1.,.30,.02),smoothstep(.0,.30,T));c=mix(c,vec3(1.,.66,.10),smoothstep(.26,.56,T));c=mix(c,vec3(1.,.95,.62),smoothstep(.56,.95,T));c=mix(c,vec3(.25,.35,1.),.45*smoothstep(.10,.0,y)*(1.-T*.6));
  gl_FragColor=vec4(c,a*(.94-.35*y));}
 else if(k<1.5){vec2 p=vec2(q.x,q.y*2.-1.);float n=B(p*1.6+vec2(sd*20.,-t*.35));float a=smoothstep(1.,.15,length(p)+(n-.5)*.95);a*=smoothstep(0.,.16,vida)*(1.-vida)*.50*s;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.30,.26,.25),vec3(.62,.61,.63),vida+n*.25),a);}
 else{float a=smoothstep(1.,.25,length(vec2(q.x,q.y*2.-1.)))*(1.-vida*vida);if(a<.05||f<.35&&fract(sd*11.)>f*2.)discard;gl_FragColor=vec4(mix(vec3(1.,.88,.45),vec3(1.,.26,.04),vida),a);}
}`;
let M=null;const mat=()=>M||(M=new T3.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:2}),M.dispose=NADA,M);
/* L: [tipo 0 chama 1 fumaça 2 fagulha, x,y,z, largura, altura] */
const malha=L=>{const b=new T3.PlaneGeometry(1,1,1,10);b.translate(0,.5,0);const g=new T3.InstancedBufferGeometry();g.index=b.index;g.setAttribute('position',b.attributes.position);const D=[],P=[];L.forEach((l,i)=>{D.push(l[0],rz(i+L.length*.13),l[4],l[5]);P.push(l[1],l[2],l[3]);});g.setAttribute('dado',new T3.InstancedBufferAttribute(new Float32Array(D),4));g.setAttribute('lugar',new T3.InstancedBufferAttribute(new Float32Array(P),3));g.instanceCount=L.length;const m=new T3.Mesh(g,mat());m.frustumCulled=false;m.renderOrder=6;m.castShadow=m.receiveShadow=false;return m;};F.malha=malha;
let hT=null;const halo=()=>{if(hT)return hT;const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(255,190,90,1)');g.addColorStop(.35,'rgba(255,120,30,.42)');g.addColorStop(1,'rgba(255,80,10,0)');q.fillStyle=g;q.fillRect(0,0,64,64);hT=new T3.CanvasTexture(c);hT.dispose=NADA;return hT;};
/* fogueira completa: brasas que respiram, chamas, fagulhas, fumaça e clarão no chão */
F.fogueira=(G,x,y,z,e=1)=>{const L=[];for(let i=0;i<7;i++){const a=i*2.4,r=i?.20*e:0;L.push([0,Math.cos(a)*r,.02,Math.sin(a)*r,(i?.62:1.0)*e,(i?.95+rz(i)*.45:1.75)*e]);}for(let i=0;i<6;i++)L.push([1,0,.35*e,0,.75*e,.75*e]);for(let i=0;i<14;i++)L.push([2,0,.15*e,0,.055*e,.055*e]);const g=new T3.Group();g.position.set(x,y,z);
 const bm=new T3.MeshBasicMaterial({color:'#ff5a14'}),br=[];for(let i=0;i<11;i++){const a=i*2.4,r=.07+.030*i,o=new T3.Mesh(new T3.DodecahedronGeometry((.07+rz(i)*.05)*e),bm);o.position.set(Math.cos(a)*r*e,.03*e+rz(i+3)*.05,Math.sin(a)*r*e);o.rotation.set(i,i*2,0);g.add(o);br.push(o);}
 const ci=new T3.Mesh(new T3.CircleGeometry(.72*e,26),new T3.MeshBasicMaterial({color:'#17110f',transparent:true,opacity:.72,depthWrite:false}));ci.rotation.x=-Math.PI/2;ci.position.y=.035-y+.0;g.add(ci);
 const cl=new T3.Mesh(new T3.PlaneGeometry(7.5*e,7.5*e),new T3.MeshBasicMaterial({map:halo(),transparent:true,depthWrite:false,blending:2,opacity:.3}));cl.rotation.x=-Math.PI/2;cl.position.y=.05-y;cl.renderOrder=2;g.add(cl);g.add(malha(L));G.add(g);
 return t=>{const k=U.f.value,q=.80+.12*Math.sin(t*6.1)+.08*Math.sin(t*13.7+1),n=window.VENTO?VENTO.uNo?VENTO.uNo.value:0:0;bm.color.setRGB(1,.16+.20*q*k,.03+.05*q);cl.material.opacity=(.20+.45*(F.noite||0))*q*k;cl.scale.setScalar(.9+.14*q);};};
/* argola em chamas */
F.argola=(R,n=26)=>{const L=[];for(let i=0;i<n;i++){const a=i/n*6.2832;L.push([0,Math.sin(a)*R,Math.cos(a)*R-.06,0,.46,.62+.25*rz(i)]);}for(let i=0;i<12;i++){const a=rz(i)*6.28;L.push([2,Math.sin(a)*R,Math.cos(a)*R,0,.05,.05]);}return malha(L);};
/* clima manda no fogo */let vf=1,vv=.2;
F.anda=(dt,t)=>{const T=window.TEMPO||{},c=/temporal|granizo/.test(T.k||'')?.42:/chuva|garoa/.test(T.k||'')?.58:/neve/.test(T.k||'')?.80:1,w=/ventania|temporal|furac/.test(T.k||'')?.75:.20;vf+=(c-vf)*Math.min(1,dt*.8);vv+=(w*(1+.45*Math.sin(t*.7)+.30*Math.sin(t*2.3))-vv)*Math.min(1,dt*2.5);U.t.value=t%1000;U.f.value=vf;U.v.value=vv;U.s.value=1+(1-vf)*2.2;};
})();
