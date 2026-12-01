/* =================== FRAME RATE (December 1, 2026): how the frame is drawn, and what it costs ===================
   by Tov Binyamin Brog. Four changes to how each frame is drawn; the picture stays the same. An overlay (F8) shows
   what a frame costs, and Shift+F8 turns all four changes off and on while you watch.
   aoonce  the ambient-occlusion pass reuses this frame's shadow map and world matrices (three.js redrew the 8192 shadow
           map and walked the whole scene graph a second time for it)
   aovis   the occlusion pass hides sprites, points and lines by walking only the visible scene (it walked all 87,000
           nodes twice a frame, most of them in towns you are not in)
   hidden  the renderer skips the world matrices of hidden top-level groups (the other towns, the river sets, the
           passes' retired objects): about 77,000 of the 87,000 nodes
   inst    repeated static meshes (same shape and material, eight or more in a 32 m square, standing still) draw as one
           instanced mesh per square, so squares off screen are still left out
   localStorage bluestem_perfoff = "aovis,hidden" switches changes off by id, bluestem_perfon = "inst" switches inst on (it
   starts off, see below); bluestem_perf = "1" opens the overlay at start.
   Debug: window.__town.dbg.perf (PERF, stats(), setAll(on), instRelease(), instScan()). */
const PERF={off:new Set(),open:false,el:null,all:true,frameN:0,
  js:0,submit:0,gpu:null,calls:0,tris:0,shadows:0,passes:[],hist:[],gpuQ:[],gpuExt:null,inst:{groups:[],roots:new Set(),proxies:0,scanT:3,pending:null,sig:''}};
// inst starts off: measured on December 1 it saved 172 of 1,954 draw calls in Denver and added 110 to 3,167 on the St. Louis
// levee, with no change in frame time either way (the towns' static geometry is already merged; the calls left are people)
PERF.off.add('inst');
try{ const s=localStorage.getItem('bluestem_perfoff'); if(s) s.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>PERF.off.add(x)); }catch(e){}
try{ const s=localStorage.getItem('bluestem_perfon'); if(s) s.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>PERF.off.delete(x)); }catch(e){}
try{ if(localStorage.getItem('bluestem_perf')==='1') PERF.open=true; }catch(e){}
const perfOn=id=>PERF.all&&!PERF.off.has(id);

// ---- aoonce and aovis: patch the occlusion pass once initPost has made it ----
const _initPostP=initPost;
initPost=function(...a){ const r=_initPostP(...a); if(GTAO) perfPatchAO(); return r; };
function perfPatchAO(){
  const render0=GTAO.render, over0=GTAO.overrideVisibility, rest0=GTAO.restoreVisibility; const hideL=[];
  GTAO.render=function(rr,...a){ if(!perfOn('aoonce')) return render0.call(this,rr,...a);
    const sm=rr.shadowMap, au=sm.autoUpdate, mw=this.scene.matrixWorldAutoUpdate; sm.autoUpdate=false; this.scene.matrixWorldAutoUpdate=false;
    try{ return render0.call(this,rr,...a); } finally{ sm.autoUpdate=au; this.scene.matrixWorldAutoUpdate=mw; } };
  GTAO.overrideVisibility=function(){ if(!perfOn('aovis')){ this._perfOld=true; return over0.call(this); } this._perfOld=false; hideL.length=0;
    this.scene.traverseVisible(o=>{ if(o.isPoints||o.isLine||o.isSprite||o.userData.noAO) hideL.push(o); }); for(const o of hideL) o.visible=false; };
  GTAO.restoreVisibility=function(){ if(this._perfOld) return rest0.call(this); for(const o of hideL) o.visible=true; hideL.length=0; };
}

// ---- hidden: hidden top-level groups keep their world matrices from when they were last shown ----
// Only during the renderer's own per-frame update; every other caller of updateMatrixWorld sees the old behaviour.
{ const umw0=scene.updateMatrixWorld;
  const same16=(o)=>{ const e=o.matrix.elements, k=o.userData._perfM; let same=!!k; if(k) for(let i=0;i<16;i++){ if(k[i]!==e[i]){ same=false; break; } } if(!same) o.userData._perfM=Float64Array.from(e); return same; };
  // three.js re-marks the scene's matrix every frame and so forces every node in the tree; this does the same for every
  // shown group and leaves out hidden groups whose own matrix has not changed (when one is shown, the next frame updates it)
  scene.updateMatrixWorld=function(force){ if(force||!perfOn('hidden')||this.parent) return umw0.call(this,force);
    if(this.matrixAutoUpdate) this.updateMatrix(); const sceneSame=same16(this);
    this.matrixWorld.copy(this.matrix); this.matrixWorldNeedsUpdate=false;
    for(const c of this.children){ if(c.matrixAutoUpdate) c.updateMatrix(); if(!c.visible&&sceneSame&&same16(c)) continue; c.updateMatrixWorld(true); } }; }

// ---- inst: repeated static meshes as instanced meshes ----
// Each original stays in the scene graph (code that moves, hides or recolours it keeps working) on layer 31, which no
// camera sees; its instance follows its visibility and world matrix every frame. A changed material or shape, or a patched
// shader, hands the mesh back to normal drawing.
const PERF_LAYER=31, PERF_MASK=(1<<PERF_LAYER)>>>0, PERF_MIN=8, PERF_CELL=32;
const _pm=new THREE.Matrix4(), _pz=new THREE.Matrix4().makeScale(0,0,0);
function perfEffVis(o){ while(o){ if(!o.visible) return false; if(o===scene) return true; o=o.parent; } return false; }
function perfTop(o){ while(o.parent&&o.parent!==scene) o=o.parent; return o.parent===scene?o:null; }
function perfPlainMat(m){ return m&&!Array.isArray(m)&&!m.isShaderMaterial&&!m.transparent&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.userData.noInst; }
function perfCandidates(root,npcRoots){ const out=[];
  const walk=(o)=>{ if(!o.visible||npcRoots.has(o)) return;
    if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.morphTargetInfluences&&o.layers.mask===1&&o.onBeforeRender===THREE.Object3D.prototype.onBeforeRender&&!o.customDepthMaterial&&!o.customDistanceMaterial&&perfPlainMat(o.material)&&!o.userData._perfInst) out.push(o);
    for(const c of o.children) walk(c); };
  walk(root); return out; }
function perfKey(o){ return o.geometry.uuid+'|'+o.material.uuid+'|'+(o.castShadow?1:0)+(o.receiveShadow?1:0)+'|'+o.renderOrder+'|'+(o.userData.noAO?1:0)+'|'+(o.frustumCulled?1:0); }
function perfInstScan(){ const I=PERF.inst; if(!perfOn('inst')) return;
  const npcRoots=new Set((typeof NPCS!=='undefined'?NPCS:[]).map(n=>n.g)); if(typeof ANIMALS!=='undefined') for(const a of ANIMALS) if(a.g) npcRoots.add(a.g);
  if(typeof HORSE!=='undefined'&&HORSE.g) npcRoots.add(HORSE.g);
  const fresh=[]; for(const c of scene.children) if(c.visible&&!I.roots.has(c)&&!c.userData._perfInstRoot&&!npcRoots.has(c)) fresh.push(c);
  if(!fresh.length) return;
  // two looks a second and a half apart: only meshes that did not move are taken
  const snap=new Map(); for(const r of fresh) for(const o of perfCandidates(r,npcRoots)) snap.set(o,Float64Array.from(o.matrixWorld.elements));
  I.pending={snap,fresh,t:1.5}; }
function perfInstBuild(){ const I=PERF.inst, P=I.pending; I.pending=null; if(!P||!perfOn('inst')) return;
  const byKey=new Map();
  const why=I.why={hidden:0,moved:0,notop:0};
  for(const [o,m0] of P.snap){ if(!o.parent||!perfEffVis(o)){ why.hidden++; continue; } const e=o.matrixWorld.elements; let same=true; for(let i=0;i<16;i++) if(Math.abs(e[i]-m0[i])>1e-6){ same=false; break; } if(!same){ why.moved++; continue; }
    const top=perfTop(o); if(!top){ why.notop++; continue; } const k=perfKey(o)+'|'+top.uuid+'|'+Math.floor(e[12]/PERF_CELL)+','+Math.floor(e[14]/PERF_CELL); let g=byKey.get(k); if(!g){ g={key:k,top,list:[]}; byKey.set(k,g); } g.list.push(o); }
  for(const r of P.fresh) I.roots.add(r);
  for(const g of byKey.values()){ if(g.list.length<PERF_MIN) continue; const s=g.list[0];
    const im=new THREE.InstancedMesh(s.geometry,s.material,g.list.length); im.castShadow=s.castShadow; im.receiveShadow=s.receiveShadow; im.renderOrder=s.renderOrder; im.frustumCulled=s.frustumCulled;
    im.userData._perfInstRoot=true; if(s.userData.noAO) im.userData.noAO=true; im.matrixAutoUpdate=false; im.name='perf-instances';
    g.im=im; g.mat=s.material; g.geo=s.geometry; g.vis=new Uint8Array(g.list.length).fill(2);
    for(const o of g.list){ o.userData._perfInst=g; o.layers.set(PERF_LAYER); }
    scene.add(im); I.groups.push(g); perfInstSync(g,true); }
  I.proxies=I.groups.reduce((s,g)=>s+g.list.length,0); }
function perfInstRelease(g,i){ const o=g.list[i]; if(!o) return; o.layers.set(0); delete o.userData._perfInst; g.list[i]=null; g.im.setMatrixAt(i,_pz); g.im.instanceMatrix.needsUpdate=true; }
function perfInstDrop(g){ for(let i=0;i<g.list.length;i++) if(g.list[i]) perfInstRelease(g,i); scene.remove(g.im); g.im.dispose(); }
function perfInstReleaseAll(){ const I=PERF.inst; I.lastRel=I.groups.flatMap(g=>g.list.filter(Boolean)).slice(0,5); for(const g of I.groups) perfInstDrop(g); I.groups=[]; I.roots.clear(); I.proxies=0; I.pending=null; }
function perfInstSync(g,force){ let changed=false, any=false; const im=g.im, a=im.instanceMatrix.array;
  if(g.mat.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile||g.mat.transparent){ perfInstDrop(g); g.dead=true; return; }
  for(let i=0;i<g.list.length;i++){ const o=g.list[i]; if(!o) continue;
    if(o.material!==g.mat||o.geometry!==g.geo||o.layers.mask!==PERF_MASK){ if(o.layers.mask===PERF_MASK) o.layers.set(0); delete o.userData._perfInst; g.list[i]=null; im.setMatrixAt(i,_pz); changed=true; continue; }
    const v=perfEffVis(o); if(v) any=true;
    if(!v){ if(g.vis[i]!==0||force){ im.setMatrixAt(i,_pz); g.vis[i]=0; changed=true; } continue; }
    const e=o.matrixWorld.elements, b=i*16; let diff=g.vis[i]!==1||force; if(!diff) for(let j=0;j<16;j++){ if(a[b+j]!==e[j]){ diff=true; break; } }
    if(diff){ for(let j=0;j<16;j++) a[b+j]=e[j]; g.vis[i]=1; changed=true; } }
  im.visible=any; if(changed){ im.instanceMatrix.needsUpdate=true; im.computeBoundingSphere(); } }
// after the renderer's matrix update and before it sorts what to draw
{ const obr0=scene.onBeforeRender; let syncedFrame=-1;
  scene.onBeforeRender=function(...a){ if(syncedFrame!==PERF.frameN){ syncedFrame=PERF.frameN; const I=PERF.inst; if(I.groups.length){ for(const g of I.groups) perfInstSync(g,false); if(I.groups.some(g=>g.dead)){ I.groups=I.groups.filter(g=>!g.dead); I.proxies=I.groups.reduce((s,g)=>s+g.list.filter(Boolean).length,0); } } }
    return obr0.apply(this,a); }; }
function perfInstTick(dt){ const I=PERF.inst; if(!perfOn('inst')){ if(I.groups.length) perfInstReleaseAll(); return; }
  if(I.pending){ I.pending.t-=dt; if(I.pending.t<=0) perfInstBuild(); return; }
  // a new set of visible groups (arrival in a town, a landing set) is looked at once it has settled for two seconds
  let sig=0; for(const c of scene.children) if(c.visible&&!c.userData._perfInstRoot) sig=(sig*31+c.id)|0; sig=String(sig);
  if(sig!==I.sig){ I.sig=sig; I.scanT=2; } if(I.scanT>0){ I.scanT-=dt; if(I.scanT<=0) perfInstScan(); } }

// ---- the overlay ----
function perfGpuInit(){ try{ const gl=renderer.getContext(); PERF.gpuExt=gl.getExtension('EXT_disjoint_timer_query_webgl2'); PERF.gl=gl; }catch(e){ PERF.gpuExt=null; } }
function perfGpuBegin(){ const ext=PERF.gpuExt, gl=PERF.gl; if(!ext) return null; if(PERF.gpuQ.length>4) return null; const q=gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT,q); return q; }
function perfGpuEnd(q){ const ext=PERF.gpuExt, gl=PERF.gl; if(!q) return; gl.endQuery(ext.TIME_ELAPSED_EXT); PERF.gpuQ.push(q);
  while(PERF.gpuQ.length){ const q0=PERF.gpuQ[0]; if(!gl.getQueryParameter(q0,gl.QUERY_RESULT_AVAILABLE)) break; PERF.gpuQ.shift();
    if(!gl.getParameter(ext.GPU_DISJOINT_EXT)){ const ns=gl.getQueryParameter(q0,gl.QUERY_RESULT); PERF.gpu=PERF.gpu==null?ns/1e6:PERF.gpu*0.9+ns/1e6*0.1; } gl.deleteQuery(q0); } }
function perfPassWrap(){ if(!COMPOSER||PERF.passWrapped) return; PERF.passWrapped=true;
  PERF.passes=COMPOSER.passes.map(p=>{ const nm=p===GRADE?'Grade':p===BLOOM?'Bloom':p===GTAO?'Occlusion':p.constructor.name==='RenderPass'?'Scene':p.constructor.name==='OutputPass'?'Output':p.constructor.name==='ShaderPass'?'Sun shafts':p.constructor.name.replace('Pass',''); const s={name:nm,ms:0,calls:0,p}; const r0=p.render;
    p.render=function(rr,...a){ if(!PERF.measure) return r0.call(this,rr,...a); const t0=performance.now(), c0=rr.info.render.calls; const r=r0.call(this,rr,...a); s.ms=s.ms*0.9+(performance.now()-t0)*0.1; s.calls=rr.info.render.calls-c0; return r; }; return s; }); }
{ const smr0=renderer.shadowMap.render; let n=0; renderer.shadowMap.render=function(lights,...a){ if(lights&&lights.length&&(this.autoUpdate||this.needsUpdate)) n++; return smr0.call(this,lights,...a); }; PERF.shadowCount=()=>{ const k=n; n=0; return k; }; }
function perfShow(v){ PERF.open=v; PERF.measure=v; if(v&&!PERF.el){ const d=document.createElement('div'); d.id='perfHud';
    d.style.cssText='position:fixed;left:10px;top:112px;z-index:60;pointer-events:none;font:12px/1.45 Consolas,monospace;color:#f3ead6;background:rgba(24,16,8,.78);border:1px solid rgba(214,180,110,.5);padding:8px 10px;white-space:pre;border-radius:3px';
    document.body.appendChild(d); PERF.el=d; perfGpuInit(); }
  if(PERF.el) PERF.el.style.display=v?'block':'none'; }
function perfSetAll(on){ PERF.all=!!on; if(!on) perfInstReleaseAll(); else PERF.inst.sig=''; }
addEventListener('keydown',e=>{ if(e.code!=='F8'||e.ctrlKey||e.altKey) return; e.preventDefault(); if(e.shiftKey){ perfSetAll(!PERF.all); if(!PERF.open) perfShow(true); toast('Frame-rate changes: '+(PERF.all?'on':'off')); } else perfShow(!PERF.open); });
const fmtN=n=>n>=1e6?(n/1e6).toFixed(2)+' M':n>=1e4?Math.round(n/1e3)+' k':String(n);
function perfDraw(){ if(!PERF.el) return; const h=PERF.hist.slice().sort((a,b)=>a-b); const avg=h.reduce((s,x)=>s+x,0)/(h.length||1); const p99=h[Math.floor(h.length*0.99)]||avg;
  const pr=renderer.getPixelRatio(), W=Math.round(innerWidth*pr), H=Math.round(innerHeight*pr);
  const ids=['aoonce','aovis','hidden','inst'].filter(perfOn);
  PERF.el.textContent=(h.length<2?'measuring...\n':
    `${(1000/avg).toFixed(0)} fps   frame ${avg.toFixed(1)} ms   worst 1% ${p99.toFixed(1)} ms\n`)+
    `script ${PERF.js.toFixed(1)} ms   draw ${PERF.submit.toFixed(1)} ms   GPU ${PERF.gpuExt?(PERF.gpu==null?'...':PERF.gpu.toFixed(1)+' ms'):'n/a in this browser'}\n`+
    `draw calls ${PERF.calls.toLocaleString()}   triangles ${fmtN(PERF.tris)}   shadow maps ${PERF.shadows}\n`+
    (PERF.passes.length?PERF.passes.map(s=>s.p.enabled===false?`  ${s.name.padEnd(12)}   off`:`  ${s.name.padEnd(12)} ${s.ms.toFixed(1).padStart(5)} ms ${String(s.calls).padStart(6)} calls`).join('\n')+'\n':'')+
    `${W} x ${H} (x${pr})   ${GFXLEVEL}   shadows ${settings.shadows?'on':'off'}\n`+
    `changes: ${ids.length?ids.join(' '):'off'}${perfOn('inst')?`   ${PERF.inst.proxies} meshes in ${PERF.inst.groups.length} instanced`:''}\n`+
    `F8 close   Shift+F8 changes ${PERF.all?'off':'on'}`; }

// ---- the frame: time the script and the drawing ----
const _frameP=frame;
frame=function(now){ PERF.frameN++; const t0=performance.now(); const r=_frameP(now); PERF.js=PERF.js*0.9+(performance.now()-t0-PERF.submitLast)*0.1;
  if(PERF.lastNow){ const d=now-PERF.lastNow; if(d>0&&d<5000){ PERF.hist.push(d); if(PERF.hist.length>240) PERF.hist.shift(); } } PERF.lastNow=now;
  if(PERF.open){ PERF.drawT=(PERF.drawT||0)-1; if(PERF.drawT<=0){ PERF.drawT=15; perfDraw(); } } return r; };
PERF.submitLast=0;
const _gfxRenderP=gfxRender;
gfxRender=function(dt){ perfInstTick(dt); if(!window.__town||!window.__town.dbg) {} else if(!window.__town.dbg.perf) window.__town.dbg.perf=PERFDBG;
  if(PERF.open&&!PERF.el) perfShow(true);
  if(!PERF.measure){ const t0=performance.now(); const r=_gfxRenderP(dt); PERF.submitLast=performance.now()-t0; return r; }
  perfPassWrap(); const info=renderer.info, ar=info.autoReset; info.autoReset=false; info.reset(); const q=perfGpuBegin(); const t0=performance.now();
  try{ return _gfxRenderP(dt); } finally{ PERF.submitLast=performance.now()-t0; PERF.submit=PERF.submit*0.9+PERF.submitLast*0.1; perfGpuEnd(q);
    PERF.calls=info.render.calls; PERF.tris=info.render.triangles; PERF.shadows=PERF.shadowCount(); info.autoReset=ar; } };
const PERFDBG={PERF,perfOn,setAll:perfSetAll,show:perfShow,instScan:()=>{ PERF.inst.sig=''; },instScanNow:()=>perfInstScan(),instBuildNow:()=>perfInstBuild(),instRelease:perfInstReleaseAll,
  stats:()=>({js:+PERF.js.toFixed(2),submit:+PERF.submit.toFixed(2),calls:PERF.calls,tris:PERF.tris,shadows:PERF.shadows,gpu:PERF.gpu,instGroups:PERF.inst.groups.length,instMeshes:PERF.inst.proxies,passes:PERF.passes.map(s=>({name:s.name,ms:s.ms,calls:s.calls,on:s.p.enabled!==false}))})};
