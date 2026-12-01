/* ---- City and river kit (passes 31 to 60): the shared pieces of the second thirty passes. Street lamps that light
   at dusk with a pool of light under them; people who walk a path and back with a load (roustabouts, wood passers,
   draymen's helpers); flat decals laid on water or ground; a watch on the landing set at the river, so a pass can dress
   St. Louis or a woodyard when the boat comes to the bank; and a tool that sinks old merged geometry inside a box. ---- */
const G2={lamps:[],walkers:[],setFns:[],set:null,stop:null,ctx:null,t:0};
function g2Tex(kind){ G2['tex_'+kind]=G2['tex_'+kind]||ctex(128,128,(g,w,h)=>{ const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    if(kind==='glow'){ gr.addColorStop(0,'rgba(255,240,200,1)'); gr.addColorStop(0.25,'rgba(255,200,120,0.55)'); gr.addColorStop(1,'rgba(255,160,60,0)'); }
    else if(kind==='pool'){ gr.addColorStop(0,'rgba(255,214,150,0.9)'); gr.addColorStop(0.5,'rgba(255,190,110,0.35)'); gr.addColorStop(1,'rgba(255,170,80,0)'); }
    else { gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(1,'rgba(255,255,255,0)'); }
    g.fillStyle=gr; g.fillRect(0,0,w,h); }); return G2['tex_'+kind]; }
function g2Live(o){ while(o){ if(o===scene) return true; o=o.parent; } return false; }
function g2Night(){ return clamp(((typeof nightF!=='undefined'?nightF:0)-0.28)/0.35,0,1); }
// a gas lamp: an iron post, a four-sided lantern with a glowing mantle, a halo and a pool of light on the ground
function g2LampSet(parent,spots,o={}){ const L=[], glass=[]; const post=o.post||0x1d211e;
  for(const s of spots){ const [x,y,z]=s, h=o.h||3.3; GV.add(L,'cyl',post,x,y+0.25,z,0.16,0.5,0.16); GV.add(L,'cyl',post,x,y+h/2,z,0.06,h,0.06); GV.add(L,'box',post,x,y+h-0.05,z,0.5,0.05,0.05); GV.add(L,'box',post,x,y+h-0.05,z,0.05,0.05,0.5);
    GV.add(L,'cone',post,x,y+h+0.62,z,0.26,0.16,0.26); GV.add(L,'box',post,x,y+h+0.05,z,0.3,0.06,0.3); for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]) GV.add(L,'box',post,x+a*0.13,y+h+0.3,z+b*0.13,0.025,0.5,0.025);
    GV.add(glass,'box',0xfff2cc,x,y+h+0.3,z,0.24,0.44,0.24); }
  const grp=new THREE.Group(); parent.add(grp); parent=grp; const m=GV.mesh(L); parent.add(m); const gm=new THREE.MeshBasicMaterial({vertexColors:true,color:0x6a645a}); const gl=GV.mesh(glass,gm); parent.add(gl);
  const sm=new THREE.SpriteMaterial({map:g2Tex('glow'),color:0xffd8a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});
  const pm=new THREE.MeshBasicMaterial({map:g2Tex('pool'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
  const pg=new THREE.PlaneGeometry(1,1); pg.rotateX(-PI/2); const sp=[], pools=new THREE.InstancedMesh(pg,pm,spots.length); const mx=new THREE.Matrix4();
  spots.forEach((s,i)=>{ const [x,y,z]=s, h=o.h||3.3; const g=new THREE.Sprite(sm); g.position.set(x,y+h+0.3,z); g.scale.set(1.6,1.6,1); parent.add(g); sp.push(g); mx.makeScale(o.pool||9,1,o.pool||9); mx.setPosition(x,(s[3]??y)+0.03,z); pools.setMatrixAt(i,mx); });
  pools.userData.noAO=true; parent.add(pools); const rec={grp,posts:m,glass:gm,sprite:sm,pool:pm,sp,on:o.on||(()=>true),k:0,lit:o.lit||(()=>true),keep:!!o.keep}; G2.lamps.push(rec); return rec; }
function g2LampTick(dt){ const n=g2Night(); for(const r of G2.lamps){ if(!g2Live(r.posts)){ continue; } const want=r.lit()?n:0; r.k+=(want-r.k)*Math.min(1,dt*0.8); const f=0.94+0.06*Math.sin(G2.t*7.3)*Math.sin(G2.t*2.1);
    r.sprite.opacity=r.k*0.9*f; r.pool.opacity=r.k*0.55*f; r.glass.color.setRGB(0.42+r.k*0.58,0.4+r.k*0.5,0.36+r.k*0.3); } G2.lamps=G2.lamps.filter(r=>r.keep||g2Live(r.posts)); }
// a person who walks a path and back, loaded one way: points are [x,y,z]; load is 'sack', 'box', 'log', 'bale' or null
function g2Walker(parent,path,look,o={}){ const f=makePerson(look); f.root.userData.noAO=true; parent.add(f.root); const w={f,path,o,u:o.u??Math.random(),dir:1,speed:o.speed||1.15,wait:0,prop:null,len:0,seg:[]};
  for(let i=0;i<path.length-1;i++){ const a=path[i], b=path[i+1]; const l=Math.hypot(b[0]-a[0],b[2]-a[2]); w.seg.push(l); w.len+=l; }
  if(o.load){ const P=[]; const c={sack:0xc8b48a,box:0x9a7a52,log:0x6a4a30,bale:0xd8d0bc}[o.load]||0xc8b48a; if(o.load==='log') GV.add(P,'cylL',c,0,0,0,0.13,1.3,0.13,0,0,PI/2); else if(o.load==='bale') GV.add(P,'box',c,0,0,0,0.9,0.55,0.55); else GV.add(P,o.load==='sack'?'sph':'box',c,0,0,0,o.load==='sack'?0.32:0.5,o.load==='sack'?0.22:0.36,o.load==='sack'?0.24:0.4);
    w.prop=GV.mesh(P); w.prop.position.set(0,o.load==='bale'?1.75:1.62,o.load==='log'?0.05:0.02); f.root.add(w.prop); }
  G2.walkers.push(w); return w; }
function g2At(w,u){ let d=u*w.len; for(let i=0;i<w.seg.length;i++){ if(d<=w.seg[i]||i===w.seg.length-1){ const a=w.path[i], b=w.path[i+1], t=clamp(d/Math.max(0.001,w.seg[i]),0,1); return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t),Math.atan2(b[0]-a[0],b[2]-a[2])]; } d-=w.seg[i]; } return w.path[0].concat([0]); }
function g2WalkTick(dt){ G2.walkers=G2.walkers.filter(w=>w.f.root.parent&&!w.dead); for(const w of G2.walkers){ const F=w.f, act=w.o.active?w.o.active():true; F.root.visible=act; if(!act) continue;
    if(w.wait>0){ w.wait-=dt; F.legs[0].rotation.x=F.legs[1].rotation.x=0; F.shins[0].rotation.x=F.shins[1].rotation.x=0; if(w.prop) w.prop.visible=w.o.loadOut?w.dir>0:w.dir<0; continue; }
    w.u+=w.dir*dt*w.speed/Math.max(1,w.len); if(w.u>=1||w.u<=0){ w.u=clamp(w.u,0,1); w.dir*=-1; w.wait=w.o.pause??(1.5+Math.random()*2.5); }
    const p=g2At(w,w.u); F.root.position.set(p[0],p[1],p[2]); F.root.rotation.y=p[3]+(w.dir<0?PI:0); const ph=(w.ph=(w.ph||Math.random()*6)+dt*w.speed*4.4), a=Math.sin(ph);
    F.legs[0].rotation.x=a*0.5; F.legs[1].rotation.x=-a*0.5; F.shins[0].rotation.x=Math.max(0,-a)*0.6; F.shins[1].rotation.x=Math.max(0,a)*0.6; F.body.position.y=Math.abs(Math.cos(ph))*0.03;
    const loaded=w.prop&&(w.o.loadOut?w.dir>0:w.dir<0); if(w.prop){ w.prop.visible=loaded; } if(loaded){ F.arms[0].rotation.x=F.arms[1].rotation.x=-2.6; F.fores[0].rotation.x=F.fores[1].rotation.x=-0.3; } else { F.arms[0].rotation.x=-a*0.4; F.arms[1].rotation.x=a*0.4; F.fores[0].rotation.x=F.fores[1].rotation.x=-0.2; } } }
// free the buffers of a person or prop that is going away, but never the shared person shapes of 12_people
function g2Dispose(root){ if(!G2.shared){ G2.shared=new Set([...Object.values(GEO),...CAPS.values(),SKIRT]); } root.traverse(o=>{ if(o.geometry&&!G2.shared.has(o.geometry)&&!(GV.geo&&Object.values(GV.geo).includes(o.geometry))) o.geometry.dispose(); }); }
// a collider owned by a landing set: kept in the set's list so 33zr's colsSet turns it on and off with the set
function g2Col(S,x0,z0,x1,z1){ const o={x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1)}; S.cols.push(o); if(S.on&&COLS.indexOf(o)<0) COLS.push(o); return o; }
function g2ColMove(o,x0,z0,x1,z1){ o.x0=Math.min(x0,x1); o.x1=Math.max(x0,x1); o.z0=Math.min(z0,z1); o.z1=Math.max(z0,z1); }
// sink every vertex of the merged meshes under root that falls inside the box [x0,x1]x[y0,y1]x[z0,z1] (world)
function g2Sink(root,x0,x1,y0,y1,z0,z1,depth=60,skip,rel){ let n=0; const v=new THREE.Vector3(); root.updateMatrixWorld(true); const inv=rel?rel.matrixWorld.clone().invert():null; root.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||(skip&&skip(o))) return; const P=o.geometry.attributes.position; let ch=false;
    for(let i=0;i<P.count;i++){ v.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(o.matrixWorld); if(inv) v.applyMatrix4(inv); if(v.x>x0&&v.x<x1&&v.y>y0&&v.y<y1&&v.z>z0&&v.z<z1){ P.setY(i,P.getY(i)-depth); ch=true; n++; } } if(ch){ P.needsUpdate=true; o.geometry.computeBoundingSphere(); } }); return n; }
// the landing set: call each registered dresser once when a new set appears at the bank
function g2SetWatch(){ if(typeof RVG==='undefined') return; const S=RVG.set; if(S===G2.set) return; G2.set=S; G2.stop=S?RVX.stop:null; if(!S||!G2.stop) return;
  const st=G2.stop, T=st.kind==='land'?(st.town||{}):{bd:999,bh:0}, dn=rvSideT(st.geo||'S'), zS=RVZ-44; const ctx={S,st,T,dn,zS,zAt:dd=>zS-dd,yAt:dd=>st.kind==='land'?rvTownY(T,dd):rvProfile('wood',dd),W0:st.kind==='land'?(T.big?150:70):30,stl:st.id==='stl',rnd:mulberry32((st.mile*131|0)+31)};
  G2.ctx=ctx; for(const fn of G2.setFns){ try{ fn(ctx); }catch(e){ console.warn('set dresser',e); } } }
// an instanced pile: one unit shape from GV parts, set at many matrices
function g2Inst(parent,parts,mats){ const geo=mergeGeometries(parts,false); parts.forEach(x=>x.dispose()); const im=new THREE.InstancedMesh(geo,GV.material(),mats.length); mats.forEach((m,i)=>im.setMatrixAt(i,m)); im.castShadow=true; im.receiveShadow=true; parent.add(im); return im; }
function g2OnRiver(){ return typeof RVX!=='undefined'&&GFX.place==='river'&&(RVX.on||RVX.at); }
// looks for workmen and townspeople, drawn from period colors
function g2Look(r,kind){ const pick2=a=>a[Math.floor(r()*a.length)]; const skin=pick2([0xd9a882,0xc89870,0xe0b090,0x8a5a3a,0x6a4428,0xb07a52]);
  if(kind==='rouster') return {skin,coat:pick2([0x5a4a3a,0x4a4038,0x6a5a48]),shirt:pick2([0xc8b8a0,0x8a6a4a,0xa84a3a,0x6a7a8a]),pants:pick2([0x3a3a2a,0x4a4032,0x2a2a2a]),hat:pick2(['slouch','cap','slouch']),hatC:pick2([0x3a3022,0x2a2a2a,0x5a4a3a]),noCoat:1,hair:0x1a1410};
  if(kind==='lady') return {skin,dress:pick2([0x4a2a3a,0x2a3a4a,0x5a4a3a,0x3a4a3a]),hat:'bonnet',hatC:pick2([0x2a2a2a,0x6a4a3a]),hair:pick2([0x3a2a1a,0x6a4a2a])};
  return {skin,coat:pick2([0x2a2a2e,0x3a3428,0x4a4038,0x2a3242]),vest:pick2([0x3a3026,0x5a4a38]),shirt:0xe8e2d4,pants:pick2([0x3a3a3a,0x4a4032,0x2a2a30]),hat:pick2(['bowler','top','slouch','bowler']),hatC:pick2([0x1a1a1a,0x2a2420,0x4a3a2a]),beard:pick2(['mus','full',null,'mus']),hair:pick2([0x3a2a1a,0x1a1410,0x6a4a2a])}; }
function g2KitBuild(){ }
function g2KitTick(dt){ G2.t+=dt; g2SetWatch(); g2LampTick(dt); g2WalkTick(dt); }
gfxPass('kit2','Helpers for the city and river passes: lamps, walkers, the landing watch',g2KitBuild,g2KitTick,1);
GFXX.kit2=G2;
G2.dbg={leave:()=>{ rvLeave(); if(RVX.anim) RVX.anim.t=0.97; return RVX.phase; },rv:()=>({RVX,RVG,RVB})};
