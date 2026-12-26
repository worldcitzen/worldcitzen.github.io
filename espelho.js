/* Espelho de verdade: desenha o quarto visto de trás do vidro, só no espelho mais perto. Vampiro não aparece nele nem em foto nenhuma. */
(() => {
const T=THREE,E=window.ESPELHO={},P=new T.Vector3(),N=new T.Vector3(),X=new T.Vector3(),A=new T.Vector3(),Q=new T.Matrix4(),up=new T.Vector3(0,1,0);let rt,cm,mq,G=null,q=0;
E.lista=[];E.add=(x,y,z,w,h,ry=0)=>E.lista.push({x,y,z,w,h,ry});
const eVamp=m=>!!(m&&(m.v&&m.v.vamp||m.vampiro));E.vamp=eVamp;
/* some com os vampiros enquanto a função roda */
E.semVampiros=f=>{const L=[],J=window.LOD&&LOD.J;for(const m of J?J.gente():[])if(eVamp(m)&&m.g.visible){m.g.visible=false;L.push(m);}try{return f(L);}finally{for(const m of L)m.g.visible=true;}};
const c0=CIDADE.criarG;CIDADE.criarG=function*(...a){E.lista=[];G=null;if(mq&&mq.parent)mq.parent.remove(mq);yield*c0.apply(this,a);};
E.quadro=(r,cena,cam)=>{if(!E.lista.length||!CIDADE.grupo)return;const c=cam.position;let b=null,m=9.5;for(const e of E.lista){const n=[Math.sin(e.ry),Math.cos(e.ry)],d=Math.hypot(c.x-e.x,c.y-e.y,c.z-e.z),l=(c.x-e.x)*n[0]+(c.z-e.z)*n[1];if(l>.15&&d<m){m=d;b=e;}}
 if(!b){if(mq)mq.visible=false;return;}
 if(!rt){rt=new T.WebGLRenderTarget(176,224,{type:T.HalfFloatType});cm=new T.PerspectiveCamera();cm.matrixAutoUpdate=false;const g=new T.PlaneGeometry(1,1),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i));mq=new T.Mesh(g,new T.MeshBasicMaterial({map:rt.texture,color:'#eaf4f8',toneMapped:false}));mq.name='espelho';mq.castShadow=mq.receiveShadow=false;mq.frustumCulled=false;}
 if(mq.parent!==CIDADE.grupo)CIDADE.grupo.add(mq);mq.visible=true;const troca=G!==b;if(troca){G=b;mq.position.set(b.x,b.y,b.z);mq.rotation.set(0,b.ry,0);mq.scale.set(b.w,b.h,1);mq.updateMatrixWorld();}
 if(!troca&&++q%3)return;
 N.set(Math.sin(b.ry),0,Math.cos(b.ry));P.set(b.x,b.y,b.z);A.copy(c).sub(P);const d=A.dot(N);A.addScaledVector(N,-2*d).add(P);/* olho do outro lado do vidro */
 X.crossVectors(up,N).negate();Q.makeBasis(X,up,N.clone().negate());cm.matrix.copy(Q).setPosition(A);cm.matrixWorld.copy(cm.matrix);cm.matrixWorldInverse.copy(cm.matrixWorld).invert();cm.matrixWorldNeedsUpdate=false;
 const ox=P.clone().sub(A).dot(X),oy=P.y-A.y,n=d+.02,k=n/d;cm.projectionMatrix.makePerspective((ox-b.w/2)*k,(ox+b.w/2)*k,(oy+b.h/2)*k,(oy-b.h/2)*k,n,60);cm.projectionMatrixInverse.copy(cm.projectionMatrix).invert();cm.position.copy(A);
 const al=r.getRenderTarget(),sa=r.shadowMap.autoUpdate,su=r.shadowMap.needsUpdate;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;mq.visible=false;const ma=cm.matrixWorldAutoUpdate;cm.matrixWorldAutoUpdate=false;
 try{E.semVampiros(()=>{r.setRenderTarget(rt);r.render(cena,cm);});}finally{r.setRenderTarget(al);r.shadowMap.autoUpdate=sa;r.shadowMap.needsUpdate=su;mq.visible=true;cm.matrixWorldAutoUpdate=ma;}};
})();
