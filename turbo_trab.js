/* trabalhador do cérebro turbo: baixa o modelo uma vez (fica no navegador) e pensa fora da tela, para o jogo não travar */
let P=null,TS=null,SC=null,para=0;
onmessage=async e=>{const d=e.data;try{
 if(d.k==='carrega'){const L=await import(d.lib||'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.0');TS=L.TextStreamer;SC=L.InterruptableStoppingCriteria?new L.InterruptableStoppingCriteria():null;L.env.allowLocalModels=false;const A={};let u=0;
  P=await L.pipeline('text-generation',d.id,{dtype:d.dt,device:'webgpu',progress_callback:p=>{let v=null;if(p.status==='progress_total')v=p.progress/100;else if(p.status==='progress'&&p.total){A[p.file]=[p.loaded,p.total];let a=0,b=0;for(const x of Object.values(A)){a+=x[0];b+=x[1];}v=a/b;}if(v!==null&&(v>=1||Date.now()-u>200)){u=Date.now();postMessage({k:'prog',p:Math.max(0,Math.min(1,v))});}}});
  await P([{role:'user',content:'Oi'}],{max_new_tokens:1});postMessage({k:'pronto'});}
 else if(d.k==='para'){para=d.i;SC&&SC.interrupt();}
 else if(d.k==='fala'){if(!P)throw Error('sem modelo');SC&&SC.reset();let t='';const S=new TS(P.tokenizer,{skip_prompt:true,skip_special_tokens:true,callback_function:x=>{t+=x;if(para!==d.i)postMessage({k:'parte',i:d.i,t});}});
  const o=await P(d.msgs,{max_new_tokens:d.max||80,do_sample:true,temperature:.8,top_k:20,top_p:.9,repetition_penalty:1.12,streamer:S,...(SC?{stopping_criteria:SC}:{}),tokenizer_encode_kwargs:{enable_thinking:false}}),g=o[0].generated_text;postMessage({k:'resp',i:d.i,t:typeof g==='string'?g:g[g.length-1].content});}
}catch(x){postMessage({k:'erro',i:d.i,e:String(x&&x.message||x)});}};
