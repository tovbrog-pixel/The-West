/* ---- Pass 34, the caving banks: on the outside of a bend the current eats under the bank, and now and then a slab of
   the raw earth bank lets go and drops into the river with a heavy splash, a brown cloud of silt spreading out from it
   and drifting downstream, and a puff of dust where it broke. Lewis wrote of banks that "fall in" under the current;
   the trees they carried became the snags and sawyers of the channel. ---- */
const G34={t:25,ev:[],splash:null,dust:null,plumeMat:null,slabMat:null};
function g34Build(){ G34.splash=g14Pool(260,0x8a7458,2.2,2.5,0.6); G34.dust=g14Pool(160,0xb09a78,6,5,0.3);
  G34.slabMat=new THREE.MeshLambertMaterial({color:0x7a6248}); G34.plumeMat=new THREE.MeshBasicMaterial({map:g2Tex('soft'),color:0x6a5238,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); }
function g34Edge(u,s){ const p=rvPose(u), th=p.th, d=rvShore(u,s); const lx=-Math.cos(th), lz=Math.sin(th); return {x:p.x+lx*s*d,z:p.z+lz*s*d,lx:lx*s,lz:lz*s,th}; }
function g34Fire(){ const U=RVX.U; for(let k=0;k<10;k++){ const u=U+80+Math.random()*520, s=Math.random()<0.5?-1:1; const kind=rvBankKind(u,s); if(!(kind==='cut'||(kind==='mixed'&&Math.random()<0.35))) continue; const E=g34Edge(u,s);
    const g=new THREE.Group(); g.position.set(E.x+E.lx*2.5,0,E.z+E.lz*2.5); g.rotation.y=Math.atan2(E.lx,E.lz); const slab=new THREE.Mesh(new THREE.BoxGeometry(7+Math.random()*5,3.2,2.2),G34.slabMat); slab.position.set(0,1.2,0); g.add(slab);
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),G34.plumeMat.clone()); pl.rotation.x=-PI/2; pl.position.set(E.x-E.lx*4,0.06,E.z-E.lz*4); RVB.root.add(g); RVB.root.add(pl);
    G34.ev.push({g,slab,pl,t:0,E,sp:false}); return true; } return false; }
function g34Tick(dt){ g14Step(G34.splash,dt,0.4); g14Step(G34.dust,dt,0.3); for(let i=0;i<G34.splash.N;i++){ if(G34.splash.age[i]<G34.splash.life) G34.splash.vel[i*3+1]-=dt*9; }
  if(!g2OnRiver()||!RVB.root){ for(const e of G34.ev){ e.g.parent&&e.g.parent.remove(e.g); e.pl.parent&&e.pl.parent.remove(e.pl); } G34.ev=[]; return; }
  if(RVX.phase==='run'){ G34.t-=dt; if(G34.t<0){ G34.t=g34Fire()?35+Math.random()*55:6; } }
  const M=RVB.root.matrix, v=new THREE.Vector3(), fl=RVX.dir==='down'?1:-1;
  for(const e of G34.ev){ e.t+=dt; const a=clamp(e.t/2.2,0,1); e.slab.rotation.x=a*a*1.3; e.slab.position.set(0,1.2-a*a*2.6,-a*a*3.0);
    if(a>=0.85&&!e.sp){ e.sp=true; v.set(e.E.x-e.E.lx*2,0.3,e.E.z-e.E.lz*2).applyMatrix4(M); for(let k=0;k<70;k++) g14Emit(G34.splash,v.x+(Math.random()-0.5)*5,v.y,v.z+(Math.random()-0.5)*5,(Math.random()-0.5)*3,3+Math.random()*4,(Math.random()-0.5)*3,0.7,1);
      v.set(e.E.x+e.E.lx*2,3.2,e.E.z+e.E.lz*2).applyMatrix4(M); for(let k=0;k<18;k++) g14Emit(G34.dust,v.x,v.y,v.z,(Math.random()-0.5)*1.5,0.8,(Math.random()-0.5)*1.5,2.5,1);
      if(typeof audOK==='function'&&audOK()&&typeof noiseBurst==='function'){ const t=AUD.ctx.currentTime+0.05; noiseBurst(t,0.9,0.06,'lowpass',180,0.7); } }
    if(e.t>4) e.slab.visible=false; const pa=clamp((e.t-1.8)/40,0,1); const s=4+pa*40; e.pl.scale.set(s,s*1.6,1); e.pl.material.opacity=e.t<1.8?0:Math.min(1,(e.t-1.8)*2)*0.5*(1-pa);
    e.pl.position.x+=-Math.sin(e.E.th)*1.8*fl*dt; e.pl.position.z+=-Math.cos(e.E.th)*1.8*fl*dt; e.pl.rotation.z=-e.E.th; }
  G34.ev=G34.ev.filter(e=>{ if(e.t>44){ RVB.root.remove(e.g); RVB.root.remove(e.pl); e.slab.geometry.dispose(); e.pl.geometry.dispose(); e.pl.material.dispose(); return false; } return true; }); }
gfxPass('caving','Cut banks caving into the river with splash, silt and dust',g34Build,g34Tick,1);
GFXX.caving=G34; G34.fire=()=>g34Fire();
