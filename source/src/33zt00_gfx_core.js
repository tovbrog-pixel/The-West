/* =================== GRAPHICS PASSES (November 30, 2026): the frame every pass hangs on ===================
   by Tov Binyamin Brog. Each pass registers a builder (run once at boot, before the surfaces are upgraded, so new
   painted materials get normal maps too) and an optional tick (run every frame, before the frame is drawn).
   localStorage bluestem_gfxoff = "sky,moon,..." switches passes off by id, for before-and-after pictures. */
const GFX={passes:[],ticks:[],built:false,off:new Set(),t:0,place:'bluestem',placeT:0,stats:{}};
try{ const s=localStorage.getItem('bluestem_gfxoff'); if(s) s.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>GFX.off.add(x)); }catch(e){}
// level: 0 fast, 1 full, 2 ultra, 3 epic
const GFXL=EPIC?3:ULTRA?2:FULLGFX?1:0;
function gfxPass(id,name,build,tick,minLevel=0){ GFX.passes.push({id,name,build,tick,minLevel,ok:false,err:null,ms:0}); }
function gfxOn(id){ const p=GFX.passes.find(q=>q.id===id); return !!(p&&p.ok); }
function gfxBuildAll(){ if(GFX.built) return; GFX.built=true;
  for(const p of GFX.passes){ if(GFX.off.has(p.id)||GFXL<p.minLevel) continue; const t0=performance.now();
    try{ if(p.build) p.build(); p.ok=true; if(p.tick) GFX.ticks.push(p); }catch(e){ p.err=String(e&&e.stack||e); console.warn('gfx pass',p.id,e); }
    p.ms=Math.round(performance.now()-t0); } }
// ---- where the player is: one key per frame of reference ----
function gfxWhere(){ const at=(typeof JOURNEY!=='undefined')?JOURNEY.at:null; if(at) return at; const z=player.pos.z;
  if(typeof RIDE!=='undefined'&&RIDE.on) return 'train';
  if(z>HOZ+330) return 'range'; if(z>HOZ-330) return 'hays'; if(z<-150&&z>-600) return 'breaks'; if(player.pos.x<-125&&player.pos.x>-312&&z>100&&z<275) return 'fort'; return 'bluestem'; }
// broad country for grass, haze and air
const GFX_COUNTRY={bluestem:'tall',fort:'tall',breaks:'mixed',hays:'mixed',range:'short',train:'mixed',abilene:'tall',kc:'river',river:'river',denver:'plains',golden:'foothill',gold:'mountain',stage:'foothill',cheyenne:'plains',road:'plains',ride:'plains',fort_laramie:'plains'};
function gfxCountry(){ const w=GFX.place; if(w==='fort'&&typeof JOURNEY!=='undefined'&&JOURNEY.at==='fort') return 'plains'; return GFX_COUNTRY[w]||'mixed'; }
// ---- one wind for everything: the range's daily WIND, with gusts ----
const GW={x:1,z:0,speed:0.5,gust:0,t:0};
function gfxWind(dt){ try{ if(typeof WIND!=='undefined'){ if(WIND.day!==curDay()) windNewDay(curDay()); const [x,z]=windTo(); GW.x=x; GW.z=z; GW.speed=WIND.speed; } }catch(e){}
  GW.t+=dt; GW.gust=0.5+0.5*Math.sin(GW.t*0.7)*Math.sin(GW.t*0.23+1.3); const st=(typeof WEATHER!=='undefined'?WEATHER.k:0); GW.speed=Math.min(1.4,GW.speed+st*0.4); }
// ---- small shared helpers ----
function gfxHash(x,z){ const s=Math.sin(x*127.1+z*311.7)*43758.5453; return s-Math.floor(s); }
function gfxNoise(x,z){ const ix=Math.floor(x), iz=Math.floor(z), fx=x-ix, fz=z-iz; const u=fx*fx*(3-2*fx), v=fz*fz*(3-2*fz);
  const a=gfxHash(ix,iz), b=gfxHash(ix+1,iz), c=gfxHash(ix,iz+1), d=gfxHash(ix+1,iz+1); return lerp(lerp(a,b,u),lerp(c,d,u),v); }
function gfxFbm(x,z,o=4){ let s=0,a=0.5,f=1,n=0; for(let i=0;i<o;i++){ s+=a*gfxNoise(x*f,z*f); n+=a; a*=0.5; f*=2.03; } return s/n; }
const GFXSEED=mulberry32(18700908);
// the ground as drawn: on the Saline range the mesh samples rangeH every 7.5 by 7.8 m (33o_range), and the surface between
// the samples is flat, so decals follow the drawn ground and not the finer height function
function gfxGroundY(x,z){ if(typeof RANGE!=='undefined'&&z>RANGE.z0-20&&z<RANGE.z1+20&&x>RANGE.x0&&x<RANGE.x1){ const W2=RANGE.x1-RANGE.x0, D2=RANGE.z1-RANGE.z0+40, zc=(RANGE.z0+RANGE.z1)/2-20;
    const fx=(x-RANGE.x0)/(W2/176), fz=(z-(zc-D2/2))/(D2/132); const ix=Math.floor(fx), iz=Math.floor(fz), u=fx-ix, v=fz-iz; const gx=i=>RANGE.x0+i*W2/176, gz=j=>zc-D2/2+j*D2/132;
    const h00=rangeH(gx(ix),gz(iz)), h10=rangeH(gx(ix+1),gz(iz)), h01=rangeH(gx(ix),gz(iz+1)), h11=rangeH(gx(ix+1),gz(iz+1)); return lerp(lerp(h00,h10,u),lerp(h01,h11,u),v)+0.02; }
  return terrainH(x,z); }
function gfxCold(){ // 0 warm .. 1 bitter, from the calendar and the hour: breath shows below about 40 F
  const doy=seasDoy(); const base=0.5+0.5*Math.cos((doy-15)/365*2*PI); const h=curHour(); const night=(h<8||h>19)?0.18:0; const snow=(typeof WINTER!=='undefined'&&WINTER.cover)?WINTER.cover*0.3:0; return clamp(base*1.1-0.35+night+snow,0,1); }
function gfxSeasonDay(){ return seasDoy(); }
// the hooks: build before the surfaces are upgraded; tick before each frame is drawn
const _upgradeSurfacesG=upgradeSurfaces; upgradeSurfaces=function(...a){ gfxBuildAll(); return _upgradeSurfacesG(...a); };
const _gfxRenderG=gfxRender; gfxRender=function(dt){ GFX.t+=dt; GFX.placeT-=dt; if(GFX.placeT<0){ GFX.placeT=0.25; GFX.place=gfxWhere(); } gfxWind(dt);
  for(const p of GFX.ticks){ try{ p.tick(dt); }catch(e){ if(!p.terr){ p.terr=String(e&&e.stack||e); console.warn('gfx tick',p.id,e); } } }
  if(window.__town&&window.__town.dbg&&!window.__town.dbg.gfx) window.__town.dbg.gfx=GFXDBG;
  return _gfxRenderG(dt); };
const GFXX={};
const GFXDBG={GFX,GW,X:GFXX,gfxWhere,gfxCountry,gfxCold,info:()=>({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geos:renderer.info.memory.geometries,texs:renderer.info.memory.textures}),
  passes:()=>GFX.passes.map(p=>({id:p.id,ok:p.ok,err:p.err,terr:p.terr||null,ms:p.ms})),
  // tests: run the pass ticks n times at dt without drawing (software rendering runs at a frame or two a second)
  step:(n,dt=0.1)=>{ for(let i=0;i<n;i++){ GFX.t+=dt; GFX.place=gfxWhere(); gfxWind(dt); for(const p of GFX.ticks){ try{ p.tick(dt); }catch(e){ if(!p.terr) p.terr=String(e&&e.stack||e); } } } return GFX.place; }};
// ---- merged detail: many small shapes, each with its own color, drawn as one mesh with one shared material ----
const GV={mat:null,matD:null,geo:{},_m:new THREE.Matrix4(),_q:new THREE.Quaternion(),_e:new THREE.Euler(),_s:new THREE.Vector3(),_p:new THREE.Vector3(),_c:new THREE.Color()};
GV.base=k=>{ if(GV.geo[k]) return GV.geo[k]; const G={sph:()=>new THREE.SphereGeometry(1,10,8),sphL:()=>new THREE.SphereGeometry(1,7,5),box:()=>new THREE.BoxGeometry(1,1,1),cyl:()=>new THREE.CylinderGeometry(1,1,1,10),cylL:()=>new THREE.CylinderGeometry(1,1,1,6),cone:()=>new THREE.ConeGeometry(1,1,8),
  cap:()=>new THREE.CapsuleGeometry(1,1,3,6),half:()=>new THREE.SphereGeometry(1,12,6,0,PI*2,PI/2,PI/2),tor:()=>new THREE.TorusGeometry(1,0.18,5,16),ring:()=>new THREE.TorusGeometry(1,0.06,4,24),plane:()=>new THREE.PlaneGeometry(1,1)}; const g=G[k](); for(const a of Object.keys(g.attributes)) if(a!=='position'&&a!=='normal') g.deleteAttribute(a); GV.geo[k]=g; return g; };
GV.material=()=>{ if(!GV.mat){ GV.mat=FULLGFX?new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.8,metalness:0}):new THREE.MeshLambertMaterial({vertexColors:true}); GV.mat.userData.gfx=1; } return GV.mat; };
GV.add=(L,k,col,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{ const g=GV.base(k).clone(); GV._q.setFromEuler(GV._e.set(rx,ry,rz)); g.applyMatrix4(GV._m.compose(GV._p.set(x,y,z),GV._q,GV._s.set(sx,sy,sz)));
  const n=g.attributes.position.count, c=new Float32Array(n*3); GV._c.set(col); for(let i=0;i<n;i++){ c[i*3]=GV._c.r; c[i*3+1]=GV._c.g; c[i*3+2]=GV._c.b; } g.setAttribute('color',new THREE.BufferAttribute(c,3)); L.push(g); return g; };
GV.mesh=(L,mat)=>{ if(!L.length) return null; const g=mergeGeometries(L,false); L.forEach(x=>x.dispose()); const m=new THREE.Mesh(g,mat||GV.material()); m.castShadow=true; m.receiveShadow=true; return m; };
// near-only detail: shown within a radius of the camera, checked a few times a second
const GNEAR={list:[],t:0};
function gfxNear(obj,r){ GNEAR.list.push({o:obj,r2:r*r}); obj.visible=false; }
gfxPass('near','Near-only detail switching',null,dt=>{ GNEAR.t-=dt; if(GNEAR.t>0) return; GNEAR.t=0.2; const c=camera.position, wp=new THREE.Vector3(); for(const e of GNEAR.list){ const o=e.o; if(!o.parent){ continue; } o.parent.getWorldPosition(wp); o.visible=wp.distanceToSquared(c)<e.r2; } },0);
