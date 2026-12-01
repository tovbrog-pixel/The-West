/* =================== FORT CLOCKWORK: bugle, flag, whistles, bells =================== */
let lastH=null;
function crossed(prev,h,t){ if(prev==null) return false; if(Math.abs(h-prev)>0.5) return false; return prev<t && h>=t; }
function updateFort(dt,h,dow){
  for(const [t,name] of CALLS){ if(crossed(lastH,h,t)) playBugle(name,FX,FZ); }
  for(const r of TRAIN.runs){ if(crossed(lastH,h,r.arr-0.083)) whistle(TRAIN_X,TRAIN.oz-40*r.dir); if(crossed(lastH,h,r.dep)) whistle(TRAIN_X,TRAIN.oz+24*r.dir); }
  if(dow===0 && crossed(lastH,h,9.6)) bell(95,22,7);
  lastH=h;
  const F2=FORTFLAG; if(!F2.mesh) return; let f=0; if(h>=5.45&&h<5.6) f=(h-5.45)/0.15; else if(h>=5.6&&h<18.55) f=1; else if(h>=18.55&&h<18.72) f=1-(h-18.55)/0.17;
  F2.mesh.visible=f>0.02; if(!F2.mesh.visible) return; F2.mesh.position.set(FX+2.35,2.4+f*(20.6-2.4),FZ);
  if(F2.mesh.position.distanceTo(player.pos)<260){ const a=F2.mesh.geometry.attributes.position, b=F2.base, t=performance.now()/1000; for(let i=0;i<a.count;i++){ const x=b[i*3]+2.3; a.array[i*3+2]=Math.sin(x*1.6-t*3.2)*0.18*x+Math.sin(x*3-t*5)*0.04*x; a.array[i*3+1]=b[i*3+1]-x*x*0.01; } a.needsUpdate=true; F2.mesh.geometry.computeVertexNormals(); }
}
