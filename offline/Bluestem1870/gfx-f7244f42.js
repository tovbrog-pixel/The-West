(window.__RG=window.__RG||{})["gfx"]=function(__C){"use strict";
const {EPIC,ULTRA,FULLGFX,JOURNEY,player,RIDE,curDay,WEATHER,lerp,mulberry32,terrainH,PI,curHour,WINTER,clamp,renderer,THREE,mergeGeometries,camera,SKY,SPEEDS,sun,ATM,hemi,scene,ctex,curDate,jSunFrame,ShaderPass,whereLabel,NPCS,T,M,CREEK,inMD,MATS,CREEK_TREES,col,seasLeaf,FLOORS,F,PUFFS,HORSE,ANIMALS,STREET,BUILDINGS,PLACES,clearAt,indoor,indoor2,TRAIN,JG,CAMP,CAMP2,HIDE,LOTS,TRAIN_X,COLS,hideK,XT,normalFromCanvas,EMITTERS,GEO,CAPS,SKIRT,audOK,noiseBurst,AUD,floorH,JZ,DVM}=__C;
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
  if(z>__C.HOZ+330) return 'range'; if(z>__C.HOZ-330) return 'hays'; if(z<-150&&z>-600) return 'breaks'; if(player.pos.x<-125&&player.pos.x>-312&&z>100&&z<275) return 'fort'; return 'bluestem'; }
// broad country for grass, haze and air
const GFX_COUNTRY={bluestem:'tall',fort:'tall',breaks:'mixed',hays:'mixed',range:'short',train:'mixed',abilene:'tall',kc:'river',river:'river',denver:'plains',golden:'foothill',gold:'mountain',stage:'foothill',cheyenne:'plains',road:'plains',ride:'plains',fort_laramie:'plains'};
function gfxCountry(){ const w=GFX.place; if(w==='fort'&&typeof JOURNEY!=='undefined'&&JOURNEY.at==='fort') return 'plains'; return GFX_COUNTRY[w]||'mixed'; }
// ---- one wind for everything: the range's daily WIND, with gusts ----
const GW={x:1,z:0,speed:0.5,gust:0,t:0};
function gfxWind(dt){ try{ if(typeof __C.WIND!=='undefined'){ if(__C.WIND.day!==curDay()) __C.windNewDay(curDay()); const [x,z]=__C.windTo(); GW.x=x; GW.z=z; GW.speed=__C.WIND.speed; } }catch(e){}
  GW.t+=dt; GW.gust=0.5+0.5*Math.sin(GW.t*0.7)*Math.sin(GW.t*0.23+1.3); const st=(typeof WEATHER!=='undefined'?WEATHER.k:0); GW.speed=Math.min(1.4,GW.speed+st*0.4); }
// ---- small shared helpers ----
function gfxHash(x,z){ const s=Math.sin(x*127.1+z*311.7)*43758.5453; return s-Math.floor(s); }
function gfxNoise(x,z){ const ix=Math.floor(x), iz=Math.floor(z), fx=x-ix, fz=z-iz; const u=fx*fx*(3-2*fx), v=fz*fz*(3-2*fz);
  const a=gfxHash(ix,iz), b=gfxHash(ix+1,iz), c=gfxHash(ix,iz+1), d=gfxHash(ix+1,iz+1); return lerp(lerp(a,b,u),lerp(c,d,u),v); }
function gfxFbm(x,z,o=4){ let s=0,a=0.5,f=1,n=0; for(let i=0;i<o;i++){ s+=a*gfxNoise(x*f,z*f); n+=a; a*=0.5; f*=2.03; } return s/n; }
const GFXSEED=mulberry32(18700908);
// the ground as drawn: on the Saline range the mesh samples rangeH every 7.5 by 7.8 m (33o_range), and the surface between
// the samples is flat, so decals follow the drawn ground and not the finer height function
function gfxGroundY(x,z){ if(typeof __C.RANGE!=='undefined'&&z>__C.RANGE.z0-20&&z<__C.RANGE.z1+20&&x>__C.RANGE.x0&&x<__C.RANGE.x1){ const W2=__C.RANGE.x1-__C.RANGE.x0, D2=__C.RANGE.z1-__C.RANGE.z0+40, zc=(__C.RANGE.z0+__C.RANGE.z1)/2-20;
    const fx=(x-__C.RANGE.x0)/(W2/176), fz=(z-(zc-D2/2))/(D2/132); const ix=Math.floor(fx), iz=Math.floor(fz), u=fx-ix, v=fz-iz; const gx=i=>__C.RANGE.x0+i*W2/176, gz=j=>zc-D2/2+j*D2/132;
    const h00=__C.rangeH(gx(ix),gz(iz)), h10=__C.rangeH(gx(ix+1),gz(iz)), h01=__C.rangeH(gx(ix),gz(iz+1)), h11=__C.rangeH(gx(ix+1),gz(iz+1)); return lerp(lerp(h00,h10,u),lerp(h01,h11,u),v)+0.02; }
  return terrainH(x,z); }
function gfxCold(){ // 0 warm .. 1 bitter, from the calendar and the hour: breath shows below about 40 F
  const doy=__C.seasDoy(); const base=0.5+0.5*Math.cos((doy-15)/365*2*PI); const h=curHour(); const night=(h<8||h>19)?0.18:0; const snow=(typeof WINTER!=='undefined'&&WINTER.cover)?WINTER.cover*0.3:0; return clamp(base*1.1-0.35+night+snow,0,1); }
function gfxSeasonDay(){ return __C.seasDoy(); }
// the hooks: build before the surfaces are upgraded; tick before each frame is drawn
const _upgradeSurfacesG=__C.upgradeSurfaces; __C.upgradeSurfaces=function(...a){ gfxBuildAll(); return _upgradeSurfacesG(...a); };
const _gfxRenderG=__C.gfxRender; __C.gfxRender=function(dt){ GFX.t+=dt; GFX.placeT-=dt; if(GFX.placeT<0){ GFX.placeT=0.25; GFX.place=gfxWhere(); } gfxWind(dt);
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

/* ---- Pass 1, the sky: a sun disc with its halo, a cloud deck lit from the sun's side with grey bases, high cirrus,
   cover that follows the day and the weather, and cloud shadows that cross the land. ---- */
const GSKY={mat:null,cov:0.35,covT:0.35,cir:0.3,time:0,shade:1,dayKey:-1,dayCov:0.35,dayCir:0.3};
const GSKY_FRAG=`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt;
uniform float uTime; uniform float uCov; uniform vec2 uWind; uniform vec3 uLit; uniform vec3 uSh; uniform vec2 uOff; uniform float uCir; uniform float uHaze; uniform vec3 uGround;
varying vec3 vP;
float h21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1.0,0.0)),u.x),mix(h21(i+vec2(0.0,1.0)),h21(i+vec2(1.0,1.0)),u.x),u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<5;i++){ s+=a*vn(p); p=m*p; a*=0.5; } return s; }
float dens(vec2 uv){ float n=fbm(uv)*0.75+fbm(uv*0.31+3.7)*0.35; float t=0.71-0.34*uCov; return smoothstep(t,t+0.13,n); }
void main(){ vec3 d=normalize(vP); float h=max(d.y,0.0);
  vec3 c=mix(hor,top,pow(h,0.5)); c=mix(c,hor*1.1,exp(-h*14.0)*0.45);
  vec3 sd=normalize(sunDir); float s=max(dot(d,sd),0.0);
  c+=sunCol*(pow(s,7.0)*0.16+pow(s,60.0)*0.32)*sunAmt*(0.55+uHaze);
  float disc=smoothstep(0.99950,0.99968,s)*sunAmt; vec3 discC=sunCol*disc*7.0;
  float a=0.0;
  if(d.y>0.0){ vec2 uv=d.xz/(d.y+0.07)*0.9+uOff+uWind*uTime; float cd=dens(uv);
    vec2 st=normalize(sd.xz+vec2(1e-4))*0.11; float sh=dens(uv+st)*0.55+dens(uv+st*2.4)*0.45; float lit=exp(-sh*2.4);
    vec3 cc=mix(uSh,uLit,lit*(0.55+0.45*clamp(sd.y*3.0+0.4,0.0,1.0))); cc+=sunCol*pow(s,5.0)*(1.0-cd)*0.9*sunAmt*clamp(cd*3.0,0.0,1.0);
    float fade=smoothstep(0.0,0.11,d.y); a=cd*fade*0.95; c=mix(c,cc,a);
    vec2 cu=d.xz/(d.y+0.12)*0.33+uOff*0.4+uWind*uTime*1.7; float ci=fbm(vec2(cu.x,cu.y*7.0)+vec2(0.0,cu.x*0.4));
    ci=smoothstep(0.56,0.86,ci)*uCir*fade*(1.0-a); c=mix(c,uLit*1.04,ci*0.45); }
  else { c=mix(hor,uGround,clamp(-d.y*5.0,0.0,1.0)*0.35); }
  c+=discC*(1.0-a); c*=mix(0.55,1.0,clamp(sunAmt*1.6,0.0,1.0));
  gl_FragColor=vec4(c,1.0);
#include <colorspace_fragment>
}`;
function gskyBuild(){ if(!SKY.dome) return; const m=SKY.dome.material; const U=m.uniforms;
  Object.assign(U,{uTime:{value:0},uCov:{value:0.35},uWind:{value:new THREE.Vector2(0.004,0)},uLit:{value:new THREE.Color(1,1,1)},uSh:{value:new THREE.Color(0.5,0.55,0.62)},uOff:{value:new THREE.Vector2()},uCir:{value:0.3},uHaze:{value:0.4},uGround:{value:new THREE.Color(0x8a7a5c)}});
  m.fragmentShader=GSKY_FRAG; m.needsUpdate=true; GSKY.mat=m;
  for(const c of SKY.clouds) c.visible=false; }
// how cloudy the day is meant to be: seeded by the date, with summer afternoons building cumulus
function gskyDay(){ const d=curDay(); if(GSKY.dayKey===d) return; GSKY.dayKey=d; const r=mulberry32(d*2671+13); const doy=__C.seasDoy();
  const winter=doy<60||doy>320, summer=doy>130&&doy<250; GSKY.dayCov=winter?0.2+r()*0.55:summer?0.08+r()*0.42:0.12+r()*0.5; if(r()<0.18) GSKY.dayCov=0.02+r()*0.08; GSKY.dayCir=r()<0.5?0.15+r()*0.6:0.05; GSKY.summer=summer; }
const _gskC1=new THREE.Color(), _gskC2=new THREE.Color(), _gskWarm=new THREE.Color(1.0,0.62,0.36), _gskNight=new THREE.Color(0.05,0.06,0.09);
function gskyTick(dt){ const m=GSKY.mat; if(!m) return; gskyDay(); const U=m.uniforms; const h=curHour();
  let cov=GSKY.dayCov; if(GSKY.summer) cov+=0.22*clamp(1-Math.abs(h-15.5)/3.5,0,1); // the afternoon build-up
  const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const storm=(typeof WINTER!=='undefined'&&WINTER.storm)?1:0; cov=Math.max(cov,rain*1.05,storm*0.95);
  GSKY.covT=clamp(cov,0,1); GSKY.cov+=clamp(GSKY.covT-GSKY.cov,-dt*0.01,dt*0.01); if(Math.abs(GSKY.covT-GSKY.cov)>0.4) GSKY.cov+=(GSKY.covT-GSKY.cov)*0.5*dt; U.uCov.value=GSKY.cov;
  U.uCir.value=GSKY.dayCir*(1-rain);
  const ts=SPEEDS[__C.speedIdx]||1; GSKY.time+=dt*(1+Math.log2(Math.max(1,ts))*0.35); U.uTime.value=GSKY.time; U.uWind.value.set(GW.x,GW.z).multiplyScalar(0.0025+0.004*GW.speed);
  U.uOff.value.set(camera.position.x/2600,camera.position.z/2600);
  const day=1-__C.nightF, low=clamp(1-sun.position.clone().sub(sun.target.position).normalize().y*3,0,1)*day;
  _gskC1.setRGB(1.0,0.99,0.97).lerp(_gskWarm,low*0.75).multiplyScalar(lerp(0.12,1.0,day)*(1-rain*0.45)); _gskC1.lerp(_gskNight,__C.nightF*0.85); U.uLit.value.copy(_gskC1);
  _gskC2.copy(U.top.value).lerp(new THREE.Color(0.42,0.44,0.48),0.55).multiplyScalar(lerp(0.15,0.95,day)*(1-rain*0.5)); if(low>0.2) _gskC2.lerp(new THREE.Color(0.5,0.32,0.34),low*0.4*day); U.uSh.value.copy(_gskC2);
  U.uHaze.value=0.35+0.4*(typeof ATM!=='undefined'?ATM.dust:0)+(gfxCountry()==='river'?0.3:0);
  // a cloud passing over the sun: the sun dims where the deck is thick over the player
  if(day>0.05){ const t=GSKY.time*(0.0025+0.004*GW.speed)*1666; const px=player.pos.x+GW.x*t, pz=player.pos.z+GW.z*t; const n=gfxFbm(px/900,pz/900,4);
    const t0=0.71-0.34*GSKY.cov; const over=clamp((n*1.1-t0)/0.13,0,1); const target=1-over*0.72; GSKY.shade+=(target-GSKY.shade)*Math.min(1,dt*0.8); sun.intensity*=GSKY.shade; hemi.intensity*=lerp(1,0.92,1-GSKY.shade); }
}
gfxPass('sky','Sky, clouds and cloud shadows',gskyBuild,gskyTick,1);
GFXX.sky=GSKY;

/* ---- Pass 2, the night sky: stars on the celestial sphere turning with sidereal time, the bright stars where the
   catalog puts them, the Milky Way, the moon at its true phase and place for the game's date, moonlight that comes
   from where the moon stands, and a meteor now and then (more in the Perseids of August and the Leonids of November).
   Moon: mean synodic month 29.530589 days from the new moon of January 6, 2000, 18:14 UT. Sidereal time: the
   standard GMST series, Bluestem at longitude 98.5 W, latitude 39 N. Star places are J2000 (precession since 1870
   moves them under 2 degrees). ---- */
const GN={grp:null,stars:null,mw:null,moon:null,moonMat:null,age:0,illum:0,moonDir:new THREE.Vector3(),moonUp:0,met:null,metT:0,metNext:20};
// name, RA hours, Dec degrees, magnitude
const GN_BRIGHT=[['Sirius',6.752,-16.72,-1.46],['Arcturus',14.261,19.18,-0.05],['Vega',18.616,38.78,0.03],['Capella',5.278,46.0,0.08],['Rigel',5.242,-8.2,0.13],['Procyon',7.655,5.22,0.37],['Betelgeuse',5.919,7.41,0.5],['Altair',19.846,8.87,0.77],['Aldebaran',4.599,16.51,0.86],['Antares',16.49,-26.43,0.96],['Spica',13.42,-11.16,0.97],['Pollux',7.755,28.03,1.14],['Fomalhaut',22.961,-29.62,1.16],['Deneb',20.69,45.28,1.25],['Regulus',10.139,11.97,1.35],['Castor',7.577,31.89,1.58],['Bellatrix',5.419,6.35,1.64],['Alnilam',5.603,-1.2,1.69],['Alnitak',5.679,-1.94,1.77],['Mintaka',5.533,-0.3,2.23],['Saiph',5.796,-9.67,2.06],['Polaris',2.53,89.26,1.98],['Dubhe',11.062,61.75,1.79],['Merak',11.031,56.38,2.37],['Phecda',11.897,53.69,2.44],['Megrez',12.257,57.03,3.31],['Alioth',12.9,55.96,1.77],['Mizar',13.399,54.93,2.23],['Alkaid',13.792,49.31,1.86],['Schedar',0.675,56.54,2.24],['Caph',0.153,59.15,2.28],['Gamma Cas',0.945,60.72,2.15],['Ruchbah',1.43,60.24,2.68],['Segin',1.907,63.67,3.35],['Alcyone',3.791,24.1,2.87],['Electra',3.748,24.11,3.7],['Maia',3.763,24.37,3.87],['Merope',3.772,23.95,4.18],['Atlas',3.819,24.05,3.62]];
const GN_GNP=[(12+51/60)/12*PI, 27.13*PI/180]; // galactic north pole, RA and Dec
function gnEq(ra,dec){ return new THREE.Vector3(Math.cos(dec)*Math.cos(ra),-Math.cos(dec)*Math.sin(ra),Math.sin(dec)); } // local frame: z the pole, RA running clockwise (see the basis below)
function gnBuild(){ const grp=new THREE.Group(); grp.matrixAutoUpdate=false; scene.add(grp); GN.grp=grp; const rnd=mulberry32(4071);
  const gnp=gnEq(GN_GNP[0],GN_GNP[1]); const N=4200, pos=[], mag=[], col=[], tw=[];
  const add=(v,m,c)=>{ pos.push(v.x*900,v.y*900,v.z*900); mag.push(m); col.push(c.r,c.g,c.b); tw.push(rnd()*6.28); };
  const tint=()=>{ const t=rnd(); return t<0.15?new THREE.Color(0.75,0.82,1.0):t<0.3?new THREE.Color(1.0,0.86,0.7):t<0.36?new THREE.Color(1.0,0.72,0.55):new THREE.Color(1,0.98,0.95); };
  for(let i=0;i<N;i++){ let v; if(rnd()<0.42){ for(let k=0;k<12;k++){ v=new THREE.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(); if(Math.abs(v.dot(gnp))<0.18*rnd()+0.05) break; } } else v=new THREE.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(); add(v,3.2+Math.pow(rnd(),0.35)*3.0,tint()); }
  for(const [nm,ra,dec,m] of GN_BRIGHT){ const c=nm==='Betelgeuse'||nm==='Antares'||nm==='Aldebaran'?new THREE.Color(1,0.7,0.5):nm==='Rigel'||nm==='Spica'||nm==='Vega'||nm==='Sirius'?new THREE.Color(0.85,0.9,1):new THREE.Color(1,0.97,0.9); add(gnEq(ra/12*PI,dec*PI/180),m,c); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('mag',new THREE.Float32BufferAttribute(mag,1)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setAttribute('tw',new THREE.Float32BufferAttribute(tw,1));
  const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,vertexColors:true,uniforms:{uOp:{value:0},uTime:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:`attribute float mag; attribute float tw; uniform float uOp; uniform float uTime; uniform float uPx; varying vec3 vC; varying float vA;
      void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vec3 d=normalize(wp.xyz-cameraPosition); float up=d.y; float b=pow(2.512,-(mag-1.0));
        float twk=1.0+(0.25+0.6*(1.0-smoothstep(0.0,0.5,up)))*sin(uTime*(3.0+fract(tw*7.1)*5.0)+tw*11.0)*0.5;
        vA=clamp(0.22+b*3.0,0.0,1.0)*uOp*twk*smoothstep(0.0,0.08,up)*(0.35+0.65*smoothstep(0.0,0.35,up)); vC=color;
        gl_PointSize=clamp(1.5+b*3.0,1.2,6.0)*uPx; gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader:`varying vec3 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float r=length(q); float a=smoothstep(0.5,0.0,r); gl_FragColor=vec4(vC*a*vA,1.0); }`});
  GN.stars=new THREE.Points(g,sm); GN.stars.frustumCulled=false; GN.stars.renderOrder=-8; GN.stars.userData.noAO=true; grp.add(GN.stars);
  // the Milky Way: a band about the galactic equator with dark lanes, brightest toward Sagittarius
  const gc=gnEq((17+45/60)/12*PI,-29*PI/180);
  const mw=new THREE.Mesh(new THREE.SphereGeometry(880,64,32),new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,uniforms:{uOp:{value:0},uN:{value:gnp},uC:{value:gc}},
    vertexShader:'varying vec3 vL; varying vec3 vW; void main(){ vL=normalize(position); vec4 wp=modelMatrix*vec4(position,1.0); vW=normalize(wp.xyz-cameraPosition); gl_Position=projectionMatrix*viewMatrix*wp; }',
    fragmentShader:`uniform float uOp; uniform vec3 uN; uniform vec3 uC; varying vec3 vL; varying vec3 vW;
      float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){ float b=dot(vL,uN); float band=exp(-b*b*38.0); float core=0.55+0.9*pow(max(dot(vL,uC),0.0),3.0);
        float lane=n3(vL*9.0)*0.6+n3(vL*23.0)*0.4; float dust=smoothstep(0.35,0.75,lane)*exp(-b*b*300.0);
        float a=band*core*(0.55+0.45*n3(vL*14.0))*(1.0-dust*0.85)*uOp*smoothstep(0.0,0.25,vW.y);
        gl_FragColor=vec4(vec3(0.62,0.66,0.8)*a*0.22,1.0); }`}));
  mw.frustumCulled=false; mw.renderOrder=-9; mw.userData.noAO=true; grp.add(mw); GN.mw=mw;
  // the moon: a disc lit by the sun at the right angle, with its seas and a faint earthshine
  const face=ctex(256,256,(g2,w,h)=>{ g2.fillStyle='#d8d4c8'; g2.fillRect(0,0,w,h); const r2=mulberry32(77); for(const [x,y,rr] of [[0.38,0.33,0.16],[0.55,0.28,0.12],[0.62,0.45,0.13],[0.3,0.52,0.1],[0.45,0.6,0.09],[0.68,0.62,0.08],[0.52,0.44,0.07]]){ const gr=g2.createRadialGradient(x*w,y*h,0,x*w,y*h,rr*w); gr.addColorStop(0,'rgba(120,118,112,.75)'); gr.addColorStop(1,'rgba(120,118,112,0)'); g2.fillStyle=gr; g2.fillRect(0,0,w,h); }
    for(let i=0;i<160;i++){ g2.fillStyle=`rgba(${r2()<0.5?90:240},${r2()<0.5?88:236},${r2()<0.5?84:228},${0.08+r2()*0.12})`; g2.beginPath(); g2.arc(r2()*w,r2()*h,1+r2()*6,0,7); g2.fill(); } });
  GN.moonMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uMap:{value:face},uE:{value:PI},uOp:{value:1},uLow:{value:0}},
    vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:`uniform sampler2D uMap; uniform float uE; uniform float uOp; uniform float uLow; varying vec2 vUv;
      void main(){ vec2 q=vUv*2.0-1.0; float r=dot(q,q); if(r>1.0) discard; vec3 n=vec3(q,sqrt(1.0-r)); vec3 L=vec3(sin(uE),0.0,-cos(uE));
        float lit=smoothstep(-0.04,0.06,dot(n,L)); vec3 m=texture2D(uMap,vUv).rgb; vec3 tint=mix(vec3(1.0,0.98,0.92),vec3(1.0,0.72,0.45),uLow);
        vec3 c=m*tint*(lit*1.25+0.035)*(0.85+0.15*n.z); float edge=smoothstep(1.0,0.94,r); gl_FragColor=vec4(c,edge*uOp*max(lit,0.12)); }`});
  GN.moon=new THREE.Mesh(new THREE.PlaneGeometry(1,1),GN.moonMat); GN.moon.frustumCulled=false; GN.moon.renderOrder=-7; GN.moon.userData.noAO=true; scene.add(GN.moon);
  // a meteor streak
  const mg=new THREE.BufferGeometry(); mg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(6),3)); GN.met=new THREE.Line(mg,new THREE.LineBasicMaterial({color:0xfff6e0,transparent:true,opacity:0,fog:false,depthWrite:false,blending:THREE.AdditiveBlending})); GN.met.frustumCulled=false; scene.add(GN.met);
  if(typeof __C.STARS!=='undefined'&&__C.STARS){ __C.STARS.visible=false; } }
// the sky's clock: days since J2000 in UT from the game's local time at 98.5 W
function gnJD(){ const d=curDate(); const ut=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())+(curHour()+98.5/15)*3600e3; return (ut-Date.UTC(2000,0,1,12,0))/864e5; }
function gnMoonAge(D){ return ((D-5.2597)%29.530589+29.530589)%29.530589; } // the new moon of 2000-01-06 18:14 UT fell 5.2597 days after J2000
const _gnB=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()], _gnM=new THREE.Matrix4(), _gnR=new THREE.Matrix4(), _gnV=new THREE.Vector3();
function gnBasis(){ const lat=39*PI/180; _gnB[0].set(0,Math.cos(lat),-Math.sin(lat)); _gnB[1].set(-1,0,0); _gnB[2].set(0,Math.sin(lat),Math.cos(lat)); // meridian point of the equator, west, the pole
  if(typeof JOURNEY!=='undefined'&&(JOURNEY.on||JOURNEY.at)) for(const v of _gnB) jSunFrame(v); }
function gnTick(dt){ if(!GN.grp) return; const D=gnJD(); const gmst=((18.697374558+24.06570982441908*D)%24+24)%24; const lst=((gmst-98.5/15)%24+24)%24/12*PI;
  gnBasis(); _gnM.makeBasis(_gnB[0],_gnB[1],_gnB[2]); _gnR.makeRotationZ(lst); GN.grp.matrix.copy(_gnM).multiply(_gnR); GN.grp.matrix.setPosition(camera.position); GN.grp.matrixWorldNeedsUpdate=true;
  const dark=clamp(__C.nightF*1.25-0.25,0,1)*(1-GSKY.cov*0.9)*(1-(typeof WEATHER!=='undefined'?WEATHER.k:0));
  // the moon: its age, its place on the ecliptic, and so its place in the sky
  const age=gnMoonAge(D); GN.age=age; const E=age/29.530589*2*PI; GN.illum=(1-Math.cos(E))/2; GN.moonMat.uniforms.uE.value=E;
  const n=D, Ls=(280.46+0.9856474*n)*PI/180, gs=(357.528+0.9856003*n)*PI/180, lamS=Ls+(1.915*Math.sin(gs)+0.02*Math.sin(2*gs))*PI/180; // the sun's ecliptic longitude
  const lamM=lamS+E, eps=23.44*PI/180; const raM=Math.atan2(Math.cos(eps)*Math.sin(lamM),Math.cos(lamM)), decM=Math.asin(Math.sin(eps)*Math.sin(lamM));
  _gnV.copy(gnEq(raM,decM)).applyMatrix4(_gnR).transformDirection(_gnM); GN.moonDir.copy(_gnV); GN.moonUp=_gnV.y;
  const mm=GN.moon; mm.position.copy(camera.position).addScaledVector(_gnV,1300); mm.quaternion.copy(camera.quaternion); const sz=1300*0.0093*1.6; mm.scale.set(sz,sz,1); // a little larger than life, as the eye sees it
  mm.visible=_gnV.y>-0.02&&GN.illum>0.02; GN.moonMat.uniforms.uLow.value=clamp(1-_gnV.y*5,0,1); GN.moonMat.uniforms.uOp.value=clamp(0.35+__C.nightF,0,1)*(1-GSKY.cov*0.6);
  GN.stars.material.uniforms.uOp.value=dark*(1-GN.illum*clamp(_gnV.y*3,0,1)*0.45); GN.stars.material.uniforms.uTime.value+=dt; GN.mw.material.uniforms.uOp.value=dark*(1-GN.illum*clamp(_gnV.y*4,0,1)*0.85);
  if(typeof __C.STARS!=='undefined'&&__C.STARS&&__C.STARS.userData.moon) __C.STARS.userData.moon.visible=false;
  // moonlight: when the sun is down the key light comes from the moon, as strong as its phase and height allow
  if(sun.color.b>sun.color.r&&__C.nightF>0.4){ const up=_gnV.y; const k=up>0?GN.illum*clamp(up*2.5,0,1):0; const dir=up>0.05?_gnV:_gnV.clone().set(0.2,1,0.3).normalize();
    sun.position.copy(sun.target.position).addScaledVector(dir,150); sun.intensity=0.08+0.85*k; sun.color.setRGB(0.62,0.72,0.95); hemi.intensity*=0.75+0.45*k; }
  // meteors
  GN.metNext-=dt*Math.max(1,(SPEEDS[__C.speedIdx]||1)/20); const md=__C.seasMD(); const shower=(md>=810&&md<=814)||(md>=1114&&md<=1118)?5:1;
  if(dark>0.5&&GN.metNext<0){ GN.metNext=(25+Math.random()*60)/shower; const a=Math.random()*PI*2, el=0.35+Math.random()*0.6; const p0=new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)); const dv=new THREE.Vector3(Math.random()-0.5,-0.4-Math.random()*0.4,Math.random()-0.5).normalize().multiplyScalar(0.12+Math.random()*0.1); GN.metT=0.9; GN.metP=p0; GN.metD=dv; }
  if(GN.metT>0){ GN.metT-=dt; const k=1-GN.metT/0.9; const a=GN.met.geometry.attributes.position.array; const p1=GN.metP.clone().addScaledVector(GN.metD,k), p0=GN.metP.clone().addScaledVector(GN.metD,Math.max(0,k-0.35));
    for(const [i,v] of [[0,p0],[3,p1]]){ const w=v.clone().normalize().multiplyScalar(850).add(camera.position); a[i]=w.x; a[i+1]=w.y; a[i+2]=w.z; } GN.met.geometry.attributes.position.needsUpdate=true; GN.met.material.opacity=Math.sin(k*PI)*0.85*dark; } else GN.met.material.opacity=0; }
gfxPass('night','Night sky, moon and moonlight',gnBuild,gnTick,1);
GFXX.night=GN; GFXX.gnMoonAge=gnMoonAge; GFXX.gnJD=gnJD;

/* ---- Pass 3, light and air: a sun whose color warms by its height, warm light bounced off the ground at morning and
   evening, haze by country (thin dry air at Denver and in the mountains, river damp at Kansas City and on the Missouri
   with mist on summer mornings, dust over Kansas from July to the first frost), a color grade by country with a blue
   moonlit cast at night, shafts of sun through the dust when it is low, and eyes that take a moment to adjust going
   in out of the glare and back out into it. ---- */
const GL3={rays:null,ex:1,exT:1,inB:false,inT:0,tint:new THREE.Vector3(1,1,1),sat:1,con:1};
const GL3_AIR={ // fog far multiplier, near multiplier, haze color (linear), saturation, contrast, tint
  tall:[1.0,1.0,[0.86,0.82,0.74],1.0,1.0,[1.02,1.0,0.96]], mixed:[1.05,1.0,[0.86,0.82,0.74],0.98,1.02,[1.03,1.0,0.95]], short:[1.12,1.05,[0.85,0.82,0.76],0.96,1.03,[1.04,1.0,0.94]],
  river:[0.72,0.62,[0.82,0.84,0.82],0.94,0.96,[0.99,1.01,1.0]], plains:[1.3,1.1,[0.78,0.83,0.9],1.02,1.05,[0.99,1.0,1.02]], foothill:[1.35,1.15,[0.76,0.82,0.92],1.04,1.06,[0.98,1.0,1.03]], mountain:[1.25,1.1,[0.74,0.8,0.9],1.04,1.07,[0.97,1.0,1.04]] };
const GodRayShader={uniforms:{tDiffuse:{value:null},uSun:{value:new THREE.Vector2(0.5,0.5)},uStr:{value:0},uAsp:{value:1},uCol:{value:new THREE.Color(1,0.86,0.62)}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStr; uniform float uAsp; uniform vec3 uCol; varying vec2 vUv;
    void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; if(uStr<0.001){ gl_FragColor=vec4(c,1.0); return; }
      vec2 dl=(vUv-uSun); float sum=0.0, w=1.0; const int N=30;
      for(int i=0;i<N;i++){ float t=float(i)/float(N); vec2 uv=vUv-dl*t*0.92; vec3 s=texture2D(tDiffuse,uv).rgb; float l=dot(s,vec3(0.2126,0.7152,0.0722));
        float ds=length((uv-uSun)*vec2(uAsp,1.0)); sum+=smoothstep(1.05,1.9,l)*exp(-ds*5.5)*w; w*=0.965; }
      float fall=exp(-length(dl*vec2(uAsp,1.0))*1.6); c+=uCol*(sum/float(N))*uStr*fall*2.2; gl_FragColor=vec4(c,1.0); }`};
function gl3Build(){ if(__C.COMPOSER) gl3Composer(); }
function gl3Composer(){ if(GL3.rays) return;
  if(__C.COMPOSER&&__C.GRADE){ const gi=__C.COMPOSER.passes.indexOf(__C.GRADE); GL3.rays=new ShaderPass(GodRayShader); __C.COMPOSER.insertPass(GL3.rays,gi);
    // the grade learns a tint, saturation and contrast by country
    const U=__C.GRADE.material.uniforms; U.uTint={value:new THREE.Vector3(1,1,1)}; U.uSat={value:1}; U.uCon={value:1};
    __C.GRADE.material.fragmentShader=__C.GRADE.material.fragmentShader.replace('uniform float uHor;','uniform float uHor; uniform vec3 uTint; uniform float uSat; uniform float uCon;')
      .replace('c=mix(vec3(l),c,1.0+0.1*(1.0-uNight));','float bw=smoothstep(0.06,0.35,l)*uNight; c=mix(vec3(l),c,(1.0+0.1*(1.0-uNight))*mix(uSat,1.05,bw)); c=(c-0.18)*uCon+0.18; c*=mix(uTint,vec3(1.0),bw);'); __C.GRADE.material.needsUpdate=true; } }
const _gl3c=new THREE.Color(), _gl3Hot=new THREE.Color(0xfff4e2), _gl3Mid=new THREE.Color(0xffd29a), _gl3Low=new THREE.Color(0xff9348), _gl3v=new THREE.Vector3();
function gl3Tick(dt){ const day=1-__C.nightF; const sdir=_gl3v.copy(sun.position).sub(sun.target.position).normalize(); const el=sdir.y; const sunMode=sun.color.r>=sun.color.b;
  // the sun's color by its height (about 4, 12 and 30 degrees)
  if(sunMode&&day>0.02){ const a=clamp((el-0.07)/0.14,0,1), b=clamp((el-0.21)/0.3,0,1); _gl3c.copy(_gl3Low).lerp(_gl3Mid,a).lerp(_gl3Hot,b); sun.color.copy(_gl3c);
    const low=1-clamp(el/0.35,0,1); hemi.groundColor.setRGB(0.54+0.2*low,0.45+0.1*low,0.31); }
  // the air of the country
  const A=GL3_AIR[gfxCountry()]||GL3_AIR.mixed; const md=__C.seasMD(); const h=curHour(); let far=A[0], near=A[1]; const hz=_gl3c.setRGB(A[2][0],A[2][1],A[2][2]);
  if((gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='short')&&md>=701&&md<=1015){ far*=0.9; hz.lerp(new THREE.Color(0.9,0.8,0.66),0.4); } // the dry months' dust
  if(gfxCountry()==='river'&&h>4.5&&h<9&&md>=501&&md<=1015){ const k=clamp(1-Math.abs(h-6.5)/2.5,0,1); far*=1-0.5*k; near*=1-0.7*k; hz.lerp(new THREE.Color(0.92,0.93,0.94),0.6*k); } // river mist
  if(!GL3.inB){ scene.fog.far*=far; scene.fog.near*=near; const k=0.22*day; scene.fog.color.lerp(hz.multiplyScalar(day*0.9+0.1),k); if(scene.background&&scene.background.isColor) scene.background.lerp(scene.fog.color,0.5); }
  // the grade
  if(__C.GRADE&&__C.GRADE.material.uniforms.uTint){ const U=__C.GRADE.material.uniforms; const n=__C.nightF; GL3.tint.lerp(_gl3v.set(A[5][0],A[5][1],A[5][2]),Math.min(1,dt)); GL3.sat+=(A[3]-GL3.sat)*Math.min(1,dt); GL3.con+=(A[4]-GL3.con)*Math.min(1,dt);
    U.uTint.value.copy(GL3.tint).lerp(_gl3v.set(0.86,0.95,1.16),n*0.85*(GL3.inB?0.3:1)); U.uSat.value=GL3.sat*(1-0.35*n*(GL3.inB?0.2:1)); U.uCon.value=GL3.con; }
  // shafts of sun
  if(GL3.rays){ let str=0; if(sunMode&&day>0.05){ _gl3v.copy(camera.position).addScaledVector(sdir,500).project(camera); const on=_gl3v.z<1&&Math.abs(_gl3v.x)<1.5&&Math.abs(_gl3v.y)<1.5;
      if(on){ GL3.rays.uniforms.uSun.value.set((_gl3v.x+1)/2,(_gl3v.y+1)/2); const low=1-clamp((el-0.05)/0.45,0,1); const dust=(typeof ATM!=='undefined'?ATM.dust:0); str=(0.25+0.75*low)*(0.6+0.8*dust+(gfxCountry()==='river'?0.4:0))*(1-(typeof WEATHER!=='undefined'?WEATHER.k:0)); } }
    GL3.rays.uniforms.uStr.value+= (str-GL3.rays.uniforms.uStr.value)*Math.min(1,dt*3); GL3.rays.uniforms.uAsp.value=innerWidth/innerHeight; GL3.rays.enabled=GL3.rays.uniforms.uStr.value>0.002; GL3.rays.uniforms.uCol.value.copy(sun.color); }
  // eyes adjusting at the door
  GL3.inT-=dt; if(GL3.inT<0){ GL3.inT=0.2; const was=GL3.inB; GL3.inB=!!whereLabel(); if(was!==GL3.inB&&day>0.4){ GL3.ex=GL3.inB?0.55:1.9; } }
  GL3.exT=GL3.inB&&day>0.4?1.18:1; GL3.ex+=(GL3.exT-GL3.ex)*Math.min(1,dt*0.9); renderer.toneMappingExposure*=GL3.ex; }
{ const _initPostG=__C.initPost; __C.initPost=function(...a){ const r=_initPostG(...a); try{ if(gfxOn('light')) gl3Composer(); }catch(e){ console.warn('rays',e); } return r; }; }
gfxPass('light','Golden hour, haze by country, grade, sun shafts and eye adaptation',gl3Build,gl3Tick,1);
GFXX.light=GL3;

/* ---- Pass 4, faces and hats: eyelids and their creases, a brow ridge that sets the eyes in sockets, cheekbones with a
   little weather in them, nostrils, the lines beside the mouth, a lower lip, the hollow of the ear, a shadow of beard on
   men who live outdoors and shave when they can, and hats that look worn: a creased crown, pinched front, a binding
   at the brim and a sweat stain at the band. One merged mesh per head, shown within 24 m. ---- */
const GF4={n:0};
function gfxFace(f,L){ if(!f||!f.head||L.noFace) return; const P=[], A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  const sk=new THREE.Color(L.skin||0xd9a882), skD=sk.clone().multiplyScalar(0.8), skL=sk.clone().lerp(new THREE.Color(1,0.95,0.9),0.08), rosy=sk.clone().lerp(new THREE.Color(0.75,0.32,0.28),0.16);
  const hairC=new THREE.Color(L.hair||0x4a3020), lip=sk.clone().multiplyScalar(0.7).lerp(new THREE.Color(0.55,0.25,0.22),0.25);
  for(const sd of [-1,1]){ const x=sd*0.036;
    A('half',sk,x,0.1575,0.087,0.0195,0.011,0.0118,PI,0,0);      // upper lid over the eye
    A('box',skD,x,0.165,0.091,0.03,0.003,0.006,0,0,-sd*0.1);     // lid crease
    A('box',skD.clone().multiplyScalar(0.9),x,0.141,0.092,0.026,0.0025,0.005,0,0,sd*0.08); // under the eye
    A('sph',rosy,sd*0.056,0.122,0.074,0.03,0.022,0.02);          // cheekbone
    A('sph',skD.clone().multiplyScalar(0.7),sd*0.0085,0.107,0.108,0.0055,0.004,0.004); // nostril
    A('box',skD,sd*0.03,0.098,0.097,0.003,0.026,0.006,0,0,sd*0.35); // the line beside the mouth
    A('sph',skD,sd*0.101,0.14,0.002,0.006,0.02,0.01); }          // hollow of the ear
  A('sph',skL,0,0.169,0.088,0.074,0.019,0.028);                  // brow ridge
  A('sph',lip,0,0.077,0.094,0.017,0.006,0.008);                  // lower lip
  A('sph',skD,0,0.06,0.088,0.012,0.004,0.006);                   // under the lip
  const rough=!L.dress&&!L.child&&!L.beard&&(L.chaps||L.gunbelt||L.bandana||L.hat==='slouch'||L.hat==='sombrero'||L.hat==='kepi'||(L.coat&&((L.coat&0xff)<0x50)));
  if(rough) A('half',sk.clone().lerp(hairC,0.28),0,0.079,0.016,0.0845,0.064,0.0885);   // a few days' beard on the jaw
  const hc=new THREE.Color(L.hatC||0x3b2f25), hD=hc.clone().multiplyScalar(0.6), hS=hc.clone().lerp(new THREE.Color(0.25,0.2,0.15),0.35);
  const seed=((L.hatC||1)*7+(L.skin||3)*13+(L.coat||5))%97/97;
  if(L.hat==='stetson'){ A('box',hD,0,0.352,0,0.012,0.012,0.17); for(const sd of [-1,1]) A('box',hD,sd*0.05,0.33,0.085,0.01,0.05,0.012,-0.2,0,sd*0.25); // crease and front pinch
    A('ring',hD,0,0.222,0,0.215,0.235,0.4,PI/2,0,0); if(seed<0.6) A('cyl',hS,0,0.262,0,0.106,0.018,0.118); }
  else if(L.hat==='slouch'){ A('box',hD,0,0.335,0,0.012,0.01,0.15); A('ring',hD,0,0.216,0.01,0.2,0.205,0.35,PI/2+0.12,0,0); if(seed<0.7) A('cyl',hS,0,0.252,0,0.104,0.016,0.112); }
  else if(L.hat==='bowler'||L.hat==='top'){ A('ring',hD,0,0.216,0,0.145,0.155,0.35,PI/2,0,0); }
  else if(L.hat==='kepi'){ A('sph',new THREE.Color(0xc8a040),0,0.27,0.11,0.012,0.01,0.004); } // the brass company letter
  const m=GV.mesh(P); if(!m) return; m.userData.noAO=true; f.head.add(m); f.faceD=m; gfxNear(m,16); GF4.n++; }
if(GFXL>=1&&!GFX.off.has('faces')){ const _mpF=__C.makePerson; __C.makePerson=function(L){ const f=_mpF(L); try{ gfxFace(f,L||{}); }catch(e){ console.warn('face',e); } return f; }; }
gfxPass('faces','Faces and worn hats',()=>{ if(!GF4.n) throw new Error('no faces built'); },null,1);
GFXX.faces=GF4;

/* ---- Pass 5, clothing and hands: fingers on every hand; shirt collar points and placket buttons; suspenders on men in
   their shirtsleeves; a watch chain and pockets on a vest; pocket flaps and a back collar on a coat; cartridge loops on a
   gunbelt; spurs on men who ride for a living; and for women, a collar brooch, a waist ribbon, a hem binding, and the
   bustle that town dresses carried from about 1869 to 1876 (the first bustle period). Plain, apron and bonnet dresses
   stay without the bustle: farm and working women did not wear one at work. Merged meshes, shown within 18 m. ---- */
const GF5={n:0};
function gfxHandOf(fore){ for(const c of fore.children) if(c.isGroup&&Math.abs(c.position.y+0.285)<0.01) return c; return null; }
function gfxClothes(f,L){ if(!f||!f.chest) return; const C=x=>new THREE.Color(x);
  const sk=C(L.skin||0xd9a882), shirt=C(L.shirt||0xe8e0d0), coat=C(L.coat||0x3a3a3a), brass=C(0xc8a24a), dark=C(0x1a1612), steel=C(0x8a8a88), white=C(0xf2eee6);
  // hands
  for(const sd of [0,1]){ const hand=gfxHandOf(f.fores[sd]); if(!hand) continue; const P=[]; const s=sd?1:-1;
    for(let i=0;i<4;i++){ const x=(-0.021+i*0.014)*s*-1, len=i===0||i===3?0.026:0.032; GV.add(P,'cap',sk,x,-0.066-len*0.3,0.008+0.003*Math.abs(i-1.5),0.0082,len*0.5,0.0082,0.28,0,0); }
    GV.add(P,'sph',sk.clone().multiplyScalar(0.88),0,-0.044,0.02,0.03,0.008,0.004); // knuckle line
    const m=GV.mesh(P); if(m){ m.castShadow=false; m.userData.noAO=true; hand.add(m); gfxNear(m,9); } }
  // chest
  const P=[]; const A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  if(!L.dress){
    for(const sd of [-1,1]) A('box',shirt,sd*0.028,0.47,0.06,0.03,0.012,0.04,0.5,sd*0.5,sd*0.3);                 // collar points
    if(!L.coat&&!L.vest){ for(let i=0;i<4;i++) A('sph',white,0,0.4-i*0.08,0.127,0.006,0.006,0.004); A('box',shirt.clone().multiplyScalar(0.9),0,0.22,0.126,0.02,0.4,0.004); // placket
      if(!L.blanket&&!L.apron){ const sc=C(((L.pants||0x4a4036)&0xfefefe)>>1); for(const sd of [-1,1]){ A('box',sc,sd*0.062,0.22,0.128,0.022,0.46,0.006); A('box',sc,sd*0.07,0.22,-0.124,0.022,0.46,0.006); A('box',sc,sd*0.1,0.455,0.0,0.024,0.006,0.24); } } }
    if(L.vest){ const v=C(L.vest); for(const sd of [-1,1]) A('box',v.clone().multiplyScalar(0.6),sd*0.085,0.1,0.132,0.05,0.004,0.004); // pocket welts
      for(let i=0;i<7;i++){ const t=i/6; A('sph',brass,0.0+t*0.085,0.18-Math.sin(t*PI)*0.035-t*0.07,0.134,0.0045,0.0045,0.0045); } }
    if(L.coat){ for(const sd of [-1,1]) A('box',coat.clone().multiplyScalar(0.75),sd*0.11,-0.04,0.142,0.07,0.022,0.012); A('box',coat.clone().multiplyScalar(0.85),0,0.49,-0.07,0.13,0.04,0.03,0.25,0,0); }
    if(L.gunbelt){ for(let i=0;i<9;i++){ const a=-0.9+i*0.22; A('box',brass,Math.sin(a)*0.193,-0.12,Math.cos(a)*0.136,0.008,0.024,0.006,0,a,0); } }
  } else {
    if(!L.plain) A('cyl',C(0xe8dcc0),0,0.462,0.117,0.012,0.004,0.012,PI/2,0,0); // cameo at the collar
    A('cyl',C(L.dress).multiplyScalar(0.55),0,-0.08,0,0.172,0.025,0.122);      // waist ribbon
  }
  const cm=GV.mesh(P); if(cm){ cm.userData.noAO=true; f.chest.add(cm); gfxNear(cm,13); }
  // spurs: drovers, cavalry and anyone in chaps
  if(!L.dress&&(L.chaps||(L.gunbelt&&L.boots)||L.hat==='kepi'&&L.stripe&&L.boots)){ for(const shin of f.shins){ const Q=[]; GV.add(Q,'ring',steel,0,-0.45,-0.0,0.05,0.07,0.6,PI/2,0,0); GV.add(Q,'cyl',steel,0,-0.45,-0.085,0.016,0.003,0.016,0,0,PI/2); GV.add(Q,'box',steel,0,-0.45,-0.07,0.004,0.004,0.02);
    const m=GV.mesh(Q); if(m){ m.castShadow=false; m.userData.noAO=true; shin.add(m); gfxNear(m,9); } } }
  // the bustle, the hem and the flounces
  if(L.dress&&f.hips){ const Q=[]; const d=C(L.dress), dD=d.clone().multiplyScalar(0.7);
    if(!L.plain&&!L.apron&&L.hat!=='bonnet'&&!L.child){ GV.add(Q,'sph',d,0,-0.08,-0.17,0.165,0.13,0.12); GV.add(Q,'sph',d,0,-0.2,-0.2,0.15,0.12,0.1); GV.add(Q,'box',dD,0,-0.02,-0.2,0.12,0.012,0.08,0.3,0,0); }
    GV.add(Q,'ring',dD,0,-0.875,0,0.428,0.428,0.6,PI/2,0,0); if(!L.plain){ GV.add(Q,'ring',dD,0,-0.6,0,0.36,0.36,0.4,PI/2,0,0); GV.add(Q,'ring',dD,0,-0.75,0,0.4,0.4,0.4,PI/2,0,0); }
    const m=GV.mesh(Q); if(m){ m.userData.noAO=true; f.hips.add(m); gfxNear(m,20); } }
  GF5.n++; }
if(GFXL>=1&&!GFX.off.has('clothes')){ const _mpC=__C.makePerson; __C.makePerson=function(L){ const f=_mpC(L); try{ gfxClothes(f,L||{}); }catch(e){ console.warn('clothes',e); } return f; }; }
gfxPass('clothes','Clothing detail and hands',()=>{ if(!GF5.n) throw new Error('no clothes built'); },null,1);
GFXX.clothes=GF5;

/* ---- Pass 6, how people move: eyes that blink, a weight that shifts from foot to foot with a knee let go, people who
   stand together turning to each other with one talking and gesturing while the other listens and nods, shoulders
   hunched against rain, and a hand on the hat brim in a strong wind. Applied after the runtime poses each person, to
   people within 30 m; the runtime resets these joints every frame, so nothing builds up. ---- */
const GM6={pairs:new Map(),pairT:0,near:[],nearT:0,n:0};
const GM6_STAND=new Set(['stand','talk','drink','cheer','idle']);
function gm6Tick(dt){ const c=camera.position, t=GFX.t;
  GM6.nearT-=dt; if(GM6.nearT<0){ GM6.nearT=0.3; GM6.near=NPCS.filter(n=>!n.hidden&&n.g.visible&&n.g.position.distanceToSquared(c)<900); }
  // who is talking with whom: two people standing within 2.4 m of each other, neither busy with the player
  GM6.pairT-=dt; if(GM6.pairT<0){ GM6.pairT=0.6; GM6.pairs.clear(); const S=GM6.near.filter(n=>n.state==='act'&&!n.talking&&GM6_STAND.has(n.entry?n.entry[3]:'stand')&&!n.mounted);
    for(let i=0;i<S.length;i++) for(let j=i+1;j<S.length;j++){ const a=S[i], b=S[j]; if(GM6.pairs.has(a)||GM6.pairs.has(b)) continue; const d=a.g.position.distanceTo(b.g.position); if(d>0.7&&d<2.4&&Math.abs(a.g.position.y-b.g.position.y)<0.5){ GM6.pairs.set(a,b); GM6.pairs.set(b,a); } } }
  const rain=(typeof WEATHER!=='undefined'?WEATHER.k:0), wind=GW.speed*(0.6+0.4*GW.gust);
  for(const n of GM6.near){ const f=n.f; if(!f||!f.head) continue; const anim=(n.state==='walk'||n.stepping)?'walk':(n.entry?n.entry[3]:'stand');
    // blink
    n._gb=(n._gb??(1+Math.random()*4))-dt; if(n._gb<0){ n._gb=2+Math.random()*4.5; n._gbT=0.13; } if(n._gbT>0){ n._gbT-=dt; if(f.eyes[0].scale.y>0.5){ const k=0.12; f.eyes[0].scale.y=f.eyes[1].scale.y=k; } }
    const standing=n.state==='act'&&GM6_STAND.has(anim)&&!n.mounted;
    // weight on one foot, then the other
    if(standing&&!n.talking){ const ph=(n.ph||0)*0.13+t*0.05; const sw=Math.sin(ph*PI*2)*Math.min(1,Math.abs(Math.sin(ph*PI*2))*3); const k=Math.max(0,sw), k2=Math.max(0,-sw);
      f.hips.rotation.z+=sw*0.04; f.torso.rotation.z-=sw*0.05; f.shins[0].rotation.x+=k2*0.16; f.legs[0].rotation.x-=k2*0.07; f.shins[1].rotation.x+=k*0.16; f.legs[1].rotation.x-=k*0.07; }
    // conversation
    const o=GM6.pairs.get(n); if(o&&standing){ const lp=o.g.position.clone(); lp.y=n.g.position.y; n.g.worldToLocal(lp); const ang=clamp(Math.atan2(lp.x,lp.z),-1.1,1.1); if(Math.abs(n.look||0)<0.2) f.head.rotation.y=lerp(f.head.rotation.y,ang,0.75);
      const speaker=Math.floor((t+(n.ph<o.ph?0:4.3))/4.3)%2===0; if(speaker){ f.mouth.scale.x=0.03+Math.abs(Math.sin(t*9+n.ph))*0.012; const g=Math.sin(t*2.1+n.ph); if(!f.props.glass.visible){ f.arms[1].rotation.x-=0.2+0.15*Math.max(0,g); f.fores[1].rotation.x-=0.55+0.35*Math.max(0,g); f.fores[1].rotation.z-=0.15*g; } }
      else { f.head.rotation.x+=Math.max(0,Math.sin(t*1.3+n.ph))*0.06; } }
    if(anim==='walk'&&(rain>0.35||wind>0.85)&&!__C.inBuilding(n.g.position.x,n.g.position.z)){ if(rain>0.35){ f.torso.rotation.x+=0.13*rain; f.head.rotation.x+=0.1*rain; }
      if(wind>0.85&&f.hatParts&&f.hatParts.length&&!n.p.look.dress){ f.arms[0].rotation.x=-2.6; f.arms[0].rotation.z=0.35; f.fores[0].rotation.x=-1.4; } } }
  GM6.n=GM6.near.length; }
gfxPass('motion','Blinks, weight shifts, conversations, weather posture',null,gm6Tick,0);
GFXX.motion=GM6;

/* ---- Pass 7, horses and cattle: ears that flick and turn toward the player, a horse shaking its head and mane, the
   mane lifting in the wind, the tail working hard at flies from June to September, and breath that shows as steam
   when it is cold (a shared vapor pool that people use too, see pass 12). Runs inside the animal animator, so only
   animals being animated pay for it. ---- */
const GA7={vap:null,n:0};
// ---- the vapor pool: soft puffs that rise, spread and fade ----
function gvapBuild(){ const N=420, pos=new Float32Array(N*3), age=new Float32Array(N), sz=new Float32Array(N); for(let i=0;i<N;i++){ age[i]=9; pos[i*3+1]=-9999; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('age',new THREE.BufferAttribute(age,1)); g.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uDay:{value:1}},
    vertexShader:'attribute float age; attribute float sz; uniform float uPx; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float k=clamp(age/1.6,0.0,1.0); vA=(1.0-k)*smoothstep(0.0,0.12,age)*0.32; gl_PointSize=(sz*(0.4+k*1.6))*uPx/max(-mv.z,0.1); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(vec3(0.92,0.93,0.95)*mix(0.25,1.0,uDay),a); }'});
  const p=new THREE.Points(g,m); p.frustumCulled=false; p.userData.noAO=true; p.renderOrder=3; scene.add(p); GA7.vap={p,pos,age,sz,vel:new Float32Array(N*3),i:0,N}; }
function gvapPuff(x,y,z,dx,dz,size=0.25,n=5){ const V=GA7.vap; if(!V) return; for(let k=0;k<n;k++){ const i=V.i=(V.i+1)%V.N; V.pos[i*3]=x+(Math.random()-0.5)*0.03; V.pos[i*3+1]=y; V.pos[i*3+2]=z+(Math.random()-0.5)*0.03; V.age[i]=0; V.sz[i]=size*(0.7+Math.random()*0.6);
  V.vel[i*3]=dx*(0.5+Math.random()*0.5)+GW.x*GW.speed*0.4; V.vel[i*3+1]=0.08+Math.random()*0.1; V.vel[i*3+2]=dz*(0.5+Math.random()*0.5)+GW.z*GW.speed*0.4; } }
function gvapTick(dt){ const V=GA7.vap; if(!V) return; for(let i=0;i<V.N;i++){ if(V.age[i]>3) continue; V.age[i]+=dt; const d=Math.max(0,1-dt*1.6); V.vel[i*3]*=d; V.vel[i*3+2]*=d; V.pos[i*3]+=V.vel[i*3]*dt; V.pos[i*3+1]+=V.vel[i*3+1]*dt; V.pos[i*3+2]+=V.vel[i*3+2]*dt; }
  V.p.geometry.attributes.position.needsUpdate=true; V.p.geometry.attributes.age.needsUpdate=true; V.p.geometry.attributes.sz.needsUpdate=true; V.p.material.uniforms.uDay.value=1-__C.nightF*0.7; V.p.material.uniforms.uPx.value=renderer.getPixelRatio()*innerHeight*0.5; }
const _gaV=new THREE.Vector3(), _gaV2=new THREE.Vector3();
function gaExtra(a,dt,moving){ const t=a.ph; if(!a._ga){ a._ga={ears:[],mane:[],shake:0,flick:[0,0],next:2+Math.random()*6,breath:Math.random()*4};
    for(const c of a.head.children){ if(a.kind==='horse'&&c.isGroup&&Math.abs(c.position.y+0.1)<0.02) a._ga.ears.push({o:c,rz:c.rotation.z,rx:c.rotation.x}); else if(a.kind==='cow'&&c.isMesh&&Math.abs(c.position.y-0.06)<0.01&&Math.abs(c.position.x)>0.12) a._ga.ears.push({o:c,rz:c.rotation.z,rx:c.rotation.x}); }
    if(a.neck) for(const c of a.neck.children) if(c.isMesh&&c.material&&c.material.side===THREE.DoubleSide) a._ga.mane.push(c); }
  const G=a._ga; const near=a.g.position.distanceToSquared(camera.position)<1600; if(!near) return;
  // ears: flick now and then, and swing toward the player when close
  G.next-=dt; if(G.next<0){ G.next=1.5+Math.random()*5; G.flick[Math.random()<0.5?0:1]=0.35; }
  _gaV.copy(player.pos); a.g.worldToLocal(_gaV); const toP=Math.atan2(_gaV.x,_gaV.z); const pd=_gaV.length(); const turn=pd<12?clamp(toP/PI,-1,1):0;
  G.ears.forEach((e,i)=>{ const sd=i===0?-1:1; G.flick[i]=Math.max(0,G.flick[i]-dt); const fl=G.flick[i]>0?Math.sin(G.flick[i]/0.35*PI)*0.7:0; e.o.rotation.z=e.rz+fl*sd*-1+turn*0.5; e.o.rotation.x=e.rx+(pd<12?-0.15:0)+Math.sin(t*0.37+i)*0.06; });
  // a horse shakes its head and mane
  if(a.kind==='horse'&&!moving){ if(G.shake<=0&&Math.random()<dt*0.02) G.shake=1; if(G.shake>0){ G.shake=Math.max(0,G.shake-dt*1.4); const s=Math.sin(G.shake*PI*6)*G.shake; a.head.rotation.z=s*0.35; a.neck.rotation.z=s*0.12; } else { a.head.rotation.z*=0.9; } }
  // the mane in the wind
  const w=GW.speed*(0.5+0.5*GW.gust); for(const m of G.mane){ m.rotation.z=Math.sin(t*2.3+GW.t*1.7)*0.05*w+(G.shake>0?Math.sin(G.shake*30)*0.1:0); m.rotation.x=Math.sin(t*1.7)*0.03*w; }
  // flies: from June to September the tail never rests
  const md=__C.seasMD(); if(md>=601&&md<=920&&!moving){ a.tail.rotation.z+=Math.sin(t*5.5)*Math.max(0,Math.sin(t*0.9))*0.55; a.tail.rotation.x=(a.kind==='cow'?-0.2:-0.45)-Math.max(0,Math.sin(t*0.9+1))*0.25; }
  // breath in the cold
  const cold=gfxCold(); if(cold>0.45){ G.breath-=dt; if(G.breath<0){ G.breath=(moving?1.4:3.2)+Math.random()*1.4; a.head.updateWorldMatrix(true,false);
      _gaV2.set(0,a.kind==='horse'?0.5:0.0,a.kind==='horse'?0.0:0.32).applyMatrix4(a.head.matrixWorld); _gaV.set(0,a.kind==='horse'?0.62:0.0,a.kind==='horse'?0.06:0.5).applyMatrix4(a.head.matrixWorld).sub(_gaV2).normalize();
      gvapPuff(_gaV2.x,_gaV2.y,_gaV2.z,_gaV.x*0.5,_gaV.z*0.5,0.32*(0.6+cold*0.6),moving?7:5); } }
  GA7.n++; }
const _animAnimalG=__C.animAnimal; __C.animAnimal=function(a,dt,moving){ _animAnimalG(a,dt,moving); if(GA7.on) try{ gaExtra(a,dt,moving); }catch(e){ if(!GA7.err){ GA7.err=String(e); console.warn('animal extra',e); } } };
gfxPass('animals','Ears, head shakes, mane in wind, flies, breath steam',()=>{ gvapBuild(); GA7.on=true; },gvapTick,1);
GFXX.animals=GA7; GFXX.gvapPuff=gvapPuff;

/* ---- Pass 8, the ground: the open country stops repeating. Large patches run drier or greener, the texture is broken
   up by a second sample at a larger scale, and bare ground shows through where the grass is thin: little in the
   tallgrass round Bluestem and Abilene, more in the mixed grass at Hays, most on the buffalo-grass range and the Colorado
   and Wyoming plains (Hays sits in the mixed prairie; the 1870s county histories call the range buffalo grass).
   Buffalo wallows, round bare hollows a few metres across, lie on the range, round Hays and in the breaks, some holding
   water in the wet weeks of spring; buffalo trails run single file down to the Saline. ---- */
const G8={uDry:{value:0.3},uBare:{value:0.1},uSnow:{value:0},uDirt:{value:new THREE.Color(0.36,0.29,0.19)},n:0,scanT:0,wallows:[],wet:null};
const G8_AIR={tall:[0.15,0.0],mixed:[0.42,0.32],short:[0.68,0.62],river:[0.1,0.05],plains:[0.75,0.7],foothill:[0.55,0.5],mountain:[0.5,0.55]};
const G8_GLSL=`varying vec3 vG8; uniform float uDry; uniform float uBare; uniform float uSnow; uniform vec3 uDirt;
float g8h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float g8n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(g8h(i),g8h(i+vec2(1.0,0.0)),u.x),mix(g8h(i+vec2(0.0,1.0)),g8h(i+vec2(1.0,1.0)),u.x),u.y); }
float g8f(vec2 p){ return g8n(p)*0.5+g8n(p*2.03+5.1)*0.28+g8n(p*4.1+9.7)*0.15+g8n(p*8.3+1.3)*0.07; }
`;
const G8_CODE=`{ vec2 p=mod(vG8.xz,8192.0); float a=g8f(p*0.011), b=g8f(p*0.047+7.3), c=g8n(p*0.21+3.1); vec3 col=diffuseColor.rgb;
  col=mix(col*vec3(0.84,1.06,0.82),col*vec3(1.14,1.02,0.8),clamp(smoothstep(0.32,0.68,a)*0.85+uDry*0.25,0.0,1.0)); col*=0.86+0.28*b;
#ifdef USE_MAP
  vec3 t2=texture2D(map,p*0.019).rgb; col*=mix(1.0,dot(t2,vec3(0.333))/0.42,0.28);
#else
  col*=0.8+0.4*g8n(p*1.9)*g8n(p*0.63+2.0)+0.12*g8n(p*7.0);
#endif
  float bare=smoothstep(0.64-uBare*0.2,0.72-uBare*0.2,g8f(p*0.027+11.0)*0.82+c*0.18)*(1.0-uSnow*0.9);
  col=mix(col,mix(uDirt*(0.82+0.36*c),diffuse,uSnow),bare*0.82);
  vec3 gn=normalize(cross(dFdx(vG8),dFdy(vG8))); float st=smoothstep(0.14,0.36,1.0-abs(gn.y))*(1.0-uSnow*0.7); col=mix(col,vec3(0.5,0.44,0.34)*(0.8+0.4*b),st*0.55);
  diffuseColor.rgb=col; }
`;
function g8Patch(m){ if(m.userData.g8) return; m.userData.g8=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); Object.assign(sh.uniforms,{uDry:G8.uDry,uBare:G8.uBare,uSnow:G8.uSnow,uDirt:G8.uDirt});
    sh.vertexShader='varying vec3 vG8;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vG8=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader=G8_GLSL+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+G8_CODE);
    if(m.userData.g8dark) sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n { vec3 dc=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(1.6))*0.85; float dl=dot(dc,vec3(0.333)); diffuseColor.rgb=mix(dc,vec3(dl)*vec3(1.12,1.0,0.74),0.5); }'); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g8'+(m.userData.g8dark?'d':''); m.needsUpdate=true; G8.n++; }
function g8Scan(){ const img=T.grass&&T.grass.image; scene.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh) return;
    if(o.material&&o.material.isMeshLambertMaterial&&o.material.vertexColors&&!o.material.map&&!o.material.userData.g8&&o.geometry){ if(!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if(o.geometry.boundingSphere.radius>300){ const ca=o.geometry.attributes.color; if(ca){ let a=0,n=0; for(let i=0;i<ca.count;i+=Math.max(1,(ca.count/300)|0)){ a+=ca.getX(i)+ca.getY(i); n+=2; } if(n&&a/n>0.45) o.material.userData.g8dark=1; } g8Patch(o.material); } } const ms=Array.isArray(o.material)?o.material:[o.material]; for(const m of ms){ if(m&&m.map&&m.map.image===img&&!m.userData.g8&&m!==SKY.grassMat) g8Patch(m); } }); }
// valid open-ground spots: the grass instances themselves
function g8Spots(test){ const out=[], m=new THREE.Matrix4(), v=new THREE.Vector3(); scene.traverse(o=>{ if(!o.isInstancedMesh||o.material!==SKY.grassMat) return; for(let i=0;i<o.count;i+=7){ o.getMatrixAt(i,m); v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld); if(test(v.x,v.z)) out.push([v.x,v.y,v.z]); } }); return out; }
function g8Decal(x,z,r,mat,seg=20,lift=0.035){ const g=new THREE.CircleGeometry(r,seg); g.rotateX(-PI/2); const p=g.attributes.position; for(let i=0;i<p.count;i++){ p.setY(i,Math.max(gfxGroundY(x+p.getX(i),z+p.getZ(i)),terrainH(x+p.getX(i),z+p.getZ(i)))+lift); } g.translate(x,0,z); g.computeVertexNormals(); const me=new THREE.Mesh(g,mat); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); return me; }
function g8Build(){ g8Scan();
  const wt=ctex(128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); const gr=g.createRadialGradient(w/2,h/2,4,w/2,h/2,w/2); gr.addColorStop(0,'rgba(92,74,50,0.95)'); gr.addColorStop(0.62,'rgba(110,88,58,0.9)'); gr.addColorStop(0.8,'rgba(70,58,38,0.75)'); gr.addColorStop(1,'rgba(70,58,38,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h);
    const r=mulberry32(5); for(let i=0;i<500;i++){ g.fillStyle=`rgba(${r()<0.5?60:150},${r()<0.5?50:128},${r()<0.5?30:90},${0.12+r()*0.15})`; const a=r()*6.28, d=Math.sqrt(r())*w*0.42; g.fillRect(w/2+Math.cos(a)*d,h/2+Math.sin(a)*d,1+r()*2,1+r()*2); } });
  const wm=new THREE.MeshStandardMaterial({map:wt,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
  G8.wet=new THREE.MeshStandardMaterial({color:0x5a5a48,roughness:0.05,metalness:0.3,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const rnd=mulberry32(87011); const buff=(x,z)=>z>__C.HOZ-330||(z<-160&&z>-600);
  const spots=g8Spots(buff); for(let i=0;i<spots.length&&G8.wallows.length<140;i++){ const s=spots[(rnd()*spots.length)|0]; if(G8.wallows.some(w=>Math.hypot(w.x-s[0],w.z-s[2])<14)) continue; const r=1.6+rnd()*1.9;
    const d=g8Decal(s[0],s[2],r,wm); d.rotation.y=rnd()*6; const wet=rnd()<0.35?g8Decal(s[0],s[2],r*0.55,G8.wet,14,0.05):null; G8.wallows.push({x:s[0],z:s[2],r,d,wet}); }
  // buffalo trails down to the Saline, single file, two or three side by side
  if(typeof __C.riverZ==='function'){ const tm=new THREE.MeshStandardMaterial({color:0x9a8460,roughness:1,transparent:true,opacity:0.45,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
    const rs=g8Spots((x,z)=>z>__C.HOZ+400); const pos=[], idx=[]; let vi=0;
    for(let t=0;t<34&&rs.length;t++){ const s=rs[(rnd()*rs.length)|0]; const lanes=1+((rnd()*2)|0); for(let l=0;l<lanes;l++){ let x=s[0]+l*1.5, z=s[2]; const dir=Math.sign(__C.riverZ(x)-z)||1; let ph=rnd()*6;
      for(let k=0;k<150;k++){ const tz=__C.riverZ(x); if(Math.abs(tz-z)<6) break; const ang=Math.sin(ph+k*0.11)*0.5; const dx=Math.sin(ang)*1.2, dz=dir*Math.cos(ang)*1.2; const nx=x+dx, nz=z+dz; const L=Math.hypot(dx,dz), px=-dz/L*0.14, pz=dx/L*0.14;
        for(const [a,b] of [[x,z],[nx,nz]]){ pos.push(a+px,Math.max(gfxGroundY(a+px,b+pz),terrainH(a+px,b+pz))+0.05,b+pz, a-px,Math.max(gfxGroundY(a-px,b-pz),terrainH(a-px,b-pz))+0.05,b-pz); } idx.push(vi,vi+1,vi+2, vi+1,vi+3,vi+2); vi+=4; x=nx; z=nz; } } }
    if(pos.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); const me=new THREE.Mesh(g,tm); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); G8.trails=me; } } }
function g8Tick(dt){ const A=G8_AIR[gfxCountry()]||G8_AIR.mixed; const md=__C.seasMD(); const late=(md>=720&&md<=1031)?0.15:0; G8.uDry.value+=(A[0]+late-G8.uDry.value)*Math.min(1,dt); G8.uBare.value+=(A[1]-G8.uBare.value)*Math.min(1,dt);
  G8.uSnow.value=typeof WINTER!=='undefined'?clamp(WINTER.cover*1.3,0,1):0;
  // water stands in some wallows after rain and through the wet weeks of spring (April 20 to June 15); ice in a hard frost
  if(G8.wet){ const wetT=(typeof WEATHER!=='undefined'?WEATHER.k:0)>0.3||(md>=420&&md<=615)?0.85:0; G8.wet.opacity+=(wetT-G8.wet.opacity)*Math.min(1,dt*0.2); G8.wet.color.setHex(G8.uSnow.value>0.2?0xb8c4cc:0x5a5a48); }
  G8.scanT-=dt; if(G8.place!==GFX.place){ G8.place=GFX.place; G8.scanT=Math.min(G8.scanT,0.3); } if(G8.scanT<0){ G8.scanT=3; g8Scan(); } }
gfxPass('ground','Ground variation, buffalo wallows and trails',g8Build,g8Tick,1);
GFXX.ground=G8;

/* ---- Pass 9, grass and flowers: every clump of prairie grass grows through the year (short new growth in April, tall
   by August, cured and bent over in winter), carries a seed stalk from August to frost, darkens toward the root, turns
   bronze and copper at the tips in fall as the bluestems do, and leans with the day's wind. Height follows the country:
   tallgrass round Bluestem and Abilene, mixed at Hays, a few inches of buffalo grass on the range and the high plains.
   Wildflowers stand in patches by month: pasque flower in April; wild indigo and spiderwort in May; pale coneflower,
   butterfly milkweed and black-eyed Susan in June and July; purple prairie clover and blazing star into August and
   September; goldenrod and asters until frost (bloom seasons per the NPS Tallgrass Prairie list and the Great Plains
   flora). ---- */
const G9={uGH:{value:1},uSeed:{value:0},uTip:{value:new THREE.Color(0.9,0.85,0.55)},uLean:{value:new THREE.Vector2(0,0)},uWS:{value:0.5},flowers:[],ims:[]};
const G9_H=[[0,0.62],[75,0.55],[105,0.45],[135,0.7],[165,0.95],[195,1.15],[225,1.4],[255,1.5],[290,1.45],[320,1.15],[350,0.8],[365,0.62]];
const G9_TIP=[[0,[0.72,0.6,0.42]],[90,[0.7,0.6,0.42]],[115,[0.62,0.78,0.38]],[170,[0.55,0.72,0.32]],[215,[0.7,0.72,0.38]],[250,[0.85,0.6,0.32]],[285,[0.82,0.45,0.28]],[320,[0.74,0.56,0.4]],[365,[0.72,0.6,0.42]]];
const G9_CT={tall:1.25,mixed:0.95,short:0.42,river:1.2,plains:0.5,foothill:0.75,mountain:0.7};
function g9Key(K){ const d=__C.seasDoy(); for(let i=1;i<K.length;i++){ if(K[i][0]>=d){ const a=K[i-1], b=K[i], t=(d-a[0])/Math.max(1,b[0]-a[0]); return Array.isArray(a[1])?a[1].map((v,j)=>lerp(v,b[1][j],t)):lerp(a[1],b[1],t); } } return K[K.length-1][1]; }
// a clump: seven curved blades and one seed stalk with a three-branched head (the "turkey foot" of big bluestem)
function g9Clump(){ const pos=[], nrm=[], stk=[]; const r=mulberry32(1871); for(let b=0;b<7;b++){ const a=r()*PI*2, lean=0.15+r()*0.35, hgt=0.32+r()*0.38, w=0.025+r()*0.02; const ox=(r()-0.5)*0.12, oz=(r()-0.5)*0.12; const dx=Math.cos(a), dz=Math.sin(a); const px=-dz, pz=dx;
    const p0=[ox+px*w,0,oz+pz*w], p1=[ox-px*w,0,oz-pz*w], p2=[ox+dx*lean*0.5+px*w*0.5,hgt*0.6,oz+dz*lean*0.5+pz*w*0.5], p3=[ox+dx*lean*0.5-px*w*0.5,hgt*0.6,oz+dz*lean*0.5-pz*w*0.5], p4=[ox+dx*lean,hgt,oz+dz*lean];
    for(const t of [[p0,p1,p2],[p1,p3,p2],[p2,p3,p4]]) for(const v of t){ pos.push(...v); nrm.push(dx*0.3,0.9,dz*0.3); stk.push(0); } }
  const H=0.95, sx=0.02, sz=0.01, w=0.008; const stem=[[sx-w,0,sz],[sx+w,0,sz],[sx+w*0.6,H,sz],[sx-w,0,sz],[sx+w*0.6,H,sz],[sx-w*0.6,H,sz]]; for(const v of stem){ pos.push(...v); nrm.push(0,0.2,1); stk.push(1); }
  for(let k=0;k<3;k++){ const a=k*2.1+0.4; const ex=sx+Math.cos(a)*0.05, ez=sz+Math.sin(a)*0.05; for(const v of [[sx-0.006,H,sz],[sx+0.006,H,sz],[ex,H+0.14,ez]]){ pos.push(...v); nrm.push(Math.cos(a),0.4,Math.sin(a)); stk.push(1); } }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3)); g.setAttribute('stalk',new THREE.Float32BufferAttribute(stk,1)); return g; }
function g9Build(){ const mat=SKY.grassMat; if(!mat) return; const geo=g9Clump();
  scene.traverse(o=>{ if(o.isInstancedMesh&&o.material===mat){ const old=o.geometry; o.geometry=geo; if(old!==geo) old.dispose(); G9.ims.push(o); } });
  const prev=mat.onBeforeCompile; mat.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); Object.assign(sh.uniforms,{uGH:G9.uGH,uSeed:G9.uSeed,uTip:G9.uTip,uLean:G9.uLean,uWS:G9.uWS});
    sh.vertexShader='attribute float stalk; uniform float uGH; uniform float uSeed; uniform vec2 uLean; uniform float uWS; varying float vGH; varying float vStk;\n'+sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
      float g9r=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.55); vGH=clamp(position.y/0.7,0.0,1.0); vStk=stalk;
      transformed.y*=uGH*(0.75+0.5*g9r)*(stalk>0.5?uSeed:1.0); if(stalk>0.5&&uSeed<0.02) transformed*=0.0;`).replace('#include <project_vertex>',
      `{ float hh=transformed.y; vec4 wq=instanceMatrix*vec4(0.0,0.0,0.0,1.0); float gst=0.6+0.4*sin(uTime*1.9+wq.x*0.23+wq.z*0.17); vec2 lean=uLean*hh*hh*(0.35+0.5*uWS*gst); transformed.x+=lean.x; transformed.z+=lean.y; }
      #include <project_vertex>`);
    sh.fragmentShader='uniform vec3 uTip; varying float vGH; varying float vStk;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=mix(0.62,1.08,vGH); diffuseColor.rgb=mix(diffuseColor.rgb,uTip*diffuseColor.rgb*1.4,smoothstep(0.45,1.0,vGH)*0.55); if(vStk>0.5) diffuseColor.rgb=uTip*0.75;'); };
  const pk=mat.customProgramCacheKey?mat.customProgramCacheKey.bind(mat):()=>''; mat.customProgramCacheKey=()=>pk()+'|g9'; mat.needsUpdate=true;
  // the grass gives up its place where a buffalo wallow lies
  if(G8.wallows.length){ const cell=new Map(); for(const w of G8.wallows){ const k=Math.floor(w.x/12)+','+Math.floor(w.z/12); if(!cell.has(k)) cell.set(k,[]); cell.get(k).push(w); } const m=new THREE.Matrix4(), v=new THREE.Vector3(), z0=new THREE.Matrix4().makeScale(0,0,0);
    for(const im of G9.ims){ let ch=false; for(let i=0;i<im.count;i++){ im.getMatrixAt(i,m); v.setFromMatrixPosition(m); const cx=Math.floor(v.x/12), cz=Math.floor(v.z/12); let hit=false; for(let a=-1;a<=1&&!hit;a++) for(let b=-1;b<=1&&!hit;b++){ const L=cell.get((cx+a)+','+(cz+b)); if(L) for(const w of L) if(Math.hypot(w.x-v.x,w.z-v.z)<w.r*0.85){ hit=true; break; } } if(hit){ m.multiply(z0); im.setMatrixAt(i,m); ch=true; } } if(ch) im.instanceMatrix.needsUpdate=true; } }
  g9Flowers(); }
// ---- wildflowers ----
const G9_FL=[ // name, color, head kind, from, peak start, peak end, to (day of year), height, countries
  ['pasque flower',0xb8a8d8,'cup',95,100,115,125,0.18,'tall,mixed'],['wild indigo',0xe8e0c0,'spike',125,135,150,160,0.7,'tall'],['spiderwort',0x5a5ac8,'cup',130,140,165,175,0.45,'tall,mixed'],
  ['pale coneflower',0xc890b8,'daisy',145,155,180,195,0.75,'tall,mixed'],['butterfly milkweed',0xe8782a,'flat',160,170,210,230,0.5,'tall,mixed'],['black-eyed Susan',0xe8b828,'daisy',160,170,230,260,0.55,'tall,mixed,short'],
  ['purple prairie clover',0x9a3a8a,'spike',185,195,220,235,0.5,'tall,mixed'],['blazing star',0x8a3aa0,'spike',215,225,250,265,0.8,'tall,mixed,short'],['goldenrod',0xd8b830,'plume',235,245,280,295,0.95,'tall,mixed'],['aster',0x9a9ad8,'daisy',250,260,290,305,0.5,'tall,mixed,short']];
function g9Flowers(){ const rnd=mulberry32(6033); const spots=g8Spots((x,z)=>z>-600&&z<__C.HOZ+2600&&gfxNoise(x*0.04+3,z*0.04)>0.6);
  for(const [name,col,kind,f0,p0,p1,f1,h,ct] of G9_FL){ const parts=[]; const stemC=0x5a6a32;
    GV.add(parts,'cylL',stemC,0,0.5,0,0.008,1,0.008);
    if(kind==='daisy'){ for(let p=0;p<7;p++){ const a=p/7*PI*2; GV.add(parts,'box',col,Math.cos(a)*0.05,0.99,Math.sin(a)*0.05,0.06,0.006,0.022,0,-a,name==='pale coneflower'?-0.6:-0.15); } GV.add(parts,'sphL',0x4a2a12,0,1.01,0,0.026,0.026,0.026); }
    else if(kind==='cup'){ GV.add(parts,'cone',col,0,1.03,0,0.06,0.08,0.06,PI,0,0); }
    else if(kind==='flat'){ GV.add(parts,'sphL',col,0,1.0,0,0.1,0.035,0.1); }
    else if(kind==='spike'){ GV.add(parts,'cylL',col,0,0.86,0,0.035,0.34,0.035); GV.add(parts,'cone',col,0,1.06,0,0.035,0.08,0.035); }
    else { GV.add(parts,'cone',col,0.03,0.95,0,0.06,0.28,0.06,0,0,0.4); GV.add(parts,'cone',col,-0.03,0.9,0.02,0.05,0.22,0.05,0,0,-0.4); }
    const geo=mergeGeometries(parts,false); parts.forEach(p=>p.dispose()); const N=1800; const im=new THREE.InstancedMesh(geo,GV.material(),N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0, cs=null, cn=0;
    for(let i=0;i<N*3&&k<N&&spots.length;i++){ if(cn<=0){ cs=spots[(rnd()*spots.length)|0]; cn=5+((rnd()*10)|0); } cn--; const s=cs; const x=s[0]+(rnd()-0.5)*2.6, z=s[2]+(rnd()-0.5)*2.6; if(__C.inBuilding(x,z)) continue; const sc=h*(0.7+rnd()*0.6); m.compose(new THREE.Vector3(x,terrainH(x,z),z),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.2,rnd()*6.3,(rnd()-0.5)*0.2)),new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k++,m); }
    im.count=0; im.userData.max=k; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G9.flowers.push({name,im,f0,p0,p1,f1,ct:ct.split(',')}); } }
function g9Tick(dt){ const ct=G9_CT[gfxCountry()]||1; const h=g9Key(G9_H); const md=__C.seasMD(); G9.uGH.value=h*ct; const d=__C.seasDoy(); G9.uSeed.value=clamp((d-215)/20,0,1)*clamp((345-d)/30,0,1)*(gfxCountry()==='short'||gfxCountry()==='plains'?0.3:1);
  const t=g9Key(G9_TIP); G9.uTip.value.setRGB(t[0],t[1],t[2]); const w=GW.speed*(0.6+0.4*GW.gust); G9.uLean.value.set(GW.x*w*0.5,GW.z*w*0.5); G9.uWS.value=w;
  if(SKY.grassMat&&SKY.grassMat.userData.shader&&SKY.grassMat.userData.shader.uniforms.uTime) {} // the existing sway clock keeps running
  for(const F of G9.flowers){ let b=0; if(d>=F.f0&&d<=F.f1) b=d<F.p0?(d-F.f0)/Math.max(1,F.p0-F.f0):d>F.p1?(F.f1-d)/Math.max(1,F.f1-F.p1):1; if(!F.ct.includes(gfxCountry())&&gfxCountry()!=='river') b*=0.15; const n=Math.floor(F.im.userData.max*clamp(b,0,1)); if(F.im.count!==n) F.im.count=n; F.im.visible=n>0; } }
gfxPass('grass','Growing grass, seed heads, wind lean and wildflowers',g9Build,g9Tick,1);
GFXX.grass=G9;

/* ---- Pass 10, water: creeks, rivers and troughs ripple and catch the light. A moving surface built from layered
   noise bends the reflection of the sky, a glint of sun or moon runs across it, rain roughens it, and the reflection
   fades at a steep angle so you see into the water at your feet and the sky in it far off. The materials are patched
   in place, so the creek ice of December to February (33tc_seasons) still lays over them unchanged. Cattails and rushes
   stand along Bluestem Creek and the Saline, green in summer, brown heads from July, dead tan in winter. (The Missouri
   keeps its own silt-brown water from 33zq; pass 28 works on it.) ---- */
const G10={uWT:{value:0},uWSun:{value:new THREE.Vector3(0,1,0)},uWSunC:{value:new THREE.Color(1,1,1)},uWSky:{value:new THREE.Color(0.3,0.45,0.7)},uWHor:{value:new THREE.Color(0.7,0.75,0.8)},uWIce:{value:0},uWRain:{value:0},mats:[],reedMat:null,scanT:0};
const G10_GLSL=`varying vec3 vWW; uniform float uWT; uniform vec3 uWSun; uniform vec3 uWSunC; uniform vec3 uWSky; uniform vec3 uWHor; uniform float uWIce; uniform float uWRain;
float g10h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float g10n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(g10h(i),g10h(i+vec2(1.0,0.0)),u.x),mix(g10h(i+vec2(0.0,1.0)),g10h(i+vec2(1.0,1.0)),u.x),u.y); }
vec2 g10g(vec2 p){ float a=g10n(p); return vec2(g10n(p+vec2(0.06,0.0))-a,g10n(p+vec2(0.0,0.06))-a)/0.06; }
`;
const G10_CODE=`{ vec2 p=mod(vWW.xz,4096.0); vec2 g=g10g(p*0.85+vec2(uWT*0.32,uWT*0.07))*0.55+g10g(p*2.2-vec2(uWT*0.18,uWT*0.42))*0.32+g10g(p*6.5+vec2(uWT*0.9,-uWT*0.6))*(0.13+uWRain*0.5);
  vec3 n=normalize(vec3(-g.x*0.11,1.0,-g.y*0.11)); vec3 v=normalize(cameraPosition-vWW); float fr=0.04+0.9*pow(1.0-max(dot(n,v),0.0),4.0);
  vec3 r=reflect(-v,n); vec3 sky=mix(uWHor,uWSky,clamp(r.y*1.8,0.0,1.0)); vec3 sd=normalize(uWSun); float s=max(dot(r,sd),0.0); vec3 glint=uWSunC*(pow(s,320.0)*4.0+pow(s,36.0)*0.12);
  float k=0.8*(1.0-uWIce); outgoingLight=mix(outgoingLight,outgoingLight*(1.0-fr)*0.85+sky*fr+glint,k); }
`;
function g10Patch(m){ if(!m||m.userData.g10) return; m.userData.g10=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); Object.assign(sh.uniforms,{uWT:G10.uWT,uWSun:G10.uWSun,uWSunC:G10.uWSunC,uWSky:G10.uWSky,uWHor:G10.uWHor,uWIce:G10.uWIce,uWRain:G10.uWRain});
    sh.vertexShader='varying vec3 vWW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vWW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader=G10_GLSL+sh.fragmentShader.replace('#include <opaque_fragment>',G10_CODE+'#include <opaque_fragment>'); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g10'; m.needsUpdate=true; G10.mats.push(m); }
function g10Scan(){ const want=new Set([0x4a6a70,0x46687e,0x8aa0a0]); g10Patch(M.water); scene.traverse(o=>{ if(!o.isMesh||!o.material||o.material.userData.g10||!o.material.color) return; const m=o.material; const c=(m.userData.iceC||m.color).getHex(); if(want.has(c)&&!m.map&&(c!==0x8aa0a0||m.transparent)) g10Patch(m); }); }
function g10Reeds(){ const P=[]; const green=0x5a7038, dk=0x48582a, head=0x5a3a1e; for(let b=0;b<7;b++){ const a=b*0.9, l=(b%3===0?0.25:0.12); GV.add(P,'cylL',b%2?green:dk,Math.cos(a)*0.05,0.6,Math.sin(a)*0.05,0.008,1.2,0.004,Math.sin(a)*l,0,Math.cos(a)*l); }
  for(const [x,z,h] of [[0.03,0.01,1.35],[-0.04,0.03,1.2]]){ GV.add(P,'cylL',dk,x,h*0.5,z,0.005,h,0.005); GV.add(P,'cyl',head,x,h-0.08,z,0.018,0.17,0.018); }
  const geo=mergeGeometries(P,false); P.forEach(p=>p.dispose()); G10.reedMat=GV.material().clone(); const rnd=mulberry32(9311);
  const pts=[]; const edge=(x,z)=>pts.push([x+(rnd()-0.5)*0.6,z+(rnd()-0.5)*0.5]);
  for(let x=-440;x<440;x+=0.8){ if(Math.abs(x-8)<4||Math.abs(x+145)<9) continue; const near=Math.abs(x)<220?1:0.45; for(const z of [CREEK.z0-0.15,CREEK.z1+0.15]) if(rnd()<0.55*near&&gfxNoise(x*0.08,z)>0.35) edge(x,z); }
  if(typeof __C.riverZ==='function'&&typeof __C.RANGE!=='undefined'){ for(let x=__C.RANGE.x0;x<__C.RANGE.x1;x+=1.2){ const z=__C.riverZ(x); for(const s of [-1,1]) if(rnd()<0.5&&gfxNoise(x*0.05,s)>0.4) edge(x,z+s*10.6); } }
  const im=new THREE.InstancedMesh(geo,G10.reedMat,pts.length); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); pts.forEach(([x,z],i)=>{ const s=0.7+rnd()*0.6; m.compose(new THREE.Vector3(x,terrainH(x,z)-0.05,z),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.15,rnd()*6.3,(rnd()-0.5)*0.15)),new THREE.Vector3(s,s,s)); im.setMatrixAt(i,m); });
  im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G10.reeds=im; }
function g10Build(){ g10Scan(); g10Reeds(); }
const _g10v=new THREE.Vector3();
function g10Tick(dt){ G10.uWT.value+=dt; _g10v.copy(sun.position).sub(sun.target.position).normalize(); G10.uWSun.value.copy(_g10v); G10.uWSunC.value.copy(sun.color).multiplyScalar(Math.min(1.5,sun.intensity*0.5));
  if(SKY.dome){ const U=SKY.dome.material.uniforms; G10.uWSky.value.copy(U.top.value); G10.uWHor.value.copy(U.hor.value); }
  G10.uWIce.value=inMD(1205,228)?1:0; G10.uWRain.value=typeof WEATHER!=='undefined'?WEATHER.k:0;
  if(G10.reedMat){ const d=__C.seasDoy(); const k=d<95||d>320?1:d>250?(d-250)/70:0; G10.reedMat.color.setRGB(lerp(1,1.55,k),lerp(1,1.15,k),lerp(1,0.85,k)); }
  G10.scanT-=dt; if(G10.place!==GFX.place){ G10.place=GFX.place; G10.scanT=Math.min(G10.scanT,0.4); } if(G10.scanT<0){ G10.scanT=4; g10Scan(); } }
gfxPass('water','Moving water with sky reflection and glints, cattails',g10Build,g10Tick,1);
GFXX.water=G10;

/* ---- Pass 11, trees: the round canopies everywhere break up into leaf clumps with holes the sky shows through,
   darken inside, and glow when the sun is behind them. Along Bluestem Creek and the Saline stand plains cottonwoods
   (Populus deltoides, the tree of every prairie stream bank): a thick furrowed grey trunk, three to five heavy limbs
   reaching up and out, crowns of trembling leaves that turn yellow in October and drop by November, bare grey
   branches in winter, and new leaves in late April. ---- */
const G11={leafMat:null,barkMat:null,cards:null,trees:[],uT:{value:0},uSunB:{value:new THREE.Vector3(0,1,0)},uBack:{value:new THREE.Color(1,1,0.8)}};
const G11_CANOPY_GLSL=`varying vec3 vCW; varying vec3 vCN; uniform vec3 uSunB; uniform vec3 uBack;
float g11h(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float g11n(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(g11h(i),g11h(i+vec3(1,0,0)),f.x),mix(g11h(i+vec3(0,1,0)),g11h(i+vec3(1,1,0)),f.x),f.y),mix(mix(g11h(i+vec3(0,0,1)),g11h(i+vec3(1,0,1)),f.x),mix(g11h(i+vec3(0,1,1)),g11h(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;
// the blob canopies: clumps, holes at the rim, darker below, light through the leaves
function g11Canopy(m){ if(!m||m.userData.g11) return; m.userData.g11=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); sh.uniforms.uSunB=G11.uSunB; sh.uniforms.uBack=G11.uBack;
    sh.vertexShader='varying vec3 vCW; varying vec3 vCN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vCW=(modelMatrix*vec4(transformed,1.0)).xyz; vCN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader=G11_CANOPY_GLSL+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      { vec3 v=normalize(cameraPosition-vCW); float rim=1.0-abs(dot(normalize(vCN),v)); vec3 cw=mod(vCW,2048.0); float cl=g11n(cw*1.7)*0.6+g11n(cw*4.3)*0.4;
        if(cl<rim*0.85-0.08) discard; diffuseColor.rgb*=0.62+0.5*cl; diffuseColor.rgb*=mix(0.7,1.06,clamp(vCN.y*0.5+0.5,0.0,1.0)); }`)
      .replace('#include <opaque_fragment>',`{ vec3 v=normalize(cameraPosition-vCW); float bk=pow(max(dot(-v,normalize(uSunB)),0.0),4.0); outgoingLight+=diffuseColor.rgb*uBack*bk*0.55; }
      #include <opaque_fragment>`); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g11'; m.needsUpdate=true; }
// ---- the cottonwoods ----
function g11Textures(){ const bark=ctex(256,512,(g,w,h)=>{ g.fillStyle='#8a8478'; g.fillRect(0,0,w,h); const r=mulberry32(41); for(let i=0;i<70;i++){ let x=r()*w; g.strokeStyle=`rgba(40,36,30,${0.4+r()*0.4})`; g.lineWidth=2+r()*5; g.beginPath(); g.moveTo(x,0); for(let y=0;y<=h;y+=24){ x+=(r()-0.5)*14; g.lineTo(x,y); } g.stroke(); }
    for(let i=0;i<3000;i++){ g.fillStyle=`rgba(${r()<0.5?60:170},${r()<0.5?56:160},${r()<0.5?48:146},${0.1+r()*0.15})`; g.fillRect(r()*w,r()*h,2,2+r()*6); } });
  const leaf=ctex(256,256,(g,w,h)=>{ g.clearRect(0,0,w,h); const r=mulberry32(97); for(let i=0;i<150;i++){ const x=w*0.1+r()*w*0.8, y=h*0.08+r()*h*0.84; if(Math.hypot(x-w/2,y-h/2)>w*0.46) continue; const s=7+r()*9, a=r()*6.28; const c=150+r()*90|0;
      g.save(); g.translate(x,y); g.rotate(a); g.fillStyle=`rgb(${c},${c},${c})`; g.beginPath(); g.moveTo(0,-s); g.quadraticCurveTo(s*0.95,-s*0.2,0,s*0.85); g.quadraticCurveTo(-s*0.95,-s*0.2,0,-s); g.fill(); g.strokeStyle='rgba(60,60,60,.5)'; g.lineWidth=0.8; g.beginPath(); g.moveTo(0,-s*0.9); g.lineTo(0,s*0.8); g.stroke(); g.restore(); } });
  return {bark,leaf}; }
function g11Tree(x,z,s,rnd,trunks,cards){ const y=terrainH(x,z); const H=(3.8+rnd()*1.8)*s, R0=(0.42+rnd()*0.25)*s; const lean=(rnd()-0.5)*0.12;
  const C=(r0,r1,h,px,py,pz,rx,ry,rz)=>{ const g=new THREE.CylinderGeometry(r1,r0,h,9,1); g.translate(0,h/2,0); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(px,py,pz),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(1,1,1))); trunks.push(g); };
  C(R0*1.35,R0,H,x,y-0.2,z,lean,0,lean*0.5); // the trunk, flared at the foot
  const top=new THREE.Vector3(x+Math.sin(lean*0.5)*H*0.2,y+H-0.4,z+Math.sin(lean)*H*0.2);
  const limbs=3+((rnd()*3)|0); for(let i=0;i<limbs;i++){ const ay=i/limbs*PI*2+rnd()*0.8, tilt=0.55+rnd()*0.4, L=(4.5+rnd()*3.2)*s, r0=R0*(0.55+rnd()*0.15);
    C(r0,r0*0.45,L,top.x,top.y,top.z,tilt,ay,0); const dir=new THREE.Vector3(0,1,0).applyEuler(new THREE.Euler(tilt,ay,0,'YXZ')); const end=top.clone().addScaledVector(dir,L);
    for(let j=0;j<3;j++){ const ay2=ay+(rnd()-0.5)*1.6, t2=0.3+rnd()*0.7, L2=(2+rnd()*2.4)*s, st=top.clone().addScaledVector(dir,L*(0.45+j*0.22));
      C(r0*0.4,r0*0.12,L2,st.x,st.y,st.z,t2,ay2,0); const d2=new THREE.Vector3(0,1,0).applyEuler(new THREE.Euler(t2,ay2,0,'YXZ')); const e2=st.clone().addScaledVector(d2,L2); cards.push([e2,1.0*s]); }
    cards.push([end,1.25*s]); }
  // crown fill between the limb ends
  for(let k=0;k<14;k++){ const a=rnd()*PI*2, rr=(2+rnd()*4.5)*s; cards.push([new THREE.Vector3(top.x+Math.cos(a)*rr,top.y+(2.5+rnd()*4.5)*s,top.z+Math.sin(a)*rr),1.1*s]); }
  G11.trees.push({x,z,s}); }
function g11Build(){ g11Canopy(M.leaf); g11Canopy(M.leaf2); const tx=g11Textures();
  G11.barkMat=new THREE.MeshStandardMaterial({map:tx.bark,bumpMap:tx.bark,bumpScale:1.4,color:0xb8b2a6,roughness:0.95}); tx.bark.repeat.set(2,3); MATS.push(G11.barkMat);
  G11.leafMat=new THREE.MeshStandardMaterial({map:tx.leaf,alphaTest:0.5,side:THREE.DoubleSide,color:0x86a04a,roughness:0.8});
  G11.leafMat.onBeforeCompile=sh=>{ sh.uniforms.uT=G11.uT; sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n { vec4 ip=instanceMatrix*vec4(0.0,0.0,0.0,1.0); float ph=dot(ip.xyz,vec3(1.3,0.7,1.1)); transformed.x+=sin(uT*7.0+ph+position.y*3.0)*0.035; transformed.y+=sin(uT*9.0+ph*1.7)*0.025; }'); };
  const rnd=mulberry32(71844); const trunks=[], cards=[]; const spots=[];
  for(let x=-430;x<430;x+=11+rnd()*16){ if(Math.abs(x-8)<10||Math.abs(x+145)<14) continue; if(CREEK_TREES.some(t=>Math.abs(t[0]-x)<9)) continue; const side=rnd()<0.5?CREEK.z0-2.5-rnd()*3:CREEK.z1+2.5+rnd()*3; if(rnd()<0.62) spots.push([x,side,0.9+rnd()*0.55]); }
  if(typeof __C.riverZ==='function'&&typeof __C.RANGE!=='undefined') for(let i=0;i<14;i++){ const x=__C.RANGE.x0+60+rnd()*(__C.RANGE.x1-__C.RANGE.x0-120); spots.push([x,__C.riverZ(x)+(rnd()<0.5?-1:1)*(13+rnd()*4),0.85+rnd()*0.45]); }
  for(const [x,z,s] of spots){ if(__C.inBuilding(x,z)) continue; g11Tree(x,z,s,rnd,trunks,cards); }
  if(trunks.length){ const tg=mergeGeometries(trunks,false); trunks.forEach(g=>g.dispose()); const tm=new THREE.Mesh(tg,G11.barkMat); tm.castShadow=true; tm.receiveShadow=true; scene.add(tm); G11.trunks=tm; for(const t of G11.trees) col(t.x-0.5,t.z-0.5,t.x+0.5,t.z+0.5); }
  const per=9, N=cards.length*per; const pg=new THREE.PlaneGeometry(1.7,1.7); const im=new THREE.InstancedMesh(pg,G11.leafMat,N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); let k=0;
  for(const [p,s] of cards) for(let j=0;j<per;j++){ const o=new THREE.Vector3((rnd()-0.5)*2.6*s,(rnd()-0.4)*1.8*s,(rnd()-0.5)*2.6*s).add(p); q.setFromEuler(new THREE.Euler(rnd()*6.3,rnd()*6.3,rnd()*6.3)); const sc=(0.8+rnd()*0.6)*s; m.compose(o,q,new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k,m); c.setRGB(0.85+rnd()*0.3,0.85+rnd()*0.3,0.8+rnd()*0.3); im.setColorAt(k,c); k++; }
  im.count=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G11.cards=im; }
const _g11c=new THREE.Color(), _g11y=new THREE.Color(0xd8b830), _g11v=new THREE.Vector3();
function g11Tick(dt){ G11.uT.value+=dt; _g11v.copy(sun.position).sub(sun.target.position).normalize(); G11.uSunB.value.copy(_g11v); G11.uBack.value.copy(sun.color).multiplyScalar(Math.min(1.2,sun.intensity*0.45));
  if(!G11.cards) return; const d=__C.seasDoy(); // leaves: out April 25 to May 15, yellow from October 5, gone by November 5
  let cover=d<115?0:d<135?(d-115)/20:d<278?1:d<309?1-(d-278)/31:0; const yel=clamp((d-272)/14,0,1)*(d<315?1:0);
  const L=seasLeaf?seasLeaf():null; _g11c.copy(L&&L.col?L.col:new THREE.Color(0x86a04a)); if(d>=115&&d<140) _g11c.lerp(new THREE.Color(0xa8c860),0.6); _g11c.lerp(_g11y,yel);
  G11.leafMat.color.copy(_g11c); G11.cards.visible=cover>0.02; G11.leafMat.alphaTest=lerp(0.92,0.5,cover); }
gfxPass('trees','Leafy canopies and plains cottonwoods',g11Build,g11Tick,1);
GFXX.trees=G11;

/* ---- Pass 12, weather you can see: wood, shingle and tin darken and shine as rain wets them and dry over the
   following hours; rain slants with the wind and splashes on the ground; a forked bolt stands for a moment in the
   distance with each flash; snow lies on roofs, awnings and anything flat above head height in proportion to the
   winter's ground cover; people's breath and your own show in the cold; and on calm, clear mornings in spring and fall a
   low fog lies in the hollows and burns off by about nine. ---- */
const G12={wet:0,mats:[],snowMats:[],uSnow:{value:0},splash:null,bolt:null,boltT:0,lastFlash:0,fog:null,fogK:0,breathT:0,playerBreath:0};
function g12Build(){
  // wet: the outdoor surfaces that take rain
  for(const m of [M.weather,M.weather2,M.shingle,M.tin,M.boardwalk,M.stone,M.brick,M.white,M.red,M.green,M.ochre,M.blue,M.tan,M.sage,M.rose,M.canvas,M.canvasD,M.trim,M.trimG,M.trimR,M.trimB]){ if(!m||!m.isMeshStandardMaterial) continue; G12.mats.push({m,r:m.roughness,c:m.color.clone()}); }
  // snow on up-facing surfaces above head height
  for(const {m} of G12.mats){ if(m===M.boardwalk) continue; const prev=m.onBeforeCompile; m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); sh.uniforms.uSnow=G12.uSnow;
      sh.vertexShader='varying vec3 vSW; varying vec3 vSN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSW=(modelMatrix*vec4(transformed,1.0)).xyz; vSN=normalize(mat3(modelMatrix)*objectNormal);');
      sh.fragmentShader='uniform float uSnow; varying vec3 vSW; varying vec3 vSN;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        { float up=smoothstep(0.35,0.75,vSN.y); float hgt=smoothstep(2.4,2.9,vSW.y-terrainY(vSW)); float n=fract(sin(dot(floor(vSW.xz*6.0),vec2(12.9898,78.233)))*43758.5453);
          float s=up*hgt*smoothstep(0.0,1.0,uSnow*1.4-n*0.35); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.93,0.95,0.98),s); }`).replace('void main() {','float terrainY(vec3 p){ return 0.0; }\nvoid main() {'); };
    const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g12'; m.needsUpdate=true; G12.snowMats.push(m); }
  // splashes
  const N=600, pos=new Float32Array(N*3), age=new Float32Array(N).fill(9); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('age',new THREE.BufferAttribute(age,1));
  const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:innerHeight*renderer.getPixelRatio()*0.5}},vertexShader:'attribute float age; uniform float uPx; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float k=clamp(age/0.28,0.0,1.0); vA=(1.0-k)*0.55; gl_PointSize=(0.05+k*0.14)*uPx/max(-mv.z,0.2); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float r=length(q); float a=smoothstep(0.5,0.35,r)*smoothstep(0.15,0.35,r)*vA; if(a<0.01) discard; gl_FragColor=vec4(0.85,0.88,0.92,a); }'});
  const sp=new THREE.Points(g,sm); sp.frustumCulled=false; sp.userData.noAO=true; scene.add(sp); G12.splash={sp,pos,age,i:0,N,acc:0};
  // a lightning bolt
  const bg=new THREE.BufferGeometry(); bg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(64*3),3)); G12.bolt=new THREE.LineSegments(bg,new THREE.LineBasicMaterial({color:0xe8ecff,transparent:true,opacity:0,fog:false,depthWrite:false,blending:THREE.AdditiveBlending})); G12.bolt.frustumCulled=false; scene.add(G12.bolt);
  // ground fog: three soft layers that follow you
  const ft=ctex(256,256,(g2,w,h)=>{ g2.clearRect(0,0,w,h); const r=mulberry32(19); for(let i=0;i<90;i++){ const x=r()*w, y=r()*h, rr=20+r()*50; const gr=g2.createRadialGradient(x,y,0,x,y,rr); gr.addColorStop(0,'rgba(255,255,255,0.35)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g2.fillStyle=gr; g2.fillRect(0,0,w,h); } }); ft.repeat.set(6,6);
  const fogG=new THREE.Group(); for(const [y,o] of [[0.35,1],[0.9,0.8],[1.7,0.45]]){ const fm=new THREE.MeshBasicMaterial({map:ft,transparent:true,opacity:0,depthWrite:false,fog:true,color:0xe8eef2}); fm.userData.o=o; const pl=new THREE.Mesh(new THREE.CircleGeometry(160,40),fm); pl.rotation.x=-PI/2; pl.position.y=y; pl.userData.noAO=true; pl.renderOrder=2; fogG.add(pl); }
  fogG.visible=false; scene.add(fogG); G12.fog=fogG; }
const _g12v=new THREE.Vector3(), _g12d=new THREE.Color(0.62,0.6,0.58);
function g12Tick(dt){ const ts=Math.max(1,(SPEEDS[__C.speedIdx]||1)); const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const inB=GL3.inB;
  // wetting and drying: soaked in about ten game minutes of hard rain, dry in a few hours of sun
  const gdt=dt*ts/60; if(rain>0.15) G12.wet=Math.min(1,G12.wet+gdt*rain*0.1); else G12.wet=Math.max(0,G12.wet-gdt*(0.004+0.008*(1-__C.nightF)));
  for(const e of G12.mats){ e.m.roughness=lerp(e.r,0.22,G12.wet*0.85); e.m.color.copy(e.c).lerp(_g12d.copy(e.c).multiplyScalar(0.62),G12.wet); }
  G12.uSnow.value=typeof WINTER!=='undefined'?clamp(WINTER.cover*1.2,0,1):0;
  // rain slant and splashes
  if(WEATHER.rain&&WEATHER.rain.visible){ const a=WEATHER.rain.geometry.attributes.position.array; const sx=GW.x*GW.speed*0.9, sz=GW.z*GW.speed*0.9; for(let i=0;i<a.length;i+=6){ a[i]-=sx*0.5; a[i+2]-=sz*0.5; a[i+3]+=sx*0.5; a[i+5]+=sz*0.5; } WEATHER.rain.geometry.attributes.position.needsUpdate=true; }
  const S=G12.splash; if(S){ if(rain>0.2&&!inB){ S.acc+=dt*rain*260; const p=player.pos; while(S.acc>1){ S.acc--; const i=S.i=(S.i+1)%S.N; const x=p.x+(Math.random()-0.5)*26, z=p.z+(Math.random()-0.5)*26; S.pos[i*3]=x; S.pos[i*3+1]=Math.max(terrainH(x,z),__C.inBuilding(x,z)?-99:0)+0.03; S.pos[i*3+2]=z; S.age[i]=0; } }
    for(let i=0;i<S.N;i++) if(S.age[i]<1) S.age[i]+=dt; S.sp.geometry.attributes.position.needsUpdate=true; S.sp.geometry.attributes.age.needsUpdate=true; }
  // lightning: a bolt with each flash
  if(WEATHER.flash>0.1&&G12.lastFlash<=0.1&&!inB){ const a=Math.random()*PI*2, d=350+Math.random()*700; const bx=camera.position.x+Math.cos(a)*d, bz=camera.position.z+Math.sin(a)*d; const arr=G12.bolt.geometry.attributes.position.array; let x=bx, y=420, z=bz, k=0;
    for(let s=0;s<32&&k<arr.length-5;s++){ const nx=x+(Math.random()-0.5)*40, ny=y-12-Math.random()*16, nz=z+(Math.random()-0.5)*40; arr[k++]=x; arr[k++]=y; arr[k++]=z; arr[k++]=nx; arr[k++]=Math.max(ny,0); arr[k++]=nz; x=nx; y=ny; z=nz; if(y<=0) break; } for(;k<arr.length;k++) arr[k]=arr[k%6]; G12.bolt.geometry.attributes.position.needsUpdate=true; G12.boltT=0.22; }
  G12.lastFlash=WEATHER.flash; if(G12.boltT>0){ G12.boltT-=dt; G12.bolt.material.opacity=(G12.boltT>0.12||Math.random()<0.5)?1:0.2; } else G12.bolt.material.opacity=0;
  // breath: the player's own, and the people near you
  const cold=gfxCold(); if(cold>0.5&&!inB){ G12.playerBreath-=dt; if(G12.playerBreath<0){ G12.playerBreath=(__C.PLAYER_SPEED>3?1.6:3.4)+Math.random(); camera.getWorldDirection(_g12v); gvapPuff(camera.position.x+_g12v.x*0.32,camera.position.y-0.12,camera.position.z+_g12v.z*0.32,_g12v.x*0.6,_g12v.z*0.6,0.22,4); }
    G12.breathT-=dt; if(G12.breathT<0){ G12.breathT=0.35; for(const n of GM6.near){ if(Math.random()>0.12||!n.f||!n.f.head) continue; n.f.head.updateWorldMatrix(true,false); _g12v.set(0,0.09,0.13).applyMatrix4(n.f.head.matrixWorld); const fy=n.g.rotation.y; gvapPuff(_g12v.x,_g12v.y,_g12v.z,Math.sin(fy)*0.4,Math.cos(fy)*0.4,0.18,3); } } }
  // morning fog in the hollows: calm, clear, spring or fall, sunrise to about nine
  const h=curHour(), md=__C.seasMD(); const fogDay=(md>=320&&md<=531)||(md>=901&&md<=1115); const calm=GW.speed<0.45&&rain<0.1&&GSKY.cov<0.5; const want=G12.forceFog?1:fogDay&&calm&&h>4.5&&h<9.5&&(gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='river')?clamp((9.5-h)/2,0,1)*clamp((h-4.5)/0.7,0,1):0;
  G12.fogK+=(want-G12.fogK)*Math.min(1,dt*0.5); const F=G12.fog; F.visible=G12.fogK>0.01&&!inB; if(F.visible){ F.position.set(player.pos.x,terrainH(player.pos.x,player.pos.z),player.pos.z); F.children.forEach((pl,i)=>{ pl.material.opacity=G12.fogK*0.55*pl.material.userData.o; pl.material.map.offset.x+=dt*0.004*(i+1); pl.material.color.setScalar(lerp(0.45,1,1-__C.nightF)); }); } }
gfxPass('weather','Wet sheen, rain slant and splashes, lightning, roof snow, breath, morning fog',g12Build,g12Tick,1);
GFXX.weather=G12;
GFXX.setRain=k=>{ WEATHER.target=k; WEATHER.k=k; }; GFXX.setWet=k=>{ G12.wet=k; };

/* ---- Pass 13, night streets: lamplight from a lit window falls in a warm patch on the boardwalk and a fainter one on
   the street beyond, lit and dimmed with the window itself (33g decides which windows are lit, by who is home); coal-oil
   flames flicker, so the glow does too; and on June and July nights fireflies rise from the grass along the creek and
   across the prairie (Photinus fireflies flash at dusk on the central plains in early summer). ---- */
const G13={pools:[],ff:null,ffK:0};
function g13FloorAt(x,z,dflt){ let h=null; for(const f of FLOORS){ if(f.up) continue; if(x>=f.x0&&x<=f.x1&&z>=f.z0&&z<=f.z1&&f.h<1.2) h=Math.max(h??-1,f.h); } return h??dflt; }
function g13Build(){ if(typeof ATM==='undefined'||!ATM.glows) return;
  const tex=ctex(128,128,(g,w,h)=>{ const gr=g.createRadialGradient(w/2,h*0.25,2,w/2,h*0.4,w*0.55); gr.addColorStop(0,'rgba(255,190,110,0.9)'); gr.addColorStop(0.5,'rgba(255,170,90,0.35)'); gr.addColorStop(1,'rgba(255,150,70,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); });
  for(const G of ATM.glows){ const b=G.b; if(!b||!b.M||!(b.win&&b.win.length)) continue; const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}); const meshes=[];
    for(const o of b.win){ const cx=(o[0]+o[1])/2, ww=Math.max(1.2,(o[1]-o[0])*1.4);
      for(const [d,len,y,k] of [[-1.25,2.4,F+0.03,1],[-4.2,3.6,0.035,0.45]]){ const pl=new THREE.Mesh(new THREE.PlaneGeometry(ww*(k<1?1.5:1),len),mat); pl.rotation.x=-PI/2; const P=new THREE.Vector3(cx,0,d-len*0.15).applyMatrix4(b.M); pl.position.set(P.x,(k<1?y:g13FloorAt(P.x,P.z,0.3)+0.025),P.z); const q=new THREE.Quaternion().setFromRotationMatrix(b.M); pl.quaternion.premultiply(q); pl.userData.k=k; pl.userData.noAO=true; pl.renderOrder=1; pl.visible=false; scene.add(pl); meshes.push(pl); } }
    G13.pools.push({G,mat,meshes,ph:Math.random()*6}); }
  // fireflies
  const N=260, pos=new Float32Array(N*3), ph=new Float32Array(N); const r=mulberry32(612); for(let i=0;i<N;i++){ pos[i*3]=(r()-0.5)*80; pos[i*3+1]=0.3+r()*1.8; pos[i*3+2]=(r()-0.5)*80; ph[i]=r()*30; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ vec3 p=position; p.x+=sin(uT*0.31+ph)*1.6; p.y+=sin(uT*0.47+ph*1.3)*0.4; p.z+=cos(uT*0.27+ph*0.7)*1.6; float c=mod(uT+ph,5.0+fract(ph)*3.0); vA=uK*smoothstep(0.0,0.15,c)*smoothstep(0.8,0.35,c); vec4 mv=modelViewMatrix*vec4(p,1.0); gl_PointSize=3.0*uPx*clamp(8.0/max(-mv.z,0.5),0.6,2.5); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.01) discard; gl_FragColor=vec4(vec3(0.85,1.0,0.35)*a,1.0); }'});
  G13.ff=new THREE.Points(g,m); G13.ff.frustumCulled=false; G13.ff.userData.noAO=true; G13.ff.visible=false; scene.add(G13.ff); }
function g13Tick(dt){ const t=GFX.t; const c=camera.position;
  for(const P of G13.pools){ const o=P.G.gm.opacity; const fl=0.92+0.05*Math.sin(t*7.3+P.ph)+0.03*Math.sin(t*17.1+P.ph*2); P.G.gm.opacity=o*fl; const v=o>0.03&&__C.nightF>0.25; const near=P.meshes.length&&P.meshes[0].position.distanceToSquared(c)<14400;
    P.mat.opacity=o*fl*0.55*clamp(__C.nightF*1.4-0.3,0,1); for(const pl of P.meshes) pl.visible=v&&near; }
  // fireflies: June 1 to July 31, from 20:30 to 23:30, calm and dry, out in the grass
  const md=__C.seasMD(), h=curHour(); const want=(md>=601&&md<=731)&&h>20.4&&h<23.5&&GW.speed<0.8&&(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&!GL3.inB&&(gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='river')?1:0;
  G13.ffK+=(want-G13.ffK)*Math.min(1,dt*0.4); const F=G13.ff; if(!F) return; F.visible=G13.ffK>0.02; if(F.visible){ F.position.set(Math.round(player.pos.x/40)*40,terrainH(player.pos.x,player.pos.z),Math.round(player.pos.z/40)*40); F.material.uniforms.uT.value=t; F.material.uniforms.uK.value=G13.ffK; } }
gfxPass('nightstreets','Lamplight on the boardwalk, flicker, fireflies',g13Build,g13Tick,1);
GFXX.night13=G13;

/* ---- Pass 14, wind and dust: the flag stands out downwind as hard as the day's wind blows it and hangs limp in a calm;
   chimney smoke leans away with the wind instead of always drifting east; on dry days horses, cattle and riders raise
   dust from the road; and on hot, still summer afternoons a dust devil wanders across the open prairie. ---- */
const G14={dust:null,devil:null,devilT:0,flagPivot:null};
function g14Pool(N,col,life,grow,alpha){ const pos=new Float32Array(N*3), age=new Float32Array(N).fill(99), sz=new Float32Array(N); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('age',new THREE.BufferAttribute(age,1)); g.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uL:{value:life},uG:{value:grow},uA:{value:alpha},uC:{value:new THREE.Color(col)},uDay:{value:1}},
    vertexShader:'attribute float age; attribute float sz; uniform float uPx; uniform float uL; uniform float uG; uniform float uA; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float k=clamp(age/uL,0.0,1.0); vA=(1.0-k)*smoothstep(0.0,0.08,k)*uA; gl_PointSize=sz*(0.5+k*uG)*uPx/max(-mv.z,0.2); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform vec3 uC; uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.05,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(uC*mix(0.2,1.0,uDay),a); }'});
  const p=new THREE.Points(g,m); p.frustumCulled=false; p.userData.noAO=true; p.renderOrder=3; scene.add(p); return {p,pos,age,sz,vel:new Float32Array(N*3),i:0,N,life}; }
function g14Emit(P,x,y,z,vx,vy,vz,s,n){ for(let k=0;k<n;k++){ const i=P.i=(P.i+1)%P.N; P.pos[i*3]=x+(Math.random()-0.5)*0.4; P.pos[i*3+1]=y+Math.random()*0.15; P.pos[i*3+2]=z+(Math.random()-0.5)*0.4; P.age[i]=0; P.sz[i]=s*(0.7+Math.random()*0.6); P.vel[i*3]=vx+(Math.random()-0.5)*0.5; P.vel[i*3+1]=vy+Math.random()*0.3; P.vel[i*3+2]=vz+(Math.random()-0.5)*0.5; } }
function g14Step(P,dt,drag=1.2){ for(let i=0;i<P.N;i++){ if(P.age[i]>P.life) continue; P.age[i]+=dt; const d=Math.max(0,1-dt*drag); P.vel[i*3]=P.vel[i*3]*d+GW.x*GW.speed*dt*1.5; P.vel[i*3+2]=P.vel[i*3+2]*d+GW.z*GW.speed*dt*1.5; P.vel[i*3+1]*=d; for(let a=0;a<3;a++) P.pos[i*3+a]+=P.vel[i*3+a]*dt; }
  const A=P.p.geometry.attributes; A.position.needsUpdate=true; A.age.needsUpdate=true; A.sz.needsUpdate=true; P.p.material.uniforms.uDay.value=1-__C.nightF*0.85; }
function g14Build(){ G14.dust=g14Pool(700,0xb8a07a,2.6,3.2,0.22);
  const N=380, pos=new Float32Array(N*3), ph=new Float32Array(N); for(let i=0;i<N;i++){ ph[i]=Math.random(); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uDay:{value:1}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ float h=fract(ph+uT*0.07)*22.0; float r=0.6+h*0.22+sin(ph*40.0)*0.4; float a=ph*60.0+uT*(3.2-h*0.06); vec3 p=vec3(cos(a)*r,h,sin(a)*r); vec4 mv=modelViewMatrix*vec4(p,1.0); vA=uK*(1.0-h/22.0)*0.32*smoothstep(0.0,1.5,h); gl_PointSize=(1.2+h*0.12)*uPx/max(-mv.z,1.0); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(vec3(0.74,0.64,0.48)*uDay,a); }'});
  G14.devil=new THREE.Points(g,m); G14.devil.frustumCulled=false; G14.devil.visible=false; G14.devil.userData.noAO=true; scene.add(G14.devil);
  // the flag turns on its pole
  if(typeof __C.FLAG!=='undefined'&&__C.FLAG&&__C.FLAG.mesh&&__C.FLAG.mesh.parent){ const fm=__C.FLAG.mesh; fm.updateMatrixWorld(); const piv=new THREE.Group(); fm.localToWorld(piv.position.set(-0.95,0,0)); fm.parent.add(piv); piv.attach(fm); G14.flagPivot=piv; const q=new THREE.Quaternion(); fm.getWorldQuaternion(q); const v=new THREE.Vector3(1,0,0).applyQuaternion(q); G14.flagA0=Math.atan2(-v.z,v.x); } }
function g14Tick(dt){ const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const dry=rain<0.1&&G12.wet<0.25&&(typeof WINTER==='undefined'||WINTER.cover<0.08)&&(typeof ATM==='undefined'||ATM.mud<0.3);
  // flag
  if(G14.flagPivot&&__C.FLAG.mesh.position.distanceTo(player.pos)<200){ const want=Math.atan2(-GW.z,GW.x)-(G14.flagA0||0); let d=want-G14.flagPivot.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); G14.flagPivot.rotation.y+=d*Math.min(1,dt*0.8);
    const a=__C.FLAG.mesh.geometry.attributes.position, b=__C.FLAG.base, w=clamp(GW.speed*(0.6+0.5*GW.gust),0.08,1.3); for(let i=0;i<a.count;i++){ const x=b[i*3]+0.95; a.array[i*3+2]*=0.3+w*0.9; a.array[i*3+1]=b[i*3+1]-x*x*(0.03+0.12*(1-clamp(w,0,1))); a.array[i*3]=b[i*3]-x*(1-clamp(w*1.2,0.35,1))*0.25; } a.needsUpdate=true; __C.FLAG.mesh.geometry.computeVertexNormals(); }
  // chimney smoke leans with the wind (the old drift is a fixed half metre a second east)
  if(typeof PUFFS!=='undefined') for(const s of PUFFS){ if(!s.visible) continue; s.position.x+=dt*(GW.x*GW.speed*1.8-0.5); s.position.z+=dt*GW.z*GW.speed*1.8; }
  // dust from hooves and riders
  const P=G14.dust; if(dry&&!GL3.inB){ G14.acc=(G14.acc||0)+dt; if(G14.acc>0.12){ G14.acc=0; const c=camera.position;
      for(const n of GM6.near){ if(n.mounted&&n.state==='walk'&&Math.random()<0.7){ const q=n.g.position; g14Emit(P,q.x,q.y+0.05,q.z,0,0.25,0,0.9,2); } }
      if(typeof HORSE!=='undefined'&&HORSE.mounted&&Math.abs(HORSE.v||0)>1.5){ const q=player.pos; g14Emit(P,q.x-Math.sin(player.yaw)*-1.2,terrainH(q.x,q.z)+0.05,q.z-Math.cos(player.yaw)*-1.2,0,0.3,0,1.0+Math.abs(HORSE.v)*0.05,3); }
      for(const a of (typeof ANIMALS!=='undefined'?ANIMALS:[])){ if(!a.g.visible||!a._ga||!a._moving) continue; if(a.g.position.distanceToSquared(c)>3600||Math.random()>0.5) continue; const q=a.g.position; g14Emit(P,q.x,q.y+0.05,q.z,0,0.2,0,1.1,2); } } }
  g14Step(P,dt);
  // a dust devil: June to September, noon to five, dry, clear and light wind, on the open prairie
  const md=__C.seasMD(), h=curHour(); const ok=dry&&md>=601&&md<=930&&h>12&&h<17&&GW.speed>0.2&&GW.speed<0.7&&GSKY.cov<0.4&&!GL3.inB&&['tall','mixed','short','plains'].includes(gfxCountry());
  const D=G14.devil; if(!D) return; if(!D.userData.on&&ok&&Math.random()<dt*0.004){ const a=Math.random()*PI*2, r=70+Math.random()*160; D.userData={on:true,t:0,life:40+Math.random()*50,x:player.pos.x+Math.cos(a)*r,z:player.pos.z+Math.sin(a)*r}; }
  if(D.userData.on){ const U=D.userData; U.t+=dt; U.x+=GW.x*GW.speed*2.2*dt; U.z+=GW.z*GW.speed*2.2*dt; const k=clamp(U.t/4,0,1)*clamp((U.life-U.t)/6,0,1); D.visible=k>0.01; D.position.set(U.x,terrainH(U.x,U.z),U.z); D.material.uniforms.uT.value+=dt; D.material.uniforms.uK.value=k; D.material.uniforms.uDay.value=1-__C.nightF;
    if(Math.random()<dt*6) g14Emit(P,U.x,D.position.y,U.z,(Math.random()-0.5)*2,0.6,(Math.random()-0.5)*2,2.2,2); if(U.t>U.life||!ok&&U.t>8&&k<0.05) U.on=false; } else D.visible=false; }
// mark moving animals for the dust (set inside the animal animator)
{ const _aa=__C.animAnimal; __C.animAnimal=function(a,dt,moving){ a._moving=!!moving; return _aa(a,dt,moving); }; }
gfxPass('wind','Flag and smoke in the wind, hoof dust, dust devils',g14Build,g14Tick,1);
GFXX.wind=G14;

/* ---- Pass 15, wildlife where there was none (the Saline range keeps its own antelope, wolves, prairie dogs and hawk):
   black-tailed jackrabbits that sit tight and then bolt in long zigzag bounds; western meadowlarks that flush from the
   grass, fly low and drop back in; a red-tailed hawk soaring over the prairie, and turkey vultures from April to
   October; a coyote trotting the ridges at dawn and dusk; a prairie dog town on the flat west of Hays City, its
   people sitting up on their mounds and diving in when you come near (towns "extending from two to three miles" are
   in the Kansas accounts; KHQ 1945); and pronghorn grazing far out on the Colorado and Wyoming plains. ---- */
const G15={rabbits:[],larks:[],birds:[],coy:null,pd:[],ant:[],antPlace:null};
function g15Mk(parts){ const m=GV.mesh(parts); m.userData.noAO=true; scene.add(m); return m; }
function g15Rabbit(){ const P=[], c=0xa89a80, d=0x6a604e; GV.add(P,'sph',c,0,0.17,0,0.09,0.1,0.17); GV.add(P,'sph',c,0,0.24,0.15,0.06,0.06,0.075); for(const s of [-1,1]){ GV.add(P,'sph',c,s*0.025,0.36,0.11,0.016,0.09,0.03,-0.3,0,s*0.12); GV.add(P,'sph',0x1a1612,s*0.03,0.44,0.09,0.012,0.022,0.02); GV.add(P,'sph',d,s*0.07,0.1,-0.06,0.035,0.08,0.09); }
  GV.add(P,'sph',0xf0ece0,0,0.17,-0.17,0.04,0.04,0.03); return g15Mk(P); }
function g15Lark(){ const P=[]; GV.add(P,'sph',0x8a7a5a,0,0,0,0.05,0.05,0.09); GV.add(P,'sph',0xe8c830,0,-0.01,0.04,0.042,0.04,0.05); GV.add(P,'box',0x1a1612,0,0.01,0.075,0.05,0.015,0.01); GV.add(P,'sph',0x8a7a5a,0,0.04,0.085,0.032,0.03,0.035); GV.add(P,'cone',0x5a5040,0,0.04,0.13,0.008,0.03,0.008,PI/2,0,0); GV.add(P,'box',0x6a5a40,0,0.0,-0.11,0.04,0.008,0.07); return g15Mk(P); }
function g15Soarer(col,span){ const g=new THREE.Group(); const P=[]; GV.add(P,'sph',col,0,0,0,0.14,0.12,0.4); GV.add(P,'sph',col,0,0.02,0.36,0.08,0.08,0.1); for(const s of [-1,1]) GV.add(P,'box',col,s*span*0.27,0.02,0.02,span*0.54,0.025,0.42,0,0,s*0.12); GV.add(P,'box',col,0,0,-0.45,0.3,0.02,0.22); const m=GV.mesh(P); m.castShadow=false; g.add(m); g.userData.noAO=true; scene.add(g); return g; }
function g15Coyote(){ const P=[], c=0x9a8462, d=0x6a5a44; GV.add(P,'sph',c,0,0.5,0,0.16,0.17,0.42); GV.add(P,'sph',c,0,0.62,0.42,0.1,0.1,0.13); GV.add(P,'cone',c,0,0.6,0.57,0.05,0.14,0.05,PI/2,0,0); for(const s of [-1,1]) GV.add(P,'cone',d,s*0.05,0.74,0.42,0.03,0.08,0.02);
  for(const [x,z] of [[-0.09,0.28],[0.09,0.28],[-0.09,-0.28],[0.09,-0.28]]) GV.add(P,'cylL',d,x,0.24,z,0.025,0.48,0.025); GV.add(P,'sph',d,0,0.42,-0.5,0.06,0.06,0.22,0.6,0,0); return g15Mk(P); }
function g15Pronghorn(){ const P=[], c=0xc89a5a, w=0xf2ece0; GV.add(P,'sph',c,0,0.8,0,0.2,0.22,0.5); GV.add(P,'sph',w,0,0.72,0,0.18,0.15,0.42); GV.add(P,'sph',w,0,0.85,-0.45,0.16,0.18,0.08); GV.add(P,'cylL',c,0,1.05,0.42,0.06,0.4,0.07,-0.5,0,0); GV.add(P,'sph',c,0,1.25,0.56,0.07,0.08,0.13);
  for(const s of [-1,1]) GV.add(P,'cone',0x1a1612,s*0.04,1.4,0.52,0.015,0.16,0.015); for(const [x,z] of [[-0.11,0.32],[0.11,0.32],[-0.11,-0.32],[0.11,-0.32]]) GV.add(P,'cylL',c,x,0.35,z,0.025,0.7,0.025); return g15Mk(P); }
function g15Build(){ const rnd=mulberry32(3341);
  const kSpots=g8Spots((x,z)=>(z>-600&&z<-20||z>20&&z<400)&&Math.abs(x)<500); if(kSpots.length){ for(let i=0;i<9;i++){ const s=kSpots[(rnd()*kSpots.length)|0]; const m=g15Rabbit(); G15.rabbits.push({m,x:s[0],z:s[2],hx:s[0],hz:s[2],vx:0,vz:0,run:0,t:rnd()*9}); }
    for(let i=0;i<10;i++){ const s=kSpots[(rnd()*kSpots.length)|0]; const m=g15Lark(); G15.larks.push({m,x:s[0],z:s[2],fly:0,fx:0,fz:0,t:rnd()*9}); } }
  G15.birds.push({g:g15Soarer(0x5a3e28,1.25),kind:'hawk',a:0,r:60,y:70,cx:0,cz:-80,w:0.12}); G15.birds.push({g:g15Soarer(0x241e1a,1.75),kind:'vulture',a:2,r:85,y:95,cx:40,cz:150,w:0.09}); G15.birds.push({g:g15Soarer(0x241e1a,1.75),kind:'vulture',a:4,r:70,y:110,cx:60,cz:170,w:-0.1});
  G15.coy={m:g15Coyote(),on:false,t:0};
  // the prairie dog town west of Hays City
  const pc={x:-330,z:__C.HOZ+120}; const mats=new THREE.MeshStandardMaterial({color:0x9a8460,roughness:1}); const mg=new THREE.CylinderGeometry(0.22,0.6,0.22,10); mg.translate(0,0.1,0);
  const pdG=(()=>{ const P=[]; GV.add(P,'sph',0xa88a60,0,0.17,0,0.075,0.14,0.07); GV.add(P,'sph',0xa88a60,0,0.31,0.01,0.05,0.05,0.05); GV.add(P,'sph',0xd8c8a8,0,0.15,0.04,0.05,0.09,0.03); GV.add(P,'sph',0x2a2018,0,0.31,0.05,0.012,0.01,0.01); return mergeGeometries(P,false); })();
  const mounds=[], dogsM=new THREE.InstancedMesh(pdG,GV.material(),48);
  for(let i=0;i<48;i++){ const a=rnd()*PI*2, r=Math.sqrt(rnd())*55, x=pc.x+Math.cos(a)*r*1.4, z=pc.z+Math.sin(a)*r; if(__C.inBuilding(x,z)) continue; const y=terrainH(x,z); const mm=new THREE.Mesh(mg,mats); mm.position.set(x,y,z); mm.receiveShadow=true; mm.scale.setScalar(0.8+rnd()*0.5); scene.add(mm); mounds.push(mm); G15.pd.push({x,y:y+0.22,z,up:rnd(),t:rnd()*9,ry:rnd()*6}); }
  dogsM.count=G15.pd.length; dogsM.userData.noAO=true; dogsM.castShadow=true; scene.add(dogsM); G15.pdM=dogsM;
  for(let i=0;i<14;i++) G15.ant.push({m:g15Pronghorn(),ox:(rnd()-0.5)*30,oz:(rnd()-0.5)*22,t:rnd()*9,head:rnd()}); for(const a of G15.ant) a.m.visible=false; }
const _g15m=new THREE.Matrix4(), _g15q=new THREE.Quaternion(), _g15e=new THREE.Euler(), _g15s=new THREE.Vector3(), _g15p=new THREE.Vector3();
function g15Tick(dt){ const p=player.pos, w=GFX.place, ts=Math.min(4,Math.max(1,(SPEEDS[__C.speedIdx]||1)/20)); const day=1-__C.nightF, h=curHour(), md=__C.seasMD();
  const kansas=(w==='bluestem'||w==='breaks'||w==='fort');
  for(const r of G15.rabbits){ const d=Math.hypot(r.x-p.x,r.z-p.z); r.m.visible=kansas&&d<120; if(!r.m.visible) continue; r.t+=dt;
    if(r.run<=0&&d<(__C.PLAYER_SPEED>3?22:11)){ r.run=2.5+Math.random()*1.5; const a=Math.atan2(r.z-p.z,r.x-p.x)+(Math.random()-0.5)*0.8; r.vx=Math.cos(a)*11; r.vz=Math.sin(a)*11; }
    let hop=0; if(r.run>0){ r.run-=dt; if(Math.random()<dt*1.6){ const a=Math.atan2(r.vz,r.vx)+(Math.random()<0.5?-0.7:0.7); r.vx=Math.cos(a)*11; r.vz=Math.sin(a)*11; } const nx=r.x+r.vx*dt, nz=r.z+r.vz*dt; if(!__C.inBuilding(nx,nz)&&!(Math.abs(nz)<16&&Math.abs(nx)<130)){ r.x=nx; r.z=nz; } hop=Math.abs(Math.sin(r.t*9))*0.35; }
    else if(Math.hypot(r.x-r.hx,r.z-r.hz)>60&&d>60){ r.x=r.hx; r.z=r.hz; }
    r.m.position.set(r.x,terrainH(r.x,r.z)+hop,r.z); r.m.rotation.y=r.run>0?Math.atan2(r.vx,r.vz):Math.sin(r.t*0.2)*2; }
  for(const b of G15.larks){ const d=Math.hypot(b.x-p.x,b.z-p.z); b.m.visible=kansas&&d<70&&day>0.25; if(!b.m.visible) continue; b.t+=dt;
    if(b.fly<=0&&d<8){ b.fly=2.2; const a=Math.atan2(b.z-p.z,b.x-p.x)+(Math.random()-0.5); b.fx=Math.cos(a)*14; b.fz=Math.sin(a)*14; }
    let y=terrainH(b.x,b.z)+0.12; if(b.fly>0){ b.fly-=dt; b.x+=b.fx*dt; b.z+=b.fz*dt; y+=Math.sin((2.2-b.fly)/2.2*PI)*3+0.3; b.m.rotation.set(0,Math.atan2(b.fx,b.fz),0); b.m.scale.set(1.3+Math.sin(b.t*40)*0.5,1,1); } else { b.m.scale.set(1,1,1); b.m.rotation.y+=Math.sin(b.t*0.7)*dt; }
    b.m.position.set(b.x,y,b.z); }
  for(const b of G15.birds){ const vult=b.kind==='vulture'; const on=day>0.3&&(kansas||w==='hays'||w==='range'&&!vult)&&(!vult||(md>=401&&md<=1031)); b.g.visible=on; if(!on) continue; b.a+=b.w*dt; const ox=(w==='hays'||w==='range')?0:0, oz=(w==='hays')?__C.HOZ:(w==='range'?__C.HOZ+700:0);
    b.g.position.set(b.cx+Math.cos(b.a)*b.r,b.y+Math.sin(b.a*0.7)*6,oz+b.cz+Math.sin(b.a)*b.r); b.g.rotation.set(0,Math.atan2(-Math.sin(b.a)*b.w,Math.cos(b.a)*b.w),-Math.sign(b.w)*0.32); }
  // the coyote at dawn and dusk
  const C=G15.coy; const dusk=(h>5&&h<7.3)||(h>18&&h<20.5); if(!C.on&&dusk&&(w==='breaks'||w==='bluestem')&&Math.random()<dt*0.01){ const a=Math.random()*PI*2, r=90+Math.random()*50; C.on=true; C.t=0; C.x=p.x+Math.cos(a)*r; C.z=p.z+Math.sin(a)*r; C.dir=a+PI/2*(Math.random()<0.5?1:-1); C.pause=0; }
  if(C.on){ C.t+=dt; if(C.pause>0) C.pause-=dt; else { C.x+=Math.cos(C.dir)*2.4*dt; C.z+=Math.sin(C.dir)*2.4*dt; if(Math.random()<dt*0.08) C.pause=2+Math.random()*3; } const d=Math.hypot(C.x-p.x,C.z-p.z); if(d<35) C.dir=Math.atan2(C.z-p.z,C.x-p.x); if(C.t>70||d>220||__C.inBuilding(C.x,C.z)) C.on=false;
    C.m.visible=C.on; C.m.position.set(C.x,terrainH(C.x,C.z)+(C.pause>0?0:Math.abs(Math.sin(C.t*7))*0.04),C.z); C.m.rotation.y=C.pause>0?Math.atan2(p.x-C.x,p.z-C.z):Math.PI/2-C.dir; } else C.m.visible=false;
  // prairie dogs
  if(G15.pdM){ const near=w==='hays'&&Math.hypot(p.x+330,p.z-__C.HOZ-120)<200; G15.pdM.visible=near&&day>0.2; if(G15.pdM.visible){ G15.pd.forEach((d,i)=>{ d.t+=dt; const dist=Math.hypot(d.x-p.x,d.z-p.z); const want=dist<24?0:(Math.sin(d.t*0.21+i)>-0.3?1:0); d.up+=(want-d.up)*Math.min(1,dt*(want?1.5:7)); const yip=Math.max(0,Math.sin(d.t*0.37+i*3))>0.97?Math.sin(d.t*30)*0.06:0;
      _g15m.compose(_g15p.set(d.x,d.y-0.36*(1-d.up)+Math.max(0,yip),d.z),_g15q.setFromEuler(_g15e.set(0,d.ry+Math.sin(d.t*0.3)*0.6,0)),_g15s.set(1,clamp(d.up,0.01,1),1)); G15.pdM.setMatrixAt(i,_g15m); }); G15.pdM.instanceMatrix.needsUpdate=true; } }
  // pronghorn on the high plains
  const plains=['denver','cheyenne','road','ride','fort'].includes(w)&&typeof JOURNEY!=='undefined'&&JOURNEY.at; if(plains&&G15.antPlace!==w){ G15.antPlace=w; const a=Math.random()*PI*2, r=160+Math.random()*100; G15.antC={x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r,dir:Math.random()*6.3}; } if(!plains) G15.antPlace=null;
  for(const a of G15.ant){ a.m.visible=!!plains&&day>0.15; if(!a.m.visible) continue; a.t+=dt; const C2=G15.antC; C2.x+=Math.cos(C2.dir)*0.25*dt/9; C2.z+=Math.sin(C2.dir)*0.25*dt/9; const x=C2.x+a.ox, z=C2.z+a.oz; a.m.position.set(x,terrainH(x,z)>0?terrainH(x,z):0,z); a.m.rotation.y=C2.dir+Math.sin(a.t*0.1+a.head)*0.8; } }
gfxPass('wildlife','Jackrabbits, meadowlarks, hawk and vultures, coyote, prairie dog town, pronghorn',g15Build,g15Tick,1);
GFXX.wildlife=G15;

/* ---- Pass 16, Main Street underfoot and the paint on the fronts: Bluestem's street is cut by wheel ruts a few
   centimetres deep in two worn lanes, pitted with hoofprints between them, packed hard down the middle and loose at
   the edges, with grass hanging on along the boardwalks. The boardwalk planks wear pale where boots go and gather grime
   at the edges. Paint on the clapboard fronts fades toward the top where the sun hits hardest and peels in patches
   to the grey wood beneath (frontier paint, lead and oil on green lumber, rarely lasted a few summers). ---- */
const G16={};
const G16_N=`float g16h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float g16n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(g16h(i),g16h(i+vec2(1.0,0.0)),u.x),mix(g16h(i+vec2(0.0,1.0)),g16h(i+vec2(1.0,1.0)),u.x),u.y); }
`;
// ruts: two lanes each way, wheels 1.5 m apart, wandering a little along the street
function g16Rut(x,z){ let d=0; for(const lane of [-2.4,2.4]){ const c=lane+Math.sin(x*0.031+lane)*0.35+Math.sin(x*0.11)*0.08; for(const w of [-0.76,0.76]){ const e=Math.abs(z-(c+w)); d+=Math.exp(-e*e/0.018)*0.033; } } return d; }
function g16Patch(m,code,key,vary){ if(!m||m.userData[key]) return; m.userData[key]=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); sh.vertexShader='varying vec3 vPW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader=G16_N+'varying vec3 vPW;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+code); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|'+key; m.needsUpdate=true; }
function g16Build(){ const S=STREET.mesh; if(S){
    // relief: a finer street surface with the ruts pressed in
    const g=new THREE.PlaneGeometry(250,26,500,130); g.rotateX(-PI/2); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i); const edge=clamp((Math.abs(z)-11.5)/1.5,0,1); p.setY(i,-g16Rut(x,z)*(1-edge)+(g16n0(x*0.7,z*0.7)-0.5)*0.012); }
    g.computeVertexNormals(); const old=S.geometry; S.rotation.x=0; S.geometry=g; old.dispose();
    g16Patch(S.material,`{ vec2 p=vPW.xz; float lane=0.0; for(int i=0;i<2;i++){ float L=(i==0?-2.4:2.4); float c=L+sin(p.x*0.031+L)*0.35+sin(p.x*0.11)*0.08; for(int j=0;j<2;j++){ float w=(j==0?-0.76:0.76); float e=abs(p.y-(c+w)); lane+=exp(-e*e/0.018); } }
      float mid=1.0-smoothstep(1.2,4.2,abs(abs(p.y)-2.4)); float hoof=step(0.82,g16n(p*vec2(3.1,4.3)))*mid*(1.0-lane);
      float edge=smoothstep(10.5,12.8,abs(p.y)); vec3 col=diffuseColor.rgb; col*=1.0-lane*0.22; col*=1.0-hoof*0.25; col=mix(col,col*vec3(1.08,1.04,0.96),mid*0.25);
      col=mix(col,col*vec3(0.82,0.98,0.66),edge*smoothstep(0.45,0.7,g16n(p*0.9))*0.85); diffuseColor.rgb=col; }`,'g16s'); }
  g16Patch(M.boardwalk,`{ vec2 p=vPW.xz; float wear=g16n(vec2(p.x*0.4,p.y*1.7)); float scuff=g16n(p*vec2(9.0,2.0)); diffuseColor.rgb*=0.88+0.22*wear; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.09,1.02),smoothstep(0.55,0.8,scuff)*0.5); }`,'g16b');
  for(const m of [M.white,M.red,M.green,M.ochre,M.blue,M.tan,M.sage,M.rose]) g16Patch(m,`{ vec3 w=mod(vPW,2048.0); vec2 q=vec2(w.x+w.z,w.y); float sunf=smoothstep(1.0,7.0,w.y); float l=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l)*vec3(1.06,1.04,1.0)+0.04,sunf*0.28);
      float low=1.0-smoothstep(0.4,2.2,w.y-0.0); float pe=g16n(q*vec2(3.3,1.6))*0.55+g16n(q*vec2(11.0,5.0))*0.3+g16n(q*vec2(29.0,13.0))*0.15; float peel=smoothstep(0.76-low*0.08,0.785-low*0.08,pe); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.36,0.33,0.29)*(0.8+0.3*g16n(q*vec2(1.0,30.0))),peel*0.85); }`,'g16p'); }
// the same noise on the CPU for the street relief
function g16n0(x,z){ const h=(a,b)=>{ let px=((a*0.1031)%1+1)%1, py=((b*0.1031)%1+1)%1, pz=px; const d=px*(py+33.33)+py*(pz+33.33)+pz*(px+33.33); px+=d; py+=d; pz+=d; return (((px+py)*pz)%1+1)%1; }; const ix=Math.floor(x), iz=Math.floor(z), fx=x-ix, fz=z-iz, u=fx*fx*(3-2*fx), v=fz*fz*(3-2*fz); return lerp(lerp(h(ix,iz),h(ix+1,iz),u),lerp(h(ix,iz+1),h(ix+1,iz+1),u),v); }
gfxPass('street','Ruts, hoofprints, worn boardwalks, faded and peeling paint',g16Build,null,1);
GFXX.street=G16;

/* ---- Pass 17, rooflines and back lots: a stovepipe on the back roof of the town's buildings, smoking at breakfast,
   dinner and supper the year round and all day through the heating months (October to April), the smoke leaning with
   the wind; a privy behind many of the buildings; on Monday, the washday, and into Tuesday, lines of laundry behind the
   houses and boarding places, kept in when it rains or snows, swinging in the wind; and turned brackets under the
   cornice of the false fronts. ---- */
const G17={pipes:[],smoke:null,lines:[],linesG:null};
function g17Build(){ const rnd=mulberry32(17017); const B=BUILDINGS.filter(b=>(b.side==='N'||b.side==='S')&&b.w&&b.d&&b.M&&(b.town||'bluestem')!=='denver');
  const keep=[]; for(const k in PLACES){ const P=PLACES[k]; for(const sn in P.spots){ const s=P.spots[sn]; keep.push([s.x,s.z]); } }
  const roomy=(x,z,r)=>keep.every(([a,c])=>Math.hypot(a-x,c-z)>r)&&clearAt(x,z)&&!__C.inBuilding(x,z);
  const PP=[], PV=[], BR=[]; const iron=0x2a2826, wood=0x8a7f70, woodD=0x6a6052;
  for(const b of B){ const h=b.h||4.2, pitch=b.pitch||(b.gable?0.5:0.24), rise=(b.ridgeX?b.d/2:b.w/2)*Math.tan(pitch), frontH=(b.gable||b.ridgeX)?h:Math.max(b.frontH||0,h+rise+0.5);
    const L=(x,y,z)=>new THREE.Vector3(x,y,z).applyMatrix4(b.M);
    // stovepipe near the back of the roof
    if(rnd()<0.8){ const px=(rnd()-0.5)*b.w*0.5, pz=b.d*(0.62+rnd()*0.2); const roofY=b.gable||b.ridgeX?h+rise*(1-Math.abs(px)/(b.w/2))*0.9:h+0.15; const base=L(px,0,pz); const top=roofY+1.1+rnd()*0.4;
      GV.add(PP,'cylL',iron,base.x,(roofY+top)/2,base.z,0.09,top-roofY+0.2,0.09); GV.add(PP,'cone',iron,base.x,top+0.12,base.z,0.17,0.12,0.17); G17.pipes.push({x:base.x,y:top+0.2,z:base.z,b,ph:rnd()*5,kind:/hotel|house|rest|cottage|chop|boarding|eating|bakery/i.test(b.name||'')?2:1}); }
    // cornice brackets on a false front
    if(frontH>h+0.3){ const n=Math.max(3,Math.round(b.w/1.4)); for(let i=0;i<n;i++){ const x=-b.w/2+0.35+(b.w-0.7)*i/(n-1); const q=L(x,frontH-0.42,-0.09); GV.add(BR,'box',wood,q.x,q.y,q.z,0.1,0.32,0.16,0,b.rot||0,0); }
      const c0=L(0,frontH-0.2,-0.1); GV.add(BR,'box',woodD,c0.x,c0.y,c0.z,b.w+0.25,0.12,0.26,0,b.rot||0,0); }
    // a privy out back
    if(rnd()<0.55&&(b.town||'bluestem')==='bluestem'){ const sgn=b.side==='N'?1:-1; const x=b.x+(rnd()-0.5)*(b.w-2), z=sgn*(15+b.d+5.5+rnd()*3)+(b.oz||0); if(roomy(x,z,2.2)){ const ry=b.side==='N'?PI:0;
        GV.add(PV,'box',woodD,x,1.05,z,1.15,2.1,1.15,0,ry,0); GV.add(PV,'box',wood,x,2.18,z+0.0,1.35,0.08,1.4,0.18*(b.side==='N'?-1:1),ry,0); GV.add(PV,'box',0x4a4236,x-Math.sin(ry)*0.585,0.95,z-Math.cos(ry)*0.585,0.7,1.8,0.03,0,ry,0); col(x-0.6,z-0.6,x+0.6,z+0.6); } }
    // a washing line behind the houses and boarding places
    if(G17.lines.length<14&&rnd()<0.4&&(b.town||'bluestem')==='bluestem'){ const sgn=b.side==='N'?1:-1; const x=b.x+(rnd()-0.5)*(b.w-4), z=sgn*(15+b.d+2.6)+(b.oz||0); if(roomy(x-2.5,z,1.6)&&roomy(x+2.5,z,1.6)) G17.lines.push({x,z,len:5,sgn}); } }
  for(const [L2,cast] of [[PP,true],[BR,true],[PV,true]]){ const m=GV.mesh(L2); if(m){ m.castShadow=cast; scene.add(m); } }
  // laundry: posts and line fixed, garments as cloth that swings
  const LP=[]; const cloth=[]; const cols=[0xf2eee4,0xe8e0cc,0x8a3a2a,0x3a4a6a,0xd8d0b8,0x6a7a5a,0xf0e8d8];
  for(const l of G17.lines){ for(const s of [-1,1]){ GV.add(LP,'cylL',0x6a5a48,l.x+s*l.len/2,1.05,l.z,0.05,2.1,0.05); GV.add(LP,'box',0x6a5a48,l.x+s*l.len/2,2.0,l.z,0.04,0.04,0.6); }
    const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(l.x-l.len/2,1.95,l.z),new THREE.Vector3(l.x,1.85,l.z),new THREE.Vector3(l.x+l.len/2,1.95,l.z)]); const line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0xcfc6b2})); scene.add(line); l.line=line;
    const n=3+((rnd()*3)|0); for(let i=0;i<n;i++){ const t=(i+0.5)/n, x=l.x-l.len/2+t*l.len, w=0.45+rnd()*0.5, h=0.5+rnd()*0.6; const sheet=rnd()<0.3; cloth.push({x,y:1.92-Math.sin(t*PI)*0.1,z:l.z,w:sheet?1.1:w,h:sheet?1.2:h,col:cols[(rnd()*cols.length)|0],l}); } }
  const lpM=GV.mesh(LP); if(lpM){ scene.add(lpM); G17.posts=lpM; }
  const cm=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.95}); const uT={value:0}, uW={value:new THREE.Vector2()};
  cm.onBeforeCompile=sh=>{ sh.uniforms.uT=uT; sh.uniforms.uW=uW; sh.vertexShader='uniform float uT; uniform vec2 uW;\nattribute float hang;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float sw=hang*hang; transformed.x+=uW.x*sw*(0.5+0.3*sin(uT*3.1+position.x*2.0)); transformed.z+=uW.y*sw*(0.5+0.3*sin(uT*2.7+position.x*1.7))+sin(uT*4.0+position.x*3.0)*0.04*sw;'); }; G17.uT=uT; G17.uW=uW;
  const pos=[], idx=[], col2=[], hang=[]; let vi=0; const c=new THREE.Color();
  for(const k of cloth){ c.set(k.col); for(let j=0;j<=3;j++) for(let i=0;i<=2;i++){ const u=i/2, v=j/3; pos.push(k.x-k.w/2+u*k.w,k.y-v*k.h,k.z); col2.push(c.r,c.g,c.b); hang.push(v); } for(let j=0;j<3;j++) for(let i=0;i<2;i++){ const a=vi+j*3+i; idx.push(a,a+3,a+1,a+1,a+3,a+4); } vi+=12; }
  if(pos.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col2,3)); g.setAttribute('hang',new THREE.Float32BufferAttribute(hang,1)); g.setIndex(idx); g.computeVertexNormals(); const m=new THREE.Mesh(g,cm); m.castShadow=true; m.frustumCulled=false; m.userData.noAO=true; scene.add(m); G17.linesG=m; }
  G17.smoke=g14Pool(500,0xc8c4bc,7,6,0.2); }
function g17Tick(dt){ const h=curHour(), dow=curDate().getDay(), doy=__C.seasDoy(); const heat=doy>274||doy<120; const rain=typeof WEATHER!=='undefined'?WEATHER.k:0;
  const meal=(h>5&&h<8)||(h>11&&h<13)||(h>16.8&&h<19); const p=player.pos; G17.acc=(G17.acc||0)+dt;
  if(G17.acc>0.18){ G17.acc=0; for(const s of G17.pipes){ const lit=heat?(h>5&&h<22.5):meal; if(!lit||Math.abs(s.x-p.x)>180||Math.abs(s.z-p.z)>180) continue; if(Math.random()>(s.kind===2?0.75:0.45)) continue; g14Emit(G17.smoke,s.x,s.y,s.z,GW.x*GW.speed*0.4,0.7,GW.z*GW.speed*0.4,0.55,1); } }
  g14Step(G17.smoke,dt,0.35);
  // washday
  const wash=(dow===1&&h>7.5&&h<17)||(dow===2&&h>7&&h<12); const out=wash&&rain<0.1&&(typeof WINTER==='undefined'||!WINTER.storm); if(G17.linesG){ G17.linesG.visible=out; G17.uT.value+=dt; const w=GW.speed*(0.6+0.5*GW.gust); G17.uW.value.set(GW.x*w*0.5,GW.z*w*0.5); } }
gfxPass('roofs','Stovepipe smoke by hour and season, privies, washday laundry, cornice brackets',g17Build,g17Tick,1);
GFXX.roofs=G17;

/* ---- Pass 18, inside: coal-oil lamps flicker and the room's light with them; stove coals and open fires breathe;
   saloons, dance halls and variety houses fill with tobacco smoke as the evening goes on (thickest from nine to one,
   thicker the fuller the room); and by day dust motes hang and drift in the light from the windows. ---- */
const G18={motes:null,smoky:0,smT:0,inName:'',base:{}};
const G18_SMOKY=/saloon|dance|varieties|bull's head|lone star|keystone|progressive|comique|theatre|concert|bobtail|applejack|old trail|shamrock|red front|headquarters|diana|faro|billiard|cottage bar|alamo/i;
function g18Build(){ const N=420, pos=new Float32Array(N*3), ph=new Float32Array(N); const r=mulberry32(1818); for(let i=0;i<N;i++){ pos[i*3]=(r()-0.5)*12; pos[i*3+1]=0.3+r()*3.2; pos[i*3+2]=(r()-0.5)*12; ph[i]=r()*40; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ vec3 p=position+vec3(sin(uT*0.11+ph)*0.6,sin(uT*0.07+ph*1.7)*0.25,cos(uT*0.09+ph*0.8)*0.6); vec4 mv=modelViewMatrix*vec4(p,1.0); float d=-mv.z; vA=uK*smoothstep(0.3,1.2,d)*smoothstep(7.0,3.0,d)*(0.5+0.5*sin(uT*0.5+ph)); gl_PointSize=1.6*uPx; gl_Position=projectionMatrix*mv; }',
    fragmentShader:'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.01) discard; gl_FragColor=vec4(vec3(1.0,0.95,0.82)*a,1.0); }'});
  G18.motes=new THREE.Points(g,m); G18.motes.frustumCulled=false; G18.motes.userData.noAO=true; G18.motes.visible=false; scene.add(G18.motes);
  for(const k of ['coal','fireGlow','lampGlass']) if(M[k]) G18.base[k]=M[k].emissiveIntensity; }
function g18Tick(dt){ const t=GFX.t, inB=GL3.inB; const fl=0.9+0.06*Math.sin(t*9.1)+0.04*Math.sin(t*23.7)+0.03*Math.sin(t*3.3);
  if(M.coal) M.coal.emissiveIntensity=(G18.base.coal||1.6)*(0.8+0.3*Math.abs(Math.sin(t*1.7))+0.1*Math.sin(t*11)); if(M.fireGlow) M.fireGlow.emissiveIntensity=(G18.base.fireGlow||2)*fl;
  if(M.lampGlass) M.lampGlass.emissiveIntensity*=fl; if(indoor.intensity>0){ indoor.intensity*=fl; indoor2.intensity*=0.94+0.06*fl; }
  // which room
  G18.smT-=dt; if(G18.smT<0){ G18.smT=0.4; const b=inB?whereLabel():null; G18.inName=b?b.name||'':''; G18.inB=b; }
  const h=curHour(); const eve=h>=21||h<1?1:h>=18?(h-18)/3:h<3?(3-h)/2:0.15; let crowd=0; if(G18.inB){ const a=G18.inB.aabb; for(const n of GM6.near) if(!n.hidden&&n.g.position.x>a.x0&&n.g.position.x<a.x1&&n.g.position.z>a.z0&&n.g.position.z<a.z1) crowd++; }
  const want=G18.inB&&G18_SMOKY.test(G18.inName)?clamp(eve*(0.35+crowd*0.08),0,1):0; G18.smoky+=(want-G18.smoky)*Math.min(1,dt*0.6);
  if(G18.smoky>0.01&&inB){ const k=G18.smoky; scene.fog.color.lerp(new THREE.Color(0.32,0.29,0.24).multiplyScalar(0.6+0.6*(indoor.intensity>8?1:0.5)),k*0.85); scene.fog.near=lerp(scene.fog.near,1.5,k); scene.fog.far=lerp(scene.fog.far,26,k); }
  // motes by day
  const day=1-__C.nightF; const mk=inB&&day>0.5?0.55*day:0; const M2=G18.motes; M2.visible=mk>0.02; if(M2.visible){ M2.position.copy(player.pos); M2.material.uniforms.uT.value=t; M2.material.uniforms.uK.value=mk; } }
gfxPass('interiors','Lamp flicker, breathing coals, saloon smoke, dust motes',g18Build,g18Tick,1);
GFXX.interiors=G18;

/* ---- Pass 19, the Kansas Pacific's engine: wood smoke (pale grey-brown, lighter than coal smoke) from the balloon
   stack, chuffing hard when she works and a lazy wisp when she stands, trailing back over the cars and away with the
   wind; white steam blowing from the cylinder cocks as she starts and from the safety valve now and then while she
   waits; sparks from the stack after dark (the reason for the balloon stack's screen on a wood burner); and the
   headlamp's beam reaching down the track at night. The cars you ride in get the same smoke streaming back past the
   windows at the train's speed. ---- */
const G19={smoke:null,steam:null,sparks:null,beam:null,was:false,cock:0,pop:30,chuff:0};
function g19Build(){ G19.smoke=g14Pool(900,0x8a847a,7,7,0.34); G19.steam=g14Pool(300,0xf4f6f8,2.4,4.5,0.5); G19.sparks=g14Pool(300,0xffa040,1.4,0.4,0.95); G19.sparks.p.material.blending=THREE.AdditiveBlending;
  const cone=new THREE.ConeGeometry(4.5,38,24,1,true); cone.translate(0,-19,0); cone.rotateX(-PI/2); const bm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,uniforms:{uK:{value:0}},
    vertexShader:'varying float vZ; varying vec3 vN; varying vec3 vV; void main(){ vZ=clamp(position.z/38.0,0.0,1.0); vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uK; varying float vZ; varying vec3 vN; varying vec3 vV; void main(){ float edge=pow(abs(dot(vN,vV)),1.5); float a=uK*(1.0-vZ)*(1.0-vZ)*edge*0.22; gl_FragColor=vec4(vec3(1.0,0.86,0.6)*a,1.0); }'});
  G19.beam=new THREE.Mesh(cone,bm); G19.beam.position.set(0,3.0,-0.05); G19.beam.userData.noAO=true; G19.beam.frustumCulled=false; G19.beam.visible=false; if(TRAIN.g) TRAIN.g.add(G19.beam); }
const _g19v=new THREE.Vector3(), _g19d=new THREE.Vector3();
function g19Tick(dt){ const g=TRAIN.g; const night=__C.nightF>0.45;
  if(g&&g.visible){ for(const p of TRAIN.smoke) p.visible=false; g.updateMatrixWorld(); const mv=TRAIN.moving;
    // smoke
    G19.chuff+=dt*(mv?7:0.6); const beat=mv?(0.5+0.5*Math.sin(G19.chuff*PI*2)):1; G19.acc=(G19.acc||0)+dt*(mv?34:5)*(0.4+beat);
    _g19v.set(0,4.7,-1.4).applyMatrix4(g.matrixWorld); while(G19.acc>1){ G19.acc--; g14Emit(G19.smoke,_g19v.x,_g19v.y,_g19v.z,0,mv?3.2:1.2,0,mv?0.9:0.55,1); if(mv&&night&&Math.random()<0.35) g14Emit(G19.sparks,_g19v.x,_g19v.y+0.2,_g19v.z,(Math.random()-0.5)*2,3+Math.random()*3,(Math.random()-0.5)*2,0.06,1); }
    // steam: the cocks on starting, the pop valve while standing
    if(mv&&!G19.was) G19.cock=4; G19.was=mv; if(G19.cock>0){ G19.cock-=dt; for(const s of [-1,1]){ _g19v.set(s*1.0,1.1,-1.9).applyMatrix4(g.matrixWorld); _g19d.set(s*3,0.3,0).transformDirection(g.matrixWorld); g14Emit(G19.steam,_g19v.x,_g19v.y,_g19v.z,_g19d.x*3,0.4,_g19d.z*3,0.6,2); } }
    if(!mv){ G19.pop-=dt; if(G19.pop<0){ G19.pop=25+Math.random()*40; G19.popT=2.5; } if(G19.popT>0){ G19.popT-=dt; _g19v.set(0,3.4,-2.3).applyMatrix4(g.matrixWorld); g14Emit(G19.steam,_g19v.x,_g19v.y,_g19v.z,0,5,0,0.5,3); } }
    G19.beam.visible=night; G19.beam.material.uniforms.uK.value=__C.nightF; }
  else if(G19.beam) G19.beam.visible=false;
  // riding the cars: smoke streams back from the engine at the train's speed
  if(typeof JOURNEY!=='undefined'&&JOURNEY.on&&JG.train&&JG.train.visible&&JG.stackAt){ const sp=Math.abs(JG.speed||0); JG.train.updateMatrixWorld(); _g19v.set(JG.stackAt.x,JG.stackAt.y,JG.stackAt.z).applyMatrix4(JG.train.matrixWorld); _g19d.set(0,0,1).transformDirection(JG.train.matrixWorld);
    G19.jacc=(G19.jacc||0)+dt*(sp>1?30:4); while(G19.jacc>1){ G19.jacc--; g14Emit(G19.smoke,_g19v.x,_g19v.y,_g19v.z,_g19d.x*sp*0.9,sp>1?2:1,_g19d.z*sp*0.9,0.8,1); if(night&&sp>3&&Math.random()<0.3) g14Emit(G19.sparks,_g19v.x,_g19v.y,_g19v.z,_g19d.x*sp*0.9,3,_g19d.z*sp*0.9,0.06,1); } }
  g14Step(G19.smoke,dt,0.25); g14Step(G19.steam,dt,1.4);
  const S=G19.sparks; for(let i=0;i<S.N;i++){ if(S.age[i]>S.life) continue; S.vel[i*3+1]-=dt*6; } g14Step(S,dt,0.4); S.p.material.uniforms.uDay.value=1; }
gfxPass('train','Wood smoke, steam, sparks and headlamp on the engine',g19Build,g19Tick,1);
GFXX.train=G19;

/* ---- Pass 20, the stock yards and the drovers' camps: the cook fires burn with live flame, sparks going up and a
   smoke column leaning with the wind (the cone flames stay as the fire's core); the chuck wagon gets its fly, a canvas
   awning stretched from the wagon bows over the cook's ground, a water barrel lashed to the side, Dutch ovens and the
   coffee pot by the fire, and a pile of dry cow chips, the fuel of a treeless trail; and when cattle stand in the
   railroad pens on a dry day, dust rises off the yards. Camp dressing comes and goes with the camp itself (the trail
   outfits leave in late October; 33tc_seasons). ---- */
const G20={fires:[],flame:null,ember:null,smoke:null,dress:[]};
function g20Dress(cx,cz,wx,wz,wry,fireG){ const P=[]; const A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  const cw=Math.cos(wry), sw=Math.sin(wry); const W=(lx,lz)=>[wx+lx*cw+lz*sw, wz-lx*sw+lz*cw];
  // the fly: canvas from the wagon's side out over the cook's ground, two poles
  { const [ax,az]=W(1.4,0), [bx,bz]=W(4.2,0); const mx=(ax+bx)/2, mz=(az+bz)/2; A('box',0xd8ccb0,mx,2.3,mz,3.0,0.03,3.4,0,wry,-0.18); for(const lz of [-1.6,1.6]){ const [px,pz]=W(4.1,lz); A('cylL',0x6a5a48,px,1.05,pz,0.035,2.1,0.035); } }
  { const [x,z]=W(-0.9,0.9); A('cyl',0x7a5a38,x,0.85,z,0.3,0.6,0.3); A('ring',0x3a3a3a,x,0.65,z,0.31,0.31,0.3,PI/2,0,0); A('ring',0x3a3a3a,x,1.05,z,0.31,0.31,0.3,PI/2,0,0); }
  for(const [ox,oz] of [[0.95,0.35],[0.85,-0.5]]){ A('cyl',0x1e1c1a,cx+ox,0.11,cz+oz,0.2,0.18,0.2); A('cyl',0x1e1c1a,cx+ox,0.22,cz+oz,0.21,0.03,0.21); }
  A('cyl',0x2a2622,cx-0.85,0.15,cz+0.5,0.08,0.2,0.08); A('cone',0x2a2622,cx-0.85,0.29,cz+0.5,0.06,0.08,0.06);
  { const [x,z]=W(-1.2,-2.4); for(let i=0;i<14;i++){ const a=i*2.4, r=(i%5)*0.12; A('cyl',0x6a5638,x+Math.cos(a)*r,0.04+(i/5|0)*0.07,z+Math.sin(a)*r,0.17,0.04,0.15,0.1*(i%3),a,0); } }
  const g=new THREE.Group(); const m=GV.mesh(P); if(m) g.add(m); scene.add(g); G20.dress.push({g,ref:fireG}); }
function g20Build(){ G20.flame=g14Pool(500,0xffa040,0.7,0.4,0.85); G20.flame.p.material.blending=THREE.AdditiveBlending; G20.ember=g14Pool(300,0xffb050,2.6,0.2,1.0); G20.ember.p.material.blending=THREE.AdditiveBlending; G20.smoke=g14Pool(500,0x8a8478,6,6,0.22);
  for(const [C,name] of [[typeof CAMP!=='undefined'?CAMP:null,'camp'],[typeof CAMP2!=='undefined'?CAMP2:null,'camp2'],[typeof HIDE!=='undefined'?HIDE:null,'hide']]){ if(!C||!C.flames||!C.flames.length) continue; const fg=C.flames[0].parent; G20.fires.push({fg,size:name==='hide'?0.7:1}); }
  if(CAMP&&CAMP.fireG) g20Dress(CAMP.x,CAMP.z,CAMP.x+3,CAMP.z-6.5,PI/2-0.3,CAMP.fireG); }
const _g20v=new THREE.Vector3();
function g20Tick(dt){ const p=player.pos;
  for(const F of G20.fires){ const fg=F.fg; let vis=fg.visible; for(let o=fg.parent;o&&vis;o=o.parent) vis=o.visible; if(!vis||!fg.children.some(c=>c.visible)) continue; fg.getWorldPosition(_g20v); if(_g20v.distanceToSquared(p)>8100) continue;
    F.acc=(F.acc||0)+dt*30*F.size; while(F.acc>1){ F.acc--; g14Emit(G20.flame,_g20v.x+(Math.random()-0.5)*0.35*F.size,_g20v.y+0.15,_g20v.z+(Math.random()-0.5)*0.35*F.size,0,1.0+Math.random()*0.8,0,0.32*F.size,1);
      if(Math.random()<0.12) g14Emit(G20.ember,_g20v.x,_g20v.y+0.4,_g20v.z,(Math.random()-0.5)*0.6,1.8+Math.random()*1.5,(Math.random()-0.5)*0.6,0.03,1); if(Math.random()<0.3) g14Emit(G20.smoke,_g20v.x,_g20v.y+1.0,_g20v.z,0,0.9,0,0.5,1); } }
  for(const D of G20.dress) D.g.visible=D.ref.visible;
  // dust over the railroad pens when cattle stand in them and the day is dry
  const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.25&&(typeof WINTER==='undefined'||WINTER.cover<0.08);
  if(dry&&GFX.place==='bluestem'&&Math.hypot(p.x+150,p.z-28)<120){ G20.yT=(G20.yT||0)-dt; if(G20.yT<0){ G20.yT=0.25; let n=0; for(const a of ANIMALS){ if(a.kind!=='cow'||!a.g.visible) continue; const q=a.g.position; if(q.x>-172&&q.x<-128&&q.z>8&&q.z<48){ n++; if(Math.random()<0.25) g14Emit(G14.dust,q.x,0.1,q.z,(Math.random()-0.5)*0.5,0.35,(Math.random()-0.5)*0.5,1.6,1); } } } }
  g14Step(G20.flame,dt,0.5); g14Step(G20.ember,dt,0.6); g14Step(G20.smoke,dt,0.3); G20.flame.p.material.uniforms.uDay.value=1; G20.ember.p.material.uniforms.uDay.value=1; }
gfxPass('camps','Camp fires with flame, sparks and smoke; the chuck wagon fly and kit; yard dust',g20Build,g20Tick,1);
GFXX.camps=G20;

/* ---- Pass 21, Fort Larkin: the parade ground loses its flat orange: packed pale earth worn into paths where men
   cross it every day (corner to corner, and along officers' row and the barracks fronts), with grass holding on at the
   edges and corners. Two sentries walk their posts day and night, by the west sentry box and along the picket line,
   rifle at the shoulder, about-facing at each end and halting to face anyone who walks up. The garrison flag turns
   downwind like the town's. ---- */
const G21={sentries:[],piv:null};
function g21Build(){ let pm=null; scene.traverse(o=>{ if(o.isMesh&&o.material&&o.material.map&&o.material.map.image===T.dirt.image&&o.material.color&&Math.abs(o.position.x-__C.FX)<1&&Math.abs(o.position.z-__C.FZ)<1&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===100) pm=o; });
  if(pm){ const m=pm.material; m.color.setHex(0xb8a68a); g16Patch(m,`{ vec2 p=vPW.xz-vec2(${__C.FX.toFixed(1)},${__C.FZ.toFixed(1)}); float path=0.0;
      path+=exp(-pow(abs(p.y-p.x*0.8),2.0)/2.5)+exp(-pow(abs(p.y+p.x*0.8),2.0)/2.5); path+=exp(-pow(p.y-34.0,2.0)/4.0)+exp(-pow(p.y+34.0,2.0)/4.0)+exp(-pow(abs(p.x)-44.0,2.0)/3.0); path=clamp(path,0.0,1.0);
      float edge=smoothstep(30.0,40.0,max(abs(p.x)*0.8,abs(p.y))); float gr=smoothstep(0.42,0.62,g16n(p*0.35))*(0.35+edge*0.65)*(1.0-path);
      vec3 col=diffuseColor.rgb; float lm=dot(col,vec3(0.3,0.59,0.11)); col=mix(col,vec3(lm)*vec3(1.06,1.0,0.88),0.55); col=mix(col,col*vec3(1.22,1.18,1.1),path*0.8); col=mix(col,col*vec3(0.72,0.9,0.55),gr*0.8); col*=0.92+0.12*g16n(p*2.3); diffuseColor.rgb=col; }`,'g21p'); }
  // sentries
  const look={coat:0x1e2a44,pants:0x6f88aa,shirt:0x8a96a8,hat:'kepi',hatC:0x1e2a44,boots:1,beard:'mus',skin:0xc89a78};
  for(const [x0,z0,x1,z1] of [[-262.5,184.5,-262.5,206],[-141,106,-160,106]]){ const f=__C.makePerson(Object.assign({},look,{skin:[0xc89a78,0xd8a882,0xb8885e][G21.sentries.length%3]})); f.props.rifle.visible=true; scene.add(f.root);
    G21.sentries.push({f,a:[x0,z0],b:[x1,z1],t:0,dir:1,pause:0,ph:Math.random()*6}); }
  if(typeof __C.FORTFLAG!=='undefined'&&__C.FORTFLAG.mesh&&__C.FORTFLAG.mesh.parent){ const fm=__C.FORTFLAG.mesh; fm.updateMatrixWorld(); const piv=new THREE.Group(); fm.localToWorld(piv.position.set(-2.3,0,0)); fm.parent.add(piv); piv.attach(fm); G21.piv=piv; const q=new THREE.Quaternion(); fm.getWorldQuaternion(q); const v=new THREE.Vector3(1,0,0).applyQuaternion(q); G21.a0=Math.atan2(-v.z,v.x); } }
function g21Tick(dt){ const p=player.pos; const near=Math.hypot(p.x-__C.FX,p.z-__C.FZ)<260&&GFX.place!=='hays'&&!(typeof JOURNEY!=='undefined'&&JOURNEY.at);
  for(const S of G21.sentries){ const f=S.f; f.root.visible=near; if(!near) continue; S.ph+=dt;
    const ax=S.a[0], az=S.a[1], bx=S.b[0], bz=S.b[1], L=Math.hypot(bx-ax,bz-az); const q=f.root.position; const dP=Math.hypot(p.x-q.x,p.z-q.z);
    for(const k of [0,1]){ f.legs[k].rotation.set(0,0,0); f.shins[k].rotation.set(0,0,0); f.arms[k].rotation.set(0,0,k?-0.06:0.06); f.fores[k].rotation.set(0,0,0); } f.head.rotation.set(0,0,0);
    let walk=false; if(dP<4.5){ f.root.rotation.y=Math.atan2(p.x-q.x,p.z-q.z); } else if(S.pause>0){ S.pause-=dt; f.root.rotation.y=Math.atan2((S.dir>0?bx-ax:ax-bx),(S.dir>0?bz-az:az-bz)); }
    else { S.t+=S.dir*dt*1.15/L; if(S.t>=1||S.t<=0){ S.t=clamp(S.t,0,1); S.dir*=-1; S.pause=2.5+Math.random()*2; } walk=true; f.root.rotation.y=Math.atan2((S.dir>0?bx-ax:ax-bx),(S.dir>0?bz-az:az-bz)); }
    q.set(lerp(ax,bx,S.t),0,lerp(az,bz,S.t));
    if(walk){ const w=S.ph*4.4, a=Math.sin(w); f.legs[0].rotation.x=a*0.5; f.legs[1].rotation.x=-a*0.5; f.shins[0].rotation.x=Math.max(0,-a)*0.7+0.05; f.shins[1].rotation.x=Math.max(0,a)*0.7+0.05; f.arms[0].rotation.x=-a*0.35; }
    f.arms[1].rotation.x=-0.25; f.arms[1].rotation.z=0.25; f.fores[1].rotation.x=-1.9; f.props.rifle.position.set(0.24,0.5,0.06); f.props.rifle.rotation.set(0.12,0,-0.15); }
  if(G21.piv&&near){ const want=Math.atan2(-GW.z,GW.x)-(G21.a0||0); let d=want-G21.piv.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); G21.piv.rotation.y+=d*Math.min(1,dt*0.6); } }
gfxPass('fort','Parade paths and grass, sentries on their posts, the garrison flag in the wind',g21Build,g21Tick,1);
GFXX.fort=G21;

/* ---- Pass 22, the Smoky Hill breaks: ledges of cream limestone (the Fort Hays member of the Niobrara chalk, the rock
   of the Hays country's bluffs) break out along the slopes; soapweed yucca stands in clumps on the dry hillsides, with
   its tall stalk of creamy bells in late May and June; and eastern red cedars, the one native evergreen of these
   breaks, grow dark in the draws. (Steep ground everywhere now shows bare soil, from pass 8.) ---- */
const G22={yucca:null,stalks:null,cedars:null,ledges:null};
function g22Slope(x,z){ const e=1.5; const a=terrainH(x+e,z)-terrainH(x-e,z), b=terrainH(x,z+e)-terrainH(x,z-e); return Math.hypot(a,b)/(2*e); }
function g22Build(){ const rnd=mulberry32(2222); const inBreaks=(x,z)=>z<-150&&z>-600&&Math.hypot(x-HIDE.x,z-HIDE.z)>14&&!__C.inBuilding(x,z)&&clearAt(x,z);
  const spots=g8Spots(inBreaks); if(!spots.length) return; const lot=typeof LOTS!=='undefined'?Object.values(LOTS):[]; const awayLots=(x,z)=>lot.every(L=>Math.hypot(L.x-x,L.z-z)>(Math.max(L.w||10,L.d||10)*0.8+8));
  // limestone ledges on the slopes
  const P=[]; let n=0; for(let i=0;i<spots.length&&n<60;i++){ const s=spots[(rnd()*spots.length)|0]; const sl=g22Slope(s[0],s[2]); if(sl<0.12||!awayLots(s[0],s[2])) continue; const e=1.5; const ax=terrainH(s[0]+e,s[2])-terrainH(s[0]-e,s[2]), az=terrainH(s[0],s[2]+e)-terrainH(s[0],s[2]-e); const along=Math.atan2(-az,ax)+PI/2;
    const len=3+rnd()*7; for(let k=0;k<4;k++){ const t=(k/3-0.5)*len, x=s[0]+Math.cos(along)*t, z=s[2]-Math.sin(along)*t; const c=new THREE.Color(0xd8ccae).multiplyScalar(0.85+rnd()*0.25); GV.add(P,'box',c,x,terrainH(x,z)+0.1+rnd()*0.15,z,1.4+rnd()*1.6,0.35+rnd()*0.45,0.9+rnd()*0.6,(rnd()-0.5)*0.2,along+(rnd()-0.5)*0.3,(rnd()-0.5)*0.15); } n++; }
  const lm=GV.mesh(P); if(lm){ lm.receiveShadow=true; scene.add(lm); G22.ledges=lm; }
  // soapweed yucca: a rosette of stiff blades; the flower stalk shows only in its season
  const Y=[]; for(let b=0;b<22;b++){ const a=b*2.4, up=0.25+(b%5)*0.17; GV.add(Y,'box',b%3?0x6a7a58:0x7a8a62,Math.cos(a)*0.12,0.32,Math.sin(a)*0.12,0.025,0.62,0.008,Math.sin(a)*up,-a,Math.cos(a)*up); }
  const yg=mergeGeometries(Y,false); Y.forEach(g=>g.dispose()); const S=[]; GV.add(S,'cylL',0x7a7a52,0,0.95,0,0.02,1.1,0.02); for(let k=0;k<12;k++){ const y=1.05+k*0.045; GV.add(S,'sphL',0xf0ead0,Math.cos(k*2.1)*0.06,y,Math.sin(k*2.1)*0.06,0.035,0.045,0.035); } const sg=mergeGeometries(S,false); S.forEach(g=>g.dispose());
  const N=420; const yi=new THREE.InstancedMesh(yg,GV.material(),N), si=new THREE.InstancedMesh(sg,GV.material(),N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0;
  for(let i=0;i<N*4&&k<N;i++){ const s=spots[(rnd()*spots.length)|0]; if(g22Slope(s[0],s[2])<0.04&&rnd()<0.7) continue; if(!awayLots(s[0],s[2])) continue; const sc=0.8+rnd()*0.6; m.compose(new THREE.Vector3(s[0],terrainH(s[0],s[2])-0.03,s[2]),q.setFromEuler(new THREE.Euler(0,rnd()*6.3,0)),new THREE.Vector3(sc,sc,sc)); yi.setMatrixAt(k,m); si.setMatrixAt(k,m); k++; }
  yi.count=k; si.count=k; yi.castShadow=true; yi.receiveShadow=true; si.castShadow=true; yi.userData.noAO=true; si.userData.noAO=true; si.userData.max=k; scene.add(yi); scene.add(si); G22.yucca=yi; G22.stalks=si;
  // eastern red cedars in the draws (low ground)
  const C=[]; GV.add(C,'cylL',0x6a3a26,0,0.5,0,0.09,1.0,0.09); for(let t=0;t<5;t++){ const y=0.8+t*0.55, r=0.85-t*0.15; GV.add(C,'cone',t%2?0x2e4232:0x34483a,0,y,0,r,1.1,r); } const cg=mergeGeometries(C,false); C.forEach(g=>g.dispose());
  const ci=new THREE.InstancedMesh(cg,GV.material(),70); k=0; for(let i=0;i<4000&&k<70;i++){ const s=spots[(rnd()*spots.length)|0]; const h0=terrainH(s[0],s[2]); let low=0; for(const [dx,dz] of [[6,0],[-6,0],[0,6],[0,-6]]) if(terrainH(s[0]+dx,s[2]+dz)>h0+0.12) low++; if(low<2||!awayLots(s[0],s[2])) continue;
    const sc=0.9+rnd()*1.3; m.compose(new THREE.Vector3(s[0],h0-0.05,s[2]),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.08,rnd()*6.3,(rnd()-0.5)*0.08)),new THREE.Vector3(sc,sc*(0.9+rnd()*0.4),sc)); ci.setMatrixAt(k++,m); col(s[0]-0.4,s[2]-0.4,s[0]+0.4,s[2]+0.4); }
  ci.count=k; ci.castShadow=true; ci.receiveShadow=true; scene.add(ci); G22.cedars=ci; }
function g22Tick(dt){ if(!G22.stalks) return; const d=__C.seasDoy(); const b=d>=140&&d<=185?clamp(Math.min((d-140)/10,(185-d)/10),0,1):0; const n=Math.floor(G22.stalks.userData.max*b); if(G22.stalks.count!==n) G22.stalks.count=n; G22.stalks.visible=n>0; }
gfxPass('breaks','Limestone ledges, soapweed yucca, red cedars in the draws',g22Build,g22Tick,1);
GFXX.breaks=G22;

/* ---- Pass 23, Hays City across the years: in the big hide years the yard overflows, and ricks of flint hides wait
   along the track for the cars, highest in the prime-hide months of November to February (the tanners' order of 1872
   and the glut of 1873; 33tg_history's hideK). From 1874, with the herds shot out, long ricks of bleached buffalo bone
   stand beside the track for the fertilizer and carbon works back East, more each year (Dodge City, Hays and the other
   Kansas Pacific and Santa Fe towns shipped bone from about 1873 into the 1880s). ---- */
const G23={ricks:[],bones:[]};
function g23Rick(x,z,len,rnd,mat){ const P=[]; const n=Math.max(2,Math.round(len/2.6)); for(let i=0;i<n;i++){ const layers=8+((rnd()*10)|0); for(let k=0;k<layers;k++){ const c=k%3===0?0x5a3c24:k%3===1?0x4a2e1c:0x664430; GV.add(P,'box',c,x+(rnd()-0.5)*0.12,0.06+k*0.11,z+(i-n/2+0.5)*2.5+(rnd()-0.5)*0.15,1.7+rnd()*0.3,0.1,2.3+rnd()*0.3,0,(rnd()-0.5)*0.12,0); } }
  const m=GV.mesh(P); m.visible=false; scene.add(m); const c={x0:x-1.1,x1:x+1.1,z0:z-len/2-0.3,z1:z+len/2+0.3}; return {m,c,on:false}; }
function g23Bones(x,z,len,rnd){ const P=[]; const W=0xd8d2c0, G=0xc0b8a4; const n=Math.round(len*28);
  for(let i=0;i<n;i++){ const t=rnd(), across=(rnd()-0.5)*2.6, hmax=1.9*(1-Math.abs(across)/1.6); const y=Math.pow(rnd(),0.7)*Math.max(0.2,hmax); const px=x+across, pz=z+(t-0.5)*len; const c=rnd()<0.5?W:G;
    if(rnd()<0.12){ GV.add(P,'sphL',c,px,y+0.12,pz,0.18,0.14,0.26,rnd(),rnd()*6,rnd()); for(const s of [-1,1]) GV.add(P,'cone',0x2a2420,px+s*0.18,y+0.2,pz,0.04,0.2,0.04,0,0,s*1.2); }
    else GV.add(P,'cylL',c,px,y+0.05,pz,0.035+rnd()*0.03,0.4+rnd()*0.5,0.035+rnd()*0.03,rnd()*3,rnd()*6,PI/2); }
  const m=GV.mesh(P); m.visible=false; scene.add(m); const c={x0:x-1.5,x1:x+1.5,z0:z-len/2-0.3,z1:z+len/2+0.3}; return {m,c,on:false}; }
function g23Build(){ const rnd=mulberry32(2323); const Z=__C.HAYS.yard.z, X=TRAIN_X+5.5;
  for(let i=0;i<4;i++) G23.ricks.push(g23Rick(X,Z+24+i*11,10,rnd));
  for(let i=0;i<3;i++) G23.bones.push(g23Bones(X+2.5,Z+72+i*16,13,rnd)); }
function g23Set(e,on){ if(e.on===on) return; e.on=on; e.m.visible=on; if(on) COLS.push(e.c); else { const i=COLS.indexOf(e.c); if(i>=0) COLS.splice(i,1); } }
function g23Tick(dt){ G23.t=(G23.t||0)-dt; if(G23.t>0) return; G23.t=1; const y=curDate().getFullYear(); const prime=inMD(1101,229); const k=typeof hideK==='function'?hideK():1;
  const ricks=y>=1871&&y<=1874?Math.round((y===1871?1:y===1874?1:k>1?3:2)+(prime?1:0)):0; G23.ricks.forEach((e,i)=>g23Set(e,i<ricks));
  const bones=y<1874?0:y===1874?1:y===1875?2:3; G23.bones.forEach((e,i)=>g23Set(e,i<bones)); }
gfxPass('hays','Hide ricks by year and season, bone ricks from 1874',g23Build,g23Tick,1);
GFXX.hays=G23;

/* ---- Pass 24, a night at the Hays Varieties: the act curtain, red velvet with a gold-fringed hem, rolls up for
   each turn on the bill and drops between them (curtain at eight, first part 8:10 to 9:00, intermission, second part
   9:10 to 10:30; a design schedule, in keeping with variety-house bills of the day that ran from about eight); the
   footlights throw a warm wash up the stage and across the foot of the canyon drop; and the house applauds and hollers
   when the curtain comes down. ---- */
const G24={b:null,cur:null,wash:[],up:0,clapT:0,last:null};
function g24Build(){ const b=BUILDINGS.find(x=>x.name==='Hays Varieties'); if(!b||!b.M) return; G24.b=b; const F0=F, SL=0.9, Z0=14.6, PZ=16.4, BZ=21.6, H=5.0;
  const tex=ctex(512,256,(g,w,h)=>{ g.fillStyle='#6a0f16'; g.fillRect(0,0,w,h); for(let x=0;x<w;x+=12){ const gr=g.createLinearGradient(x,0,x+12,0); gr.addColorStop(0,'rgba(0,0,0,0.35)'); gr.addColorStop(0.5,'rgba(255,90,90,0.18)'); gr.addColorStop(1,'rgba(0,0,0,0.35)'); g.fillStyle=gr; g.fillRect(x,0,12,h); }
    g.fillStyle='#d8b040'; g.fillRect(0,h-22,w,10); for(let x=0;x<w;x+=6){ g.fillRect(x,h-12,3,12); } g.fillStyle='#c8a030'; g.font='bold 28px Georgia'; g.textAlign='center'; g.fillText('VARIETIES',w/2,h*0.45); });
  const geo=new THREE.PlaneGeometry(10.9,H); geo.translate(0,-H/2,0); const mat=new THREE.MeshStandardMaterial({map:tex,roughness:0.92,side:THREE.DoubleSide}); const cur=new THREE.Mesh(geo,mat);
  const top=new THREE.Vector3(0,F0+SL+H,PZ+0.25).applyMatrix4(b.M); cur.position.copy(top); cur.quaternion.setFromRotationMatrix(b.M); cur.rotateY(PI); cur.castShadow=false; scene.add(cur); G24.cur=cur;
  const wt=ctex(128,128,(g,w,h)=>{ const gr=g.createLinearGradient(0,h,0,0); gr.addColorStop(0,'rgba(255,200,120,0.85)'); gr.addColorStop(1,'rgba(255,170,90,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); });
  const wm=new THREE.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(11,4.2),wm); floor.position.copy(new THREE.Vector3(0,F0+SL+0.012,Z0+2.1).applyMatrix4(b.M)); floor.quaternion.setFromRotationMatrix(b.M); floor.rotateX(-PI/2); floor.rotateZ(PI); scene.add(floor);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(10.6,2.6),wm); back.position.copy(new THREE.Vector3(0,F0+SL+1.3,BZ-0.18).applyMatrix4(b.M)); back.quaternion.setFromRotationMatrix(b.M); back.rotateY(PI); scene.add(back);
  for(const m of [floor,back]){ m.userData.noAO=true; m.renderOrder=2; } G24.wash=[floor,back]; G24.wm=wm; }
function g24Show(h){ if(h>=20.17&&h<21) return 'act1'; if(h>=21.17&&h<22.5) return 'act2'; if(h>=20&&h<22.6) return 'between'; return 'dark'; }
function g24Tick(dt){ if(!G24.cur) return; const b=G24.b; const p=player.pos; const a=b.aabb; const inside=p.x>a.x0-6&&p.x<a.x1+6&&p.z>a.z0-6&&p.z<a.z1+6; G24.cur.visible=inside; for(const m of G24.wash) m.visible=inside; if(!inside) return;
  const h=curHour(), st=g24Show(h); const want=st==='act1'||st==='act2'?1:0; const prev=G24.last; G24.last=st; if(prev&&(prev==='act1'||prev==='act2')&&st!==prev) G24.clapT=9;
  G24.up+=(want-G24.up)*Math.min(1,dt*0.9); G24.cur.scale.y=Math.max(0.04,1-G24.up*0.96);
  const lamps=clamp((__C.nightF-0.15)*2,0,1); G24.wm.opacity=(st==='dark'?0.1:0.55)*lamps*(0.92+0.08*Math.sin(GFX.t*8.3));
  // the house applauds
  if(G24.clapT>0){ G24.clapT-=dt; for(const n of GM6.near){ const q=n.g.position; if(q.x<a.x0||q.x>a.x1||q.z<a.z0||q.z>a.z1) continue; const f=n.f; const lz=new THREE.Vector3().copy(q); n.g.parent.localToWorld(lz); const loc=lz.clone().applyMatrix4(new THREE.Matrix4().copy(b.M).invert()); if(loc.z>14.4) continue;
      const k=Math.sin(GFX.t*14+n.ph*3); f.arms[0].rotation.x=-1.25; f.arms[1].rotation.x=-1.25; f.arms[0].rotation.z=-0.35+0.2*k; f.arms[1].rotation.z=0.35-0.2*k; f.fores[0].rotation.x=-0.9; f.fores[1].rotation.x=-0.9; if(Math.sin(n.ph*7)>0.6){ f.arms[1].rotation.x=-2.8; f.fores[1].rotation.x=-0.3; } } } }
gfxPass('varieties','The act curtain, footlight wash and applause at the Varieties',g24Build,g24Tick,1);
GFXX.varieties=G24;

/* ---- Pass 25, the Saline range: hides pegged out at the hunters' camps lie flesh side up, the pale cream of a fresh
   flint hide, shaped like a hide with the leg skins spread, staked round the edge; a running herd raises a long wall of
   dust; and the range carries the record of the slaughter: bleached skeletons where the hide men worked, a few in 1871,
   thick by 1873 and 1874, then thinning as bone pickers gathered them for the railroad (33tg_history keeps the herd's
   decline by year; the bone trade figures are pass 23's). ---- */
const G25={bones:null,maxBones:0};
function g25HideGeo(){ const s=new THREE.Shape(); const pts=[[0,1.2],[0.5,1.15],[0.62,1.4],[0.85,1.38],[0.8,1.0],[1.1,0.7],[1.15,0.0],[1.1,-0.6],[0.85,-0.95],[0.95,-1.3],[0.7,-1.35],[0.45,-1.05],[0,-1.15]]; s.moveTo(...pts[0]); for(const p of pts.slice(1)) s.lineTo(...p); for(const p of pts.slice(0,-1).reverse()) s.lineTo(-p[0],p[1]);
  const g=new THREE.ShapeGeometry(s); g.rotateX(-PI/2); return g; }

// the wagon road from Hays to the hunters' camp: the old road is flat slabs every 5 m (33o_range), which float and dig in on
// the range's slopes; a ribbon that follows the ground (and rides over each slab) lies on top of it
function g25Road(){ const pts=[[78,__C.HOZ+40],[86,__C.HOZ+200],[70,__C.HOZ+380],[40,__C.HOZ+600],[66,__C.HOZ+820],[52,__C.HOZ+1000],[60,__C.HOZ+1090]]; const pos=[], uv=[], idx=[]; let run=0;
  const groundAt=(x,z)=>(z>__C.RANGE.z0?__C.rangeH(x,z):0), drawn=(x,z)=>(z>__C.RANGE.z0?Math.max(gfxGroundY(x,z),__C.rangeH(x,z)):0);
  const U=[-1.6,-0.8,0,0.8,1.6], C=U.length;
  for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], L=Math.hypot(x1-x0,z1-z0), dx=(x1-x0)/L, dz=(z1-z0)/L, px=-dz, pz=dx; const steps=Math.ceil(L/1.0); const base=pos.length/3;
    for(let k=0;k<=steps;k++){ const s=k/steps*L, x=x0+dx*s, z=z0+dz*s;
      for(let c=0;c<C;c++){ const u=U[c], vx=x+px*u, vz=z+pz*u; pos.push(vx,drawn(vx,vz)+0.05,vz); uv.push((u+1.6)/3.2,(run+s)/6); }
      if(k<steps) for(let c=0;c<C-1;c++){ const a=base+k*C+c, b=a+C; idx.push(a,a+1,b, a+1,b+1,b); } }
    run+=L; }
  // the original slabs of 33o_range float where the drawn ground dips between height samples: sink them under the ribbon
  const segD=(x,z)=>{ let best=1e9; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], ex=x1-x0, ez=z1-z0, t=Math.max(0,Math.min(1,((x-x0)*ex+(z-z0)*ez)/(ex*ex+ez*ez))); best=Math.min(best,Math.hypot(x-x0-ex*t,z-z0-ez*t)); } return best; };
  let sunk=0; const wv=new THREE.Vector3(); scene.traverse(o=>{ if(!o.isMesh||o.material!==M.dirtFloor||!o.geometry?.attributes?.position) return; const P=o.geometry.attributes.position; o.updateMatrixWorld(); let ch=false;
    for(let i=0;i<P.count;i++){ wv.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(o.matrixWorld); if(wv.z<__C.HOZ+30||wv.z>__C.HOZ+1100||wv.x<20||wv.x>100) continue; if(segD(wv.x,wv.z)<3.3){ P.setY(i,P.getY(i)-0.5); ch=true; sunk++; } }
    if(ch){ P.needsUpdate=true; o.geometry.computeBoundingSphere(); } }); G25.sunk=sunk;
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  const t=T.dirt.clone(); t.repeat.set(1,1); t.needsUpdate=true; const m=new THREE.MeshStandardMaterial({map:t,color:0xb4a080,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n { float u=vMapUv.x; float r=exp(-pow((u-0.27)/0.06,2.0))+exp(-pow((u-0.73)/0.06,2.0)); float e=smoothstep(0.0,0.12,u)*smoothstep(1.0,0.88,u); float mid=exp(-pow((u-0.5)/0.09,2.0)); diffuseColor.rgb*=1.0-r*0.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.24,0.22,0.09),mid*0.5); diffuseColor.a=1.0; diffuseColor.rgb=mix(vec3(0.30,0.27,0.12),diffuseColor.rgb,e); }'); };
  const me=new THREE.Mesh(g,m); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); G25.road=me; }

function g25Build(){ g25Road(); const hg=g25HideGeo(); const hmat=new THREE.MeshStandardMaterial({color:0xd8c49a,roughness:0.9,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); const stake=new THREE.MeshStandardMaterial({color:0x8a6a44,roughness:1});
  const lay=(x,y,z,ry,sc)=>{ const m=new THREE.Mesh(hg,hmat); m.position.set(x,y+0.045,z); m.rotation.y=ry; m.scale.setScalar(sc); m.receiveShadow=true; scene.add(m); };
  if(typeof __C.RANGE!=='undefined'&&__C.RANGE.camp){ const C=__C.RANGE.camp, y=__C.rangeH(C.x,C.z); for(let i=0;i<8;i++) lay(C.x-12+(i%4)*3.2,y,C.z-10-Math.floor(i/4)*3.0,0.2+PI/2,1.22); }
  if(typeof __C.HAYS!=='undefined'&&__C.HAYS.camp){ const C=__C.HAYS.camp; for(let i=0;i<9;i++) lay(C.x+24+(i%3)*4.2,0,C.z+8+Math.floor(i/3)*4.4,PI/2,1.3); }
  // skeletons on the range
  const P=[]; const W=0xe0dace, G=0xcac2ae; GV.add(P,'sphL',W,0,0.18,0.95,0.17,0.14,0.26); for(const s of [-1,1]) GV.add(P,'cone',0x2a2420,s*0.2,0.24,0.92,0.04,0.22,0.04,0,0,s*1.25);
  GV.add(P,'cylL',G,0,0.12,0.05,0.05,1.6,0.05,PI/2,0,0); for(let r=0;r<9;r++){ const z=0.5-r*0.12; for(const s of [-1,1]) GV.add(P,'cylL',W,s*0.16,0.14,z,0.018,0.42,0.018,0,0,s*(1.1+r*0.04)); }
  GV.add(P,'sphL',G,0,0.1,-0.75,0.22,0.08,0.16); for(const [x,z,a] of [[0.35,0.4,0.6],[-0.4,-0.2,-1.2],[0.2,-1.1,0.3],[-0.3,-1.25,2.1]]) GV.add(P,'cylL',W,x,0.04,z,0.03,0.55,0.03,PI/2,a,0);
  const geo=mergeGeometries(P,false); P.forEach(g=>g.dispose()); const N=150; const im=new THREE.InstancedMesh(geo,GV.material(),N); const rnd=mulberry32(2525); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0;
  const spots=g8Spots((x,z)=>z>__C.HOZ+360); for(let i=0;i<N*3&&k<N&&spots.length;i++){ const s=spots[(rnd()*spots.length)|0]; if(Math.hypot(s[0]-__C.RANGE.camp.x,s[2]-__C.RANGE.camp.z)<25) continue; const sc=0.85+rnd()*0.3; m.compose(new THREE.Vector3(s[0],gfxGroundY(s[0],s[2])-0.02,s[2]),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.15,rnd()*6.3,(rnd()-0.5)*0.15)),new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k++,m); }
  im.count=0; G25.maxBones=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G25.bones=im; }
function g25Tick(dt){ if(!G25.bones) return; G25.t=(G25.t||0)-dt; if(G25.t<0){ G25.t=1; const y=curDate().getFullYear(); const n={1870:0,1871:5,1872:30,1873:80,1874:120,1875:90,1876:50,1877:25}[y]??(y<1870?0:15); G25.bones.count=Math.min(G25.maxBones,n); G25.bones.visible=n>0&&(GFX.place==='range'); }
  // a running herd raises dust
  if(GFX.place==='range'&&typeof __C.RANGE!=='undefined'&&__C.RANGE.herd&&__C.RANGE.herd.an){ const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&(typeof WINTER==='undefined'||WINTER.cover<0.1); if(!dry) return; G25.acc=(G25.acc||0)+dt; if(G25.acc<0.08) return; G25.acc=0; const an=__C.RANGE.herd.an;
    for(let j=0;j<24;j++){ const A=an[(Math.random()*an.length)|0]; if(!A||A.dead||!(A.v>4)) continue; g14Emit(G14.dust,A.x,__C.rangeH(A.x,A.z)+0.2,A.z,-Math.sin(A.h)*1.5,0.6,-Math.cos(A.h)*1.5,3.2,2); } } }
gfxPass('range','Pegged hides flesh side up, stampede dust, the bones of the slaughter',g25Build,g25Tick,1);
GFXX.range=G25;

/* ---- Pass 26, the Cheyenne camp: each lodge gets its two smoke flaps (the "ears" over the door, the feature that
   sets the Plains lodge apart) with the long poles that work them; the cover shows the seams between its thirteen to
   sixteen hides, the wooden lacing pins up the front, and the smoke-browned top; most covers stand plain, as most did,
   and two carry painted designs (the right to a painted lodge belonged to its family; the designs here are invented
   and kept simple). Smoke rises from the smoke holes, more in the cold and at mealtimes, and the camp's dogs lie about
   and wander. (Lodge facts: Plains Humanities Encyclopedia, Center of the West; doors face east.) ---- */
const G26={smoke:null,dogs:[],g:null};
function g26CoverTex(painted){ return ctex(512,512,(g,w,h)=>{ g.clearRect(0,0,w,h);
  const sg=g.createLinearGradient(0,0,0,h*0.45); sg.addColorStop(0,'rgba(40,28,18,0.85)'); sg.addColorStop(1,'rgba(40,28,18,0)'); g.fillStyle=sg; g.fillRect(0,0,w,h*0.45);
  g.strokeStyle='rgba(80,60,40,0.45)'; g.lineWidth=2; for(let i=0;i<14;i++){ const x=i/14*w+((i*37)%11); g.beginPath(); g.moveTo(x,0); g.lineTo(x+((i%3)-1)*8,h); g.stroke(); } for(const y of [h*0.35,h*0.62]){ g.beginPath(); g.moveTo(0,y); for(let x=0;x<=w;x+=32) g.lineTo(x,y+Math.sin(x*0.05)*6); g.stroke(); }
  g.fillStyle='rgba(120,90,60,0.9)'; for(let k=0;k<9;k++){ g.fillRect(w*0.5-3,h*0.18+k*h*0.055,6,10); }
  if(painted===1){ g.fillStyle='rgba(120,36,26,0.85)'; g.fillRect(0,h*0.84,w,h*0.16); g.fillStyle='rgba(230,215,180,0.9)'; for(let x=16;x<w;x+=40){ g.beginPath(); g.arc(x,h*0.92,8,0,7); g.fill(); } g.fillStyle='rgba(40,50,90,0.85)'; g.fillRect(0,h*0.04,w,h*0.07); }
  if(painted===2){ g.fillStyle='rgba(40,50,90,0.8)'; g.fillRect(0,h*0.86,w,h*0.14); g.fillStyle='rgba(176,122,40,0.9)'; for(let x=0;x<w;x+=48){ g.beginPath(); g.moveTo(x,h*0.86); g.lineTo(x+24,h*0.76); g.lineTo(x+48,h*0.86); g.fill(); } }
  }); }
function g26Dog(col){ const P=[], d=new THREE.Color(col).multiplyScalar(0.7).getHex(); GV.add(P,'sph',col,0,0.32,0,0.11,0.12,0.3); GV.add(P,'sph',col,0,0.42,0.3,0.075,0.075,0.09); GV.add(P,'cone',col,0,0.4,0.41,0.035,0.1,0.035,PI/2,0,0); for(const s of [-1,1]) GV.add(P,'cone',d,s*0.04,0.51,0.3,0.025,0.06,0.015);
  for(const [x,z] of [[-0.06,0.2],[0.06,0.2],[-0.06,-0.2],[0.06,-0.2]]) GV.add(P,'cylL',d,x,0.15,z,0.02,0.3,0.02); GV.add(P,'sph',d,0,0.36,-0.33,0.03,0.03,0.14,-0.8,0,0); const m=GV.mesh(P); m.userData.noAO=true; return m; }
function g26Build(){ if(typeof __C.CAMPG==='undefined'||!__C.CAMPG||!__C.LODGES.length) return; const paintHex=[0x8a3a24,0x2a3a6a,0x3a2a1a,0xb07a28];
  __C.CAMPG.traverse(o=>{ if(o.isMesh&&o.material&&o.material.color&&paintHex.includes(o.material.color.getHex())) o.visible=false; }); // the band on every lodge goes
  const g=new THREE.Group(); __C.CAMPG.add(g); G26.g=g; const cone=new THREE.ConeGeometry(2.535,6.0,24,1,true); cone.translate(0,3.0,0);
  const mats=[0,1,2].map(k=>new THREE.MeshStandardMaterial({map:g26CoverTex(k),transparent:true,depthWrite:false,roughness:0.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  const P=[]; const pole=0x8a6a48, hide=0xcdb68a;
  __C.LODGES.forEach((L,i)=>{ const sh=new THREE.Mesh(cone,mats[i===2?1:i===6?2:0]); sh.position.set(L.x,L.y,L.z); sh.rotation.y=-PI/2; sh.userData.noAO=true; sh.renderOrder=1; g.add(sh);
    // the smoke flaps over the door (+x is east, the door side), open, and their poles reaching back to the ground behind
    for(const s of [-1,1]){ GV.add(P,'box',hide,L.x+0.42,L.y+5.0,L.z+s*0.38,0.04,1.5,0.62,0,s*0.35,-0.12); const tip=[L.x+0.55,L.y+5.85,L.z+s*0.75], foot=[L.x-1.6,L.y,L.z+s*3.1]; const dx=tip[0]-foot[0], dy=tip[1]-foot[1], dz=tip[2]-foot[2]; const len=Math.hypot(dx,dy,dz);
      const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize()); const e=new THREE.Euler().setFromQuaternion(q); GV.add(P,'cylL',pole,(tip[0]+foot[0])/2,(tip[1]+foot[1])/2,(tip[2]+foot[2])/2,0.035,len,0.035,e.x,e.y,e.z); }
    GV.add(P,'box',0x6a5038,L.x+2.32,L.y+1.05,L.z,0.05,0.25,0.95); });
  const fm=GV.mesh(P); if(fm) g.add(fm);
  G26.smoke=g14Pool(500,0x9a948a,6,6,0.24);
  const cols=[0x3a3028,0xb8a888,0x6a5a48,0x8a7a62,0x2a2420]; for(let i=0;i<6;i++){ const m=g26Dog(cols[i%cols.length]); g.add(m); const a=i*1.1; G26.dogs.push({m,x:__C.CC.x+Math.cos(a)*12,z:__C.CC.z+Math.sin(a)*12,tx:0,tz:0,t:Math.random()*20,lie:i%2,sp:0}); } }
function g26Tick(dt){ if(!G26.g) return; const p=player.pos; if(!__C.CAMPG.visible||Math.hypot(p.x-__C.CC.x,p.z-__C.CC.z)>220) return;
  const h=curHour(), cold=gfxCold(); const meal=(h>5.5&&h<8.5)||(h>16.5&&h<19.5); const rate=(cold>0.4?1:0.3)+(meal?0.8:0); G26.acc=(G26.acc||0)+dt*rate*2;
  while(G26.acc>1){ G26.acc--; const L=__C.LODGES[(Math.random()*__C.LODGES.length)|0]; g14Emit(G26.smoke,L.x+0.15,L.y+6.1,L.z,0,0.6,0,0.5,1); }
  g14Step(G26.smoke,dt,0.3);
  for(const D of G26.dogs){ D.t+=dt; if(D.lie){ D.m.rotation.z=1.3; D.m.position.set(D.x,__C.rangeH(D.x,D.z)+0.1,D.z); if(Math.random()<dt*0.01) D.lie=0; continue; } D.m.rotation.z=0;
    if(D.sp<=0||Math.hypot(D.tx-D.x,D.tz-D.z)<0.5){ const a=Math.random()*PI*2, r=6+Math.random()*24; D.tx=__C.CC.x+Math.cos(a)*r; D.tz=__C.CC.z+Math.sin(a)*r; D.sp=Math.random()<0.3?2.5:0.9; if(Math.random()<0.2){ D.lie=1; continue; } }
    const dx=D.tx-D.x, dz=D.tz-D.z, d=Math.hypot(dx,dz)||1; const pd=Math.hypot(p.x-D.x,p.z-D.z); if(pd<6){ D.m.rotation.y=Math.atan2(p.x-D.x,p.z-D.z); D.m.position.y=__C.rangeH(D.x,D.z); continue; }
    D.x+=dx/d*D.sp*dt; D.z+=dz/d*D.sp*dt; D.m.rotation.y=Math.atan2(dx,dz); D.m.position.set(D.x,__C.rangeH(D.x,D.z)+Math.abs(Math.sin(D.t*9))*0.03*D.sp,D.z); } }
gfxPass('cheyenne','Smoke flaps, hide covers, lodge smoke and camp dogs at the Cheyenne camp',g26Build,g26Tick,1);
GFXX.cheyenne=G26;

/* ---- Pass 27, Abilene and Kansas City: while the Texas trade holds Abilene (the drive seasons of 1870 and 1871; the
   trade leaves for Newton and Ellsworth in 1872, 33tg_history), the dust of the herds held on the grass round town
   hangs over the horizon on dry days. In Kansas City's West Bottoms, Plankington & Armour's packing house steams and
   smokes, hardest in the winter pork-packing season (November to March), and the Bottoms' chimneys burn soft coal,
   so their smoke runs darker than prairie wood smoke. ---- */
const G27={dust:[],pack:null,steam:null,coal:null,kcStacks:[]};
function g27Build(){ const tex=ctex(256,128,(g,w,h)=>{ g.clearRect(0,0,w,h); const r=mulberry32(27); for(let i=0;i<60;i++){ const x=w*0.1+r()*w*0.8, y=h*0.35+r()*h*0.5, rr=14+r()*34; const gr=g.createRadialGradient(x,y,0,x,y,rr); gr.addColorStop(0,'rgba(200,170,120,0.32)'); gr.addColorStop(1,'rgba(200,170,120,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); } });
  if(XT.abilene&&XT.abilene.root){ for(let i=0;i<3;i++){ const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:0,fog:true})); const a=PI*0.15+i*0.7, r=380+i*60; m.position.set(Math.cos(a)*r,24,__C.AZ+Math.sin(a)*r); m.scale.set(140+i*30,46,1); m.userData.ph=i*2; XT.abilene.root.add(m); G27.dust.push(m); } }
  G27.steam=g14Pool(300,0xf0f2f4,3.5,5,0.4); G27.coal=g14Pool(600,0x4a4644,8,7,0.28);
  const pa=BUILDINGS.find(b=>/Plankington/.test(b.name||'')); if(pa&&pa.M){ const h=(pa.frontH||pa.h||6); G27.pack=[new THREE.Vector3(-pa.w*0.25,h+3,pa.d*0.6).applyMatrix4(pa.M),new THREE.Vector3(pa.w*0.2,h+1.5,pa.d*0.4).applyMatrix4(pa.M)]; }
  for(const b of BUILDINGS){ if(b.town!=='kc'||!b.M||G27.kcStacks.length>10||/Plankington/.test(b.name||'')) continue; if(((b.x*7+b.d*3)|0)%3) continue; G27.kcStacks.push(new THREE.Vector3((b.w||6)*0.2,(b.h||4.5)+1.2,(b.d||10)*0.7).applyMatrix4(b.M)); } }
function g27Tick(dt){ const w=GFX.place, y=curDate().getFullYear(), md=__C.seasMD(); const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.3;
  const herds=w==='abilene'&&y<=1871&&md>=601&&md<=1020&&dry; for(const m of G27.dust){ const want=herds?0.55*(1-__C.nightF*0.8):0; m.material.opacity+=(want-m.material.opacity)*Math.min(1,dt*0.3); m.visible=m.material.opacity>0.01; m.userData.ph+=dt*0.05; m.scale.x=150+Math.sin(m.userData.ph)*20; m.material.rotation=Math.sin(m.userData.ph*0.7)*0.03; }
  if(w==='kc'){ G27.acc=(G27.acc||0)+dt; if(G27.acc>0.15){ G27.acc=0; const pork=md>=1101||md<=331; const h=curHour(); const work=h>5&&h<19;
      if(G27.pack&&work){ const [a,b]=G27.pack; g14Emit(G27.coal,a.x,a.y,a.z,GW.x*GW.speed*0.4,1.2,GW.z*GW.speed*0.4,1.1,pork?3:1); g14Emit(G27.steam,b.x,b.y,b.z,0,1.5,0,0.8,pork?3:1); }
      for(const s of G27.kcStacks) if(Math.random()<((h>5&&h<9)||(h>16&&h<20)||md>=1015||md<=331?0.5:0.15)) g14Emit(G27.coal,s.x,s.y,s.z,GW.x*GW.speed*0.4,0.8,GW.z*GW.speed*0.4,0.6,1); } }
  g14Step(G27.coal,dt,0.25); g14Step(G27.steam,dt,1.0); }
gfxPass('eastern','Herd dust over Abilene, packing-house steam and coal smoke in Kansas City',g27Build,g27Tick,1);
GFXX.eastern=G27;

/* ---- Pass 28, the Missouri and St. Louis: the St. Louis levee is relaid as it was, in granite paving blocks set
   upright in rows for the drays' footing (the NPS riverfront marker; the round cobbles it had before belong to older
   eastern streets); the packet's chimneys pour softer, spreading wood smoke and, after dark, throw sparks, as wood-fired
   boats did; and the side wheels throw spray and foam where the buckets bite the water. ---- */
const G28={smoke:null,sparks:null,spray:null};
function g28Setts(){ const t=typeof __C.RVB!=='undefined'&&__C.RVB.cobble&&__C.RVB.cobble.map; if(!t||!t.image||!t.image.getContext) return false; const c=t.image, g=c.getContext('2d'), w=c.width, h=c.height; const r=mulberry32(1866);
  g.fillStyle='#4a463f'; g.fillRect(0,0,w,h); const bh=h/16; for(let row=0;row<16;row++){ let x=-(r()*20); while(x<w){ const bw=18+r()*16; const v=110+r()*45|0, tint=r()*10-5; g.fillStyle=`rgb(${v+tint|0},${v|0},${v-6-tint|0})`; g.fillRect(x+1.2,row*bh+1.2,bw-2.4,bh-2.4);
      for(let k=0;k<5;k++){ g.fillStyle=`rgba(${r()<0.5?40:210},${r()<0.5?40:205},${r()<0.5?40:200},0.25)`; g.fillRect(x+2+r()*(bw-5),row*bh+2+r()*(bh-5),1+r()*2,1+r()*2); }
      const gr=g.createLinearGradient(0,row*bh,0,row*bh+bh); gr.addColorStop(0,'rgba(255,255,255,0.08)'); gr.addColorStop(1,'rgba(0,0,0,0.18)'); g.fillStyle=gr; g.fillRect(x+1.2,row*bh+1.2,bw-2.4,bh-2.4); x+=bw; } }
  t.needsUpdate=true; const m=__C.RVB.cobble; if(m.normalMap&&typeof normalFromCanvas==='function'){ const n=normalFromCanvas(c,3.2); n.repeat.copy(m.normalMap.repeat); n.offset.copy(m.normalMap.offset); m.normalMap=n; m.needsUpdate=true; } return true; }
function g28Build(){ G28.setts=g28Setts(); G28.smoke=g14Pool(900,0x5a5652,10,9,0.3); G28.sparks=g14Pool(240,0xffa040,1.6,0.4,0.95); G28.sparks.p.material.blending=THREE.AdditiveBlending; G28.spray=g14Pool(500,0xf2f4f2,1.2,3,0.45); }
function g28Tick(dt){ if(!G28.setts) G28.setts=g28Setts(); const R=typeof __C.RVG!=='undefined'?__C.RVG:null; const H=R&&R.H; if(!H||!(typeof __C.RVX!=='undefined'&&(__C.RVX.on||__C.RVX.at))){ g14Step(G28.smoke,dt,0.2); g14Step(G28.spray,dt,1.5); return; }
  const running=__C.RVX.phase==='run'; const dock=__C.RVX.phase==='dock'; const night=__C.nightF>0.45;
  for(const m of (R.smoke||[])) if(m.visible) m.material.opacity=0; // the old puffs keep their clock; the new smoke is drawn
  G28.acc=(G28.acc||0)+dt*(running?26:dock?6:12); while(G28.acc>1){ G28.acc--; for(const at of H.smoke){ g14Emit(G28.smoke,at.x+(Math.random()-0.5)*0.5,at.y,at.z,0.3,running?2.4:1.4,running?2.5:0.6,1.4,1); if(night&&running&&Math.random()<0.25) g14Emit(G28.sparks,at.x,at.y+0.3,at.z,(Math.random()-0.5)*2,3+Math.random()*3,1+Math.random(),0.06,1); } }
  if(running){ G28.sacc=(G28.sacc||0)+dt*40; while(G28.sacc>1){ G28.sacc--; for(const s of [-1,1]){ const x=s*(__C.RVPB.x0+__C.RVPB.x1)/2+(Math.random()-0.5)*3.5, z=__C.RVZ+__C.RVPB.cz+3.2+Math.random()*1.5; g14Emit(G28.spray,x,0.35,z,s*(0.5+Math.random()),1.6+Math.random()*1.6,2.5+Math.random()*2,0.5,1); } } }
  g14Step(G28.smoke,dt,0.2); g14Step(G28.spray,dt,1.5); const S=G28.sparks; for(let i=0;i<S.N;i++){ if(S.age[i]<S.life) S.vel[i*3+1]-=dt*5; } g14Step(S,dt,0.4); S.p.material.uniforms.uDay.value=1;
  for(let i=0;i<G28.spray.N;i++){ if(G28.spray.age[i]<G28.spray.life) G28.spray.vel[i*3+1]-=dt*7; } }
gfxPass('river','Granite setts on the St. Louis levee, steamboat smoke, sparks and paddle spray',g28Build,g28Tick,1);
GFXX.river=G28;

/* ---- Pass 29, Colorado and every chimney: the round grey puffs that stood for chimney smoke everywhere (Bluestem's
   stoves, the camps, Fort Laramie, the Cheyenne camp, the Black Hawk mills) become soft smoke that spreads and leans
   with the wind; the stamp mills and Hill's smelter at Black Hawk work day and night and smoke accordingly (the Boston
   and Colorado smelter ran from 1868 on Gilpin County ore); and the mine shaft houses on Central City's stripped hills
   show a lantern at night where the shifts go down. ---- */
const G29={smoke:null,mill:null,lamps:null};
function g29Build(){ G29.smoke=g14Pool(1100,0xb4b0a8,6.5,7,0.22); G29.mill=g14Pool(600,0x7a746a,10,9,0.26);
  // lanterns at the four big shaft houses (the mine table of 33zf_gold)
  const L=[]; try{ for(const [k,x,lz] of [['gregory',-96,-150],['bobtail',-70,20],['gunnell',120,-330],['kansas',-130,-420]]){ const z=__C.GZ+lz, y=__C.goldH(x,z); L.push([x,y+3.2,z]); } }catch(e){}
  if(L.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(L.flat(),3)); const m=new THREE.PointsMaterial({color:0xffc070,size:0.9,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}); G29.lamps=new THREE.Points(g,m); G29.lamps.frustumCulled=false; scene.add(G29.lamps); } }
function g29Tick(dt){ const p=player.pos, h=curHour();
  // every emitter: hide the old puffs, draw soft smoke at the same places and hours
  if(typeof PUFFS!=='undefined') for(const s of PUFFS) if(s.visible) s.material.opacity=0;
  G29.acc=(G29.acc||0)+dt; if(G29.acc>0.2){ G29.acc=0; for(const e of (typeof EMITTERS!=='undefined'?EMITTERS:[])){ if(h<e[3]||h>e[4]) continue; if(Math.abs(e[0]-p.x)>220||Math.abs(e[2]-p.z)>220) continue; g14Emit(G29.smoke,e[0],e[1],e[2],GW.x*GW.speed*0.3,0.8,GW.z*GW.speed*0.3,0.7,1); } }
  // the Black Hawk mills and smelter
  if(GFX.place==='gold'&&typeof __C.GC!=='undefined'&&__C.GC.mills){ G29.macc=(G29.macc||0)+dt*6; while(G29.macc>1){ G29.macc--; const M2=__C.GC.mills[(Math.random()*__C.GC.mills.length)|0]; if(!M2) break; g14Emit(G29.mill,M2.x+(Math.random()-0.5)*8,__C.goldH(M2.x,M2.z)+14,M2.z,GW.x*GW.speed*0.5,1.3,GW.z*GW.speed*0.5,1.6,1); } }
  if(G29.lamps){ G29.lamps.visible=GFX.place==='gold'; G29.lamps.material.opacity=clamp((__C.nightF-0.3)*2,0,1)*(0.85+0.15*Math.sin(GFX.t*5)); }
  g14Step(G29.smoke,dt,0.3); g14Step(G29.mill,dt,0.2); }
gfxPass('colorado','Soft chimney smoke everywhere, Black Hawk mill smoke, shaft lanterns',g29Build,g29Tick,1);
GFXX.colorado=G29;

/* ---- Pass 30, Cheyenne, Camp Carlin, the freight road and Fort Laramie: the Laramie River runs through a valley the
   emigration had already stripped of its cottonwoods (the NPS handbook: the fort "dominated the then treeless valley
   from bluff to bluff"; the emigrant years cut the streamside timber), so the riverside grove gives way to low
   sandbar willow along the banks. And on the high plains the wind is the thing: when it blows hard and the ground is
   dry, sheets of dust and grit stream low across Cheyenne, the freight road, Fort Laramie and the Denver plain. ---- */
const G30={hidden:0,willow:null,streak:null};
function g30Build(){ if(typeof __C.FLZ==='undefined') return;
  scene.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh||(o.material!==M.leaf&&o.material!==M.bark)) return; if(!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const b=o.geometry.boundingBox; const cz=(b.min.z+b.max.z)/2+o.position.z, w=b.max.x-b.min.x;
    if(Math.abs(cz-(__C.FLZ+150))<45&&w>400&&(b.max.z-b.min.z)<80) { o.visible=false; G30.hidden++; } });
  const P=[]; for(let k=0;k<9;k++){ const a=k*0.7; GV.add(P,'cylL',0x6a5a40,Math.cos(a)*0.2,0.7,Math.sin(a)*0.2,0.025,1.4,0.025,Math.sin(a)*0.25,0,Math.cos(a)*0.25); GV.add(P,'sphL',k%2?0x7a8a52:0x6a7a46,Math.cos(a)*0.32,1.25,Math.sin(a)*0.32,0.32,0.5,0.32); }
  const geo=mergeGeometries(P,false); P.forEach(g=>g.dispose()); const N=160; const im=new THREE.InstancedMesh(geo,GV.material().clone(),N); const r=mulberry32(3030); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0;
  for(let i=0;i<N;i++){ const x=-320+r()*640, z=__C.FLZ+150+(r()<0.5?-1:1)*(8.6+r()*5); const s=0.7+r()*0.9; m.compose(new THREE.Vector3(x,0,z),q.setFromEuler(new THREE.Euler(0,r()*6.3,0)),new THREE.Vector3(s,s*(0.8+r()*0.6),s)); im.setMatrixAt(k++,m); }
  im.count=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G30.willow=im;
  G30.streak=g14Pool(700,0xc0aa86,1.8,2.5,0.18); }
function g30Tick(dt){ if(G30.willow){ const d=__C.seasDoy(); const k=d<110||d>300?1:d>270?(d-270)/30:0; G30.willow.material.color.setRGB(lerp(1,1.4,k),lerp(1,0.95,k),lerp(1,0.75,k)); G30.willow.visible=GFX.place==='fort'; }
  const plains=['cheyenne','road','fort','denver','ride'].includes(GFX.place); const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.3&&(typeof WINTER==='undefined'||WINTER.cover<0.1);
  if(plains&&dry&&GW.speed>0.7&&!GL3.inB){ const p=player.pos; G30.acc=(G30.acc||0)+dt*90*(GW.speed-0.6); while(G30.acc>1){ G30.acc--; const across=(Math.random()-0.5)*70, back=25+Math.random()*10; const x=p.x-GW.x*back-GW.z*across, z=p.z-GW.z*back+GW.x*across; const sp=9+GW.speed*8;
      g14Emit(G30.streak,x,0.15+Math.random()*1.2,z,GW.x*sp,0.1,GW.z*sp,0.9,1); } }
  g14Step(G30.streak,dt,0.05); }
gfxPass('wyoming','A treeless Laramie valley with willow on the banks; wind-driven dust on the high plains',g30Build,g30Tick,1);
GFXX.wyoming=G30;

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
function g2Night(){ return clamp(((typeof __C.nightF!=='undefined'?__C.nightF:0)-0.28)/0.35,0,1); }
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
function g2Walker(parent,path,look,o={}){ const f=__C.makePerson(look); f.root.userData.noAO=true; parent.add(f.root); const w={f,path,o,u:o.u??Math.random(),dir:1,speed:o.speed||1.15,wait:0,prop:null,len:0,seg:[]};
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
function g2SetWatch(){ if(typeof __C.RVG==='undefined') return; const S=__C.RVG.set; if(S===G2.set) return; G2.set=S; G2.stop=S?__C.RVX.stop:null; if(!S||!G2.stop) return;
  const st=G2.stop, T=st.kind==='land'?(st.town||{}):{bd:999,bh:0}, dn=__C.rvSideT(st.geo||'S'), zS=__C.RVZ-44; const ctx={S,st,T,dn,zS,zAt:dd=>zS-dd,yAt:dd=>st.kind==='land'?__C.rvTownY(T,dd):__C.rvProfile('wood',dd),W0:st.kind==='land'?(T.big?150:70):30,stl:st.id==='stl',rnd:mulberry32((st.mile*131|0)+31)};
  G2.ctx=ctx; for(const fn of G2.setFns){ try{ fn(ctx); }catch(e){ console.warn('set dresser',e); } } }
// an instanced pile: one unit shape from GV parts, set at many matrices
function g2Inst(parent,parts,mats){ const geo=mergeGeometries(parts,false); parts.forEach(x=>x.dispose()); const im=new THREE.InstancedMesh(geo,GV.material(),mats.length); mats.forEach((m,i)=>im.setMatrixAt(i,m)); im.castShadow=true; im.receiveShadow=true; parent.add(im); return im; }
function g2OnRiver(){ return typeof __C.RVX!=='undefined'&&GFX.place==='river'&&(__C.RVX.on||__C.RVX.at); }
// looks for workmen and townspeople, drawn from period colors
function g2Look(r,kind){ const pick2=a=>a[Math.floor(r()*a.length)]; const skin=pick2([0xd9a882,0xc89870,0xe0b090,0x8a5a3a,0x6a4428,0xb07a52]);
  if(kind==='rouster') return {skin,coat:pick2([0x5a4a3a,0x4a4038,0x6a5a48]),shirt:pick2([0xc8b8a0,0x8a6a4a,0xa84a3a,0x6a7a8a]),pants:pick2([0x3a3a2a,0x4a4032,0x2a2a2a]),hat:pick2(['slouch','cap','slouch']),hatC:pick2([0x3a3022,0x2a2a2a,0x5a4a3a]),noCoat:1,hair:0x1a1410};
  if(kind==='lady') return {skin,dress:pick2([0x4a2a3a,0x2a3a4a,0x5a4a3a,0x3a4a3a]),hat:'bonnet',hatC:pick2([0x2a2a2a,0x6a4a3a]),hair:pick2([0x3a2a1a,0x6a4a2a])};
  return {skin,coat:pick2([0x2a2a2e,0x3a3428,0x4a4038,0x2a3242]),vest:pick2([0x3a3026,0x5a4a38]),shirt:0xe8e2d4,pants:pick2([0x3a3a3a,0x4a4032,0x2a2a30]),hat:pick2(['bowler','top','slouch','bowler']),hatC:pick2([0x1a1a1a,0x2a2420,0x4a3a2a]),beard:pick2(['mus','full',null,'mus']),hair:pick2([0x3a2a1a,0x1a1410,0x6a4a2a])}; }
function g2KitBuild(){ }
function g2KitTick(dt){ G2.t+=dt; g2SetWatch(); g2LampTick(dt); g2WalkTick(dt); }
gfxPass('kit2','Helpers for the city and river passes: lamps, walkers, the landing watch',g2KitBuild,g2KitTick,1);
GFXX.kit2=G2;
G2.dbg={leave:()=>{ __C.rvLeave(); if(__C.RVX.anim) __C.RVX.anim.t=0.97; return __C.RVX.phase; },rv:()=>({RVX:__C.RVX,RVG:__C.RVG,RVB:__C.RVB})};

/* ---- Pass 31, the Missouri's water: the "Big Muddy" moves. Boils of silt-laden water well up as smooth, paler domes
   that spread and fade (the river's "boils"); current seams and drift lines run with the flow; the surface takes the
   sky at a low angle and throws a broken glitter of sun; rain pocks it with rings. The water stays the silt-brown of
   33zq; only its surface comes alive. Every pattern rides the same flow the banks are slid by, so it moves with the
   current past the boat. ---- */
const G31={u:{uT:{value:0},uFlow:{value:new THREE.Vector2()},uDir:{value:new THREE.Vector2(0,1)},uSky:{value:new THREE.Color(0.55,0.65,0.8)},uRain:{value:0},uNight:{value:0},uSunD:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color(1,1,1)}},done:null};
const G2_N=`float g2h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float g2n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(g2h(i),g2h(i+vec2(1.0,0.0)),u.x),mix(g2h(i+vec2(0.0,1.0)),g2h(i+vec2(1.0,1.0)),u.x),u.y); }\n`;
// a shader patch that keeps any earlier patch, adds a world-position varying once, and its own uniforms
function g2Patch(m,key,uni,frag,emis,rough){ if(!m||m.userData[key]) return; m.userData[key]=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r); Object.assign(sh.uniforms,uni||{});
    if(!sh.vertexShader.includes('varying vec3 vPW;')) sh.vertexShader='varying vec3 vPW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    const decl=Object.entries(uni||{}).map(([k,v])=>'uniform '+(v.value&&v.value.isColor?'vec3':v.value&&v.value.isVector3?'vec3':v.value&&v.value.isVector2?'vec2':'float')+' '+k+';').join('\n');
    let fs=sh.fragmentShader; if(!fs.includes('varying vec3 vPW;')) fs='varying vec3 vPW;\n'+fs; if(!fs.includes('float g2h(')) fs=G2_N+fs; fs=decl+'\n'+fs;
    if(frag) fs=fs.replace('#include <map_fragment>','#include <map_fragment>\n'+frag); if(rough&&fs.includes('#include <roughnessmap_fragment>')) fs=fs.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough);
    if(emis) fs=fs.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+emis); sh.fragmentShader=fs; };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|'+key; m.needsUpdate=true; }
const G31_PAT=`vec2 wp=vec2(vPW.x+uFlow.x,vPW.z+uFlow.y); vec2 fd=normalize(uDir); vec2 fp=vec2(-fd.y,fd.x);
  vec2 bc=floor(wp/22.0); vec2 bq=fract(wp/22.0)-0.5; float bh=g2h(bc*1.7+3.1); vec2 bj=vec2(g2h(bc+5.3),g2h(bc+9.1))*0.5-0.25; float bph=fract(uT/(14.0+bh*10.0)+bh); float bd=length(bq-bj); float br=bph*0.42;
  float boil=step(0.5,bh)*smoothstep(br+0.02,br-0.05,bd)*(1.0-bph); float bring=step(0.5,bh)*exp(-pow((bd-br)/0.025,2.0))*(1.0-bph);
  float seam=g2n(vec2(dot(wp,fp)*0.32,dot(wp,fd)*0.018)); float drift=smoothstep(0.80,0.84,seam)*(0.5+0.5*g2n(wp*vec2(0.9,0.6)));`;
const G31_FRAG=`{ `+G31_PAT+` float l=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.56,0.46,0.34)*(l/0.42),boil*0.55)*(1.0+boil*0.07);
  diffuseColor.rgb*=1.0-bring*0.12; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72,0.64,0.52),drift*0.45);
  vec2 rc=floor(vPW.xz/1.3); vec2 rq=fract(vPW.xz/1.3)-0.5; float rph=fract(uT*1.3+g2h(rc)); float rr=length(rq-(vec2(g2h(rc+2.0),g2h(rc+7.0))-0.5)*0.4); diffuseColor.rgb*=1.0-uRain*exp(-pow((rr-rph*0.45)/0.03,2.0))*(1.0-rph)*0.35; }`;
const G31_EMIS=`{ `+G31_PAT+` vec3 V=normalize(cameraPosition-vPW); float g=g2n(wp*1.7+uT*vec2(0.3,0.4))-0.5; float g2=g2n(wp*5.3-uT*vec2(0.5,0.2))-0.5; vec3 N=normalize(vec3(g*0.35+g2*0.2,1.0,g2*0.35-g*0.2)*mix(1.0,0.4,boil));
  vec3 Rv=reflect(-V,N); float sp=pow(max(dot(Rv,normalize(uSunD)),0.0),220.0); float fres=pow(1.0-max(V.y,0.0),4.0);
  totalEmissiveRadiance+=uSunC*sp*(1.6+2.0*step(0.6,g2n(wp*9.0+uT)))*(1.0-uNight)*(1.0-uRain*0.7); totalEmissiveRadiance+=uSky*fres*0.1*(1.0-uNight*0.85)*(1.0-boil*0.3); }`;
function g31Build(){}
function g31Tick(dt){ if(typeof __C.RVB==='undefined'||!__C.RVB.wmat) return; const U=G31.u; if(G31.done!==__C.RVB.wmat){ G31.done=__C.RVB.wmat; if(__C.RVB.wmat.isMeshStandardMaterial){ __C.RVB.wmat.roughness=0.5; g2Patch(__C.RVB.wmat,'g31',U,G31_FRAG,G31_EMIS); } }
  if(!g2OnRiver()) return; U.uT.value+=dt; const o=__C.RVB.wtex.offset; U.uFlow.value.set(o.x*31.82,-o.y*31.82); const ph=typeof __C.RVX!=='undefined'?__C.RVX.PHI:0; const fl=__C.RVX.dir==='down'?1:-1; U.uDir.value.set(Math.sin(ph)*fl+1e-4,-Math.cos(ph)*fl);
  if(scene.fog&&scene.fog.color) U.uSky.value.copy(scene.fog.color).lerp(new THREE.Color(0.45,0.6,0.85),0.4).multiplyScalar(0.7); U.uRain.value=typeof WEATHER!=='undefined'?clamp(WEATHER.k,0,1):0; U.uNight.value=typeof __C.nightF!=='undefined'?__C.nightF:0;
  U.uSunD.value.copy(sun.position).sub(sun.target.position).normalize(); U.uSunC.value.copy(sun.color).multiplyScalar(Math.min(1.4,sun.intensity*0.45)); }
gfxPass('missouri','The Missouri moving: boils, seams, glitter, sky and rain rings',g31Build,g31Tick,1);
GFXX.missouri=G31;

/* ---- Pass 32, the wake: the wheels churn the river into a wide trail of yellowish foam that spreads, breaks up and
   drifts astern with the current, fading over half a minute, and the bow throws two waves that run out at an angle
   and keep running after the boat has passed. A boat backing or lying at the bank leaves none. ---- */
const G32={N:420,i:0,im:null,fade:null,vel:null,age:null,sc:null,pos:null,bow:[],acc:0,lastF:null};
function g32Build(){ const tex=ctex(128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<70;i++){ const x=w/2+(Math.random()-0.5)*w*0.7, y=h/2+(Math.random()-0.5)*h*0.7, r=4+Math.random()*16; const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(236,226,204,0.55)'); gr.addColorStop(1,'rgba(236,226,204,0)'); g.fillStyle=gr; g.fillRect(x-r,y-r,r*2,r*2); } });
  const geo=new THREE.PlaneGeometry(1,1); geo.rotateX(-PI/2); const N=G32.N; G32.fade=new THREE.InstancedBufferAttribute(new Float32Array(N),1); geo.setAttribute('aFade',G32.fade);
  const m=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  m.onBeforeCompile=sh=>{ sh.vertexShader='attribute float aFade; varying float vFade;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFade=aFade;'); sh.fragmentShader='varying float vFade;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=vFade;'); };
  const im=new THREE.InstancedMesh(geo,m,N); im.frustumCulled=false; im.userData.noAO=true; im.count=N; G32.im=im; G32.pos=new Float32Array(N*3); G32.vel=new Float32Array(N*2); G32.age=new Float32Array(N).fill(99); G32.sc=new Float32Array(N); im.visible=false; scene.add(im);
  // the bow waves: long strips whose foam runs outward
  const bt=ctex(64,512,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<260;i++){ const y=Math.random()*h, x=w*0.5+(Math.random()-0.5)*w*0.5; g.fillStyle='rgba(232,224,206,'+(0.35*Math.random()).toFixed(2)+')'; g.beginPath(); g.ellipse(x,y,2+Math.random()*4,4+Math.random()*10,0,0,7); g.fill(); } }); bt.wrapS=bt.wrapT=THREE.RepeatWrapping; bt.repeat.set(1,4); G32.bt=bt;
  const bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); G32.bm=bm;
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(2.2,60),bm); q.rotation.order='YXZ'; q.rotation.set(-PI/2,s*0.36,0); q.userData.s=s; q.visible=false; scene.add(q); G32.bow.push(q); } }
function g32Tick(dt){ const on=g2OnRiver()&&typeof __C.RVB!=='undefined'&&__C.RVB.wmat; G32.im.visible=!!on; for(const q of G32.bow) q.visible=!!on; if(!on){ G32.lastF=null; return; }
  const F=GFXX.missouri.u.uFlow.value; let vx=0, vz=0; if(G32.lastF&&dt>0){ vx=-(F.x-G32.lastF.x)/dt; vz=-(F.y-G32.lastF.y)/dt; } G32.lastF=(G32.lastF||new THREE.Vector2()).copy(F); const sp=Math.hypot(vx,vz);
  const running=__C.RVX.phase==='run'&&sp>1.2; G32.acc+=running?dt*26:0; while(G32.acc>1){ G32.acc--; const s=Math.random()<0.5?-1:1; const i=G32.i=(G32.i+1)%G32.N; G32.pos[i*3]=s*(7.7+(Math.random()-0.5)*3.2); G32.pos[i*3+1]=0.05+Math.random()*0.01; G32.pos[i*3+2]=__C.RVZ+__C.RVPB.cz+5+Math.random()*2; G32.vel[i*2]=s*(0.4+Math.random()*0.6); G32.vel[i*2+1]=0; G32.age[i]=0; G32.sc[i]=2.2+Math.random()*1.6; }
  const mx=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), v=new THREE.Vector3(), sc=new THREE.Vector3();
  for(let i=0;i<G32.N;i++){ const a=G32.age[i]; if(a>32){ G32.fade.array[i]=0; continue; } G32.age[i]=a+dt; G32.pos[i*3]+=(vx+G32.vel[i*2])*dt; G32.pos[i*3+2]+=vz*dt; G32.vel[i*2]*=Math.max(0,1-dt*0.4);
    const s=G32.sc[i]*(1+a*0.22); G32.fade.array[i]=Math.min(1,a*3)*Math.max(0,1-a/32)*0.85; mx.compose(v.set(G32.pos[i*3],G32.pos[i*3+1],G32.pos[i*3+2]),q.setFromEuler(e.set(0,i*1.7,0)),sc.set(s,1,s*1.3)); G32.im.setMatrixAt(i,mx); }
  G32.im.instanceMatrix.needsUpdate=true; G32.fade.needsUpdate=true;
  const k=clamp((sp-1.2)/3,0,1)*(running?1:0); G32.bm.opacity+=(k*0.8-G32.bm.opacity)*Math.min(1,dt); G32.bt.offset.y-=dt*sp/15;
  for(const b of G32.bow){ const s=b.userData.s; b.position.set(s*(6+Math.sin(0.36)*28),0.055,__C.RVZ-30+Math.cos(0.36)*28); } }
gfxPass('wake','A spreading foam trail astern and running bow waves',g32Build,g32Tick,1);
GFXX.wake=G32;

/* ---- Pass 33, water off the wheels: each bucket that lifts out of the river behind the shaft pours a sheet of water
   back down, the falling water breaks into drops and mist, and on a cool morning the mist hangs over the wake. The
   pour follows the turn of the wheels: none at the bank, a trickle on a slow bell, a curtain at full speed. ---- */
const G33={pour:null,mist:null,acc:0};
function g33Build(){ G33.pour=g14Pool(700,0xe8e4d8,0.9,1.2,0.6); G33.mist=g14Pool(260,0xf4f4f0,4.5,6,0.18); }
function g33Tick(dt){ const on=g2OnRiver()&&typeof __C.RVG!=='undefined'&&__C.RVG.H; if(!on){ g14Step(G33.pour,dt,0.5); g14Step(G33.mist,dt,0.3); return; }
  const om=__C.RVX.phase==='run'?1:__C.RVX.phase==='round'||__C.RVX.phase==='leave'?0.4:0; G33.acc+=dt*120*om; const cool=gfxCold?clamp(gfxCold()*1.5+(curHour()<9?0.4:0),0,1):0.3;
  while(G33.acc>1){ G33.acc--; const s=Math.random()<0.5?-1:1; const x=s*(__C.RVPB.x0+Math.random()*(__C.RVPB.x1-__C.RVPB.x0)); const a=0.25+Math.random()*1.05; const z=__C.RVZ+__C.RVPB.cz+Math.sin(a)*__C.RVPB.r, y=__C.RVPB.cy-Math.cos(a)*__C.RVPB.r+0.2;
    if(y<0.2) continue; g14Emit(G33.pour,x,y,z,0,-0.5,0.6,0.22,1); if(Math.random()<0.05+cool*0.12) g14Emit(G33.mist,x,0.6,z+1.5,s*0.4,0.25,1.5,1.4,1); }
  const P=G33.pour; for(let i=0;i<P.N;i++){ if(P.age[i]<P.life){ P.vel[i*3+1]-=dt*9.8; if(P.pos[i*3+1]<0.05) P.age[i]=P.life+1; } } g14Step(P,dt,0.3); g14Step(G33.mist,dt,0.4); }
gfxPass('wheelwater','Water pouring off the buckets, drops and mist',g33Build,g33Tick,1);
GFXX.wheelwater=G33;

/* ---- Pass 34, the caving banks: on the outside of a bend the current eats under the bank, and now and then a slab of
   the raw earth bank lets go and drops into the river with a heavy splash, a brown cloud of silt spreading out from it
   and drifting downstream, and a puff of dust where it broke. Lewis wrote of banks that "fall in" under the current;
   the trees they carried became the snags and sawyers of the channel. ---- */
const G34={t:25,ev:[],splash:null,dust:null,plumeMat:null,slabMat:null};
function g34Build(){ G34.splash=g14Pool(260,0x8a7458,2.2,2.5,0.6); G34.dust=g14Pool(160,0xb09a78,6,5,0.3);
  G34.slabMat=new THREE.MeshLambertMaterial({color:0x7a6248}); G34.plumeMat=new THREE.MeshBasicMaterial({map:g2Tex('soft'),color:0x6a5238,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); }
function g34Edge(u,s){ const p=__C.rvPose(u), th=p.th, d=__C.rvShore(u,s); const lx=-Math.cos(th), lz=Math.sin(th); return {x:p.x+lx*s*d,z:p.z+lz*s*d,lx:lx*s,lz:lz*s,th}; }
function g34Fire(){ const U=__C.RVX.U; for(let k=0;k<10;k++){ const u=U+80+Math.random()*520, s=Math.random()<0.5?-1:1; const kind=__C.rvBankKind(u,s); if(!(kind==='cut'||(kind==='mixed'&&Math.random()<0.35))) continue; const E=g34Edge(u,s);
    const g=new THREE.Group(); g.position.set(E.x+E.lx*2.5,0,E.z+E.lz*2.5); g.rotation.y=Math.atan2(E.lx,E.lz); const slab=new THREE.Mesh(new THREE.BoxGeometry(7+Math.random()*5,3.2,2.2),G34.slabMat); slab.position.set(0,1.2,0); g.add(slab);
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),G34.plumeMat.clone()); pl.rotation.x=-PI/2; pl.position.set(E.x-E.lx*4,0.06,E.z-E.lz*4); __C.RVB.root.add(g); __C.RVB.root.add(pl);
    G34.ev.push({g,slab,pl,t:0,E,sp:false}); return true; } return false; }
function g34Tick(dt){ g14Step(G34.splash,dt,0.4); g14Step(G34.dust,dt,0.3); for(let i=0;i<G34.splash.N;i++){ if(G34.splash.age[i]<G34.splash.life) G34.splash.vel[i*3+1]-=dt*9; }
  if(!g2OnRiver()||!__C.RVB.root){ for(const e of G34.ev){ e.g.parent&&e.g.parent.remove(e.g); e.pl.parent&&e.pl.parent.remove(e.pl); } G34.ev=[]; return; }
  if(__C.RVX.phase==='run'){ G34.t-=dt; if(G34.t<0){ G34.t=g34Fire()?35+Math.random()*55:6; } }
  const M=__C.RVB.root.matrix, v=new THREE.Vector3(), fl=__C.RVX.dir==='down'?1:-1;
  for(const e of G34.ev){ e.t+=dt; const a=clamp(e.t/2.2,0,1); e.slab.rotation.x=a*a*1.3; e.slab.position.set(0,1.2-a*a*2.6,-a*a*3.0);
    if(a>=0.85&&!e.sp){ e.sp=true; v.set(e.E.x-e.E.lx*2,0.3,e.E.z-e.E.lz*2).applyMatrix4(M); for(let k=0;k<70;k++) g14Emit(G34.splash,v.x+(Math.random()-0.5)*5,v.y,v.z+(Math.random()-0.5)*5,(Math.random()-0.5)*3,3+Math.random()*4,(Math.random()-0.5)*3,0.7,1);
      v.set(e.E.x+e.E.lx*2,3.2,e.E.z+e.E.lz*2).applyMatrix4(M); for(let k=0;k<18;k++) g14Emit(G34.dust,v.x,v.y,v.z,(Math.random()-0.5)*1.5,0.8,(Math.random()-0.5)*1.5,2.5,1);
      if(typeof audOK==='function'&&audOK()&&typeof noiseBurst==='function'){ const t=AUD.ctx.currentTime+0.05; noiseBurst(t,0.9,0.06,'lowpass',180,0.7); } }
    if(e.t>4) e.slab.visible=false; const pa=clamp((e.t-1.8)/40,0,1); const s=4+pa*40; e.pl.scale.set(s,s*1.6,1); e.pl.material.opacity=e.t<1.8?0:Math.min(1,(e.t-1.8)*2)*0.5*(1-pa);
    e.pl.position.x+=-Math.sin(e.E.th)*1.8*fl*dt; e.pl.position.z+=-Math.cos(e.E.th)*1.8*fl*dt; e.pl.rotation.z=-e.E.th; }
  G34.ev=G34.ev.filter(e=>{ if(e.t>44){ __C.RVB.root.remove(e.g); __C.RVB.root.remove(e.pl); e.slab.geometry.dispose(); e.pl.geometry.dispose(); e.pl.material.dispose(); return false; } return true; }); }
gfxPass('caving','Cut banks caving into the river with splash, silt and dust',g34Build,g34Tick,1);
GFXX.caving=G34; G34.fire=()=>g34Fire();

/* ---- Pass 35, the furnaces: four fire doors under the boilers breathe red and gold; every few seconds a fireman swings
   one open and the forecastle lights up orange, sparks spill out, and he pitches in a stick of cordwood from the stacks
   on the guards before he swings it shut. Two firemen work the fires while she runs, one at the bank. A wood-burning
   packet of this size burned many cords a day; the deck crew carried it aboard at the woodyards. ---- */
const G35={men:[],open:-1,ot:0,next:3,glow:null,light:null,sparks:null,pool:null,doors:[]};
function g35Build(){ G35.sparks=g14Pool(200,0xffa040,1.2,0.3,0.95); G35.sparks.p.material.blending=THREE.AdditiveBlending; }
function g35Make(){ const H=__C.RVG.H, Y0=__C.RVY.main, root=H.ship||__C.RVB.root.parent||scene; G35.root=scene; const z0=__C.RVZ-19.6;
  for(let i=0;i<4;i++) G35.doors.push(new THREE.Vector3(-2.55+i*1.7,Y0+0.45,z0));
  const gm=new THREE.MeshBasicMaterial({map:g2Tex('glow'),color:0xffa848,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}); const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.1),gm); gl.position.set(0,Y0+0.45,z0-0.05); gl.rotation.y=PI; scene.add(gl); G35.glow=gl;
  const pm=new THREE.MeshBasicMaterial({map:g2Tex('pool'),color:0xffa040,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}); const pl=new THREE.Mesh(new THREE.PlaneGeometry(9,5),pm); pl.rotation.x=-PI/2; pl.position.set(0,Y0+0.02,z0-2.4); scene.add(pl); G35.pool=pl;
  const L=new THREE.PointLight(0xff8a3a,0,14,1.8); L.position.set(0,Y0+0.8,z0-1.2); scene.add(L); G35.light=L; const r=mulberry32(35);
  for(const s of [-1,1]){ const w=g2Walker(scene,[[s*5.7,Y0,__C.RVZ-20.0],[s*3.8,Y0,__C.RVZ-20.6],[s*1.2,Y0,z0-0.9]],g2Look(r,'rouster'),{load:'log',loadOut:true,speed:1.0,pause:2.6,active:()=>g2OnRiver()&&__C.RVX.phase!=='idle'}); w.side=s; G35.men.push(w); } }
function g35Tick(dt){ g14Step(G35.sparks,dt,0.5); for(let i=0;i<G35.sparks.N;i++){ if(G35.sparks.age[i]<G35.sparks.life) G35.sparks.vel[i*3+1]-=dt*3; }
  if(!g2OnRiver()||typeof __C.RVG==='undefined'||!__C.RVG.H){ if(G35.glow){ G35.glow.visible=G35.pool.visible=false; G35.light.intensity=0; } return; } if(!G35.glow) g35Make(); G35.glow.visible=G35.pool.visible=true;
  const run=__C.RVX.phase==='run'||__C.RVX.phase==='round'||__C.RVX.phase==='leave'; const t=G2.t; const breathe=0.8+0.25*Math.sin(t*3.1)*Math.sin(t*1.7+1)+0.1*Math.sin(t*11.3);
  if(__C.RVM.fire){ if(!G35.fixed){ G35.fixed=true; __C.RVM.fire.color.setHex(0x3a1204); __C.RVM.fire.emissive.setHex(0xffa030); } const nn=typeof __C.nightF!=='undefined'?__C.nightF:0; __C.RVM.fire.emissiveIntensity=(run?1.1:0.9)*breathe*(1-0.6*nn); }
  // a door opens when a fireman reaches it with his stick
  for(const w of G35.men){ if(w.wait>0&&w.dir<0&&w.u>=1-1e-3&&!w.fired){ w.fired=true; G35.open=w.side<0?(Math.random()<0.5?0:1):(Math.random()<0.5?2:3); G35.ot=2.2; } if(w.dir>0) w.fired=false; if(!run&&w.side>0) w.f.root.visible=false; }
  if(G35.ot>0){ G35.ot-=dt; const d=G35.doors[G35.open]; G35.glow.position.x=d.x; G35.light.position.x=d.x; if(Math.random()<dt*14) g14Emit(G35.sparks,d.x,d.y+0.1,d.z-0.2,(Math.random()-0.5)*1.4,0.8+Math.random(),-1.2-Math.random(),0.07,1); }
  const op=G35.ot>0?Math.min(1,G35.ot*3)*Math.min(1,(2.2-G35.ot)*6):0; const n=typeof __C.nightF!=='undefined'?__C.nightF:0;
  G35.glow.material.opacity=op*0.95; G35.pool.material.opacity=(0.07*breathe+op*0.45)*(0.3+n*0.7); G35.light.intensity=(op*9+breathe*1.4)*(0.25+n*0.9); }
gfxPass('furnaces','Fire doors that breathe, firemen stoking cordwood, sparks and glow',g35Build,g35Tick,1);
GFXX.furnaces=G35;

/* ---- Pass 36, the boilers close up: the four long flue boilers of a western packet get their riveted seams and
   girth bands, the fronts their try-cocks and water glass, the steam drum its safety-valve levers with weights, the
   breeching its soot, and the deck before them an ash pile, a slice bar and a poker. A plain grey cylinder becomes a
   riveted iron boiler blackened by the fire. ---- */
const G36={mesh:null};
function g36Make(){ const L=[], Y0=__C.RVY.main, iron=0x3a3836, rivet=0x52504c, soot=0x1a1816;
  for(let i=0;i<4;i++){ const x=-2.55+i*1.7, y=Y0+1.55;
    for(let z=-19.0;z<=-10.2;z+=0.8){ for(let k=0;k<22;k++){ const a=k/22*PI*2; GV.add(L,'sphL',rivet,x+Math.cos(a)*0.625,y+Math.sin(a)*0.625,__C.RVZ+z,0.018,0.018,0.018); } }
    for(let z=-19.2;z<=-10;z+=0.36) GV.add(L,'sphL',rivet,x,y+0.63,__C.RVZ+z,0.02,0.02,0.02);
    GV.add(L,'cyl',iron,x,y,__C.RVZ-19.66,0.6,0.05,0.6,PI/2,0,0); for(const dy of [-0.2,0,0.2]) GV.add(L,'cylL',0xb08a40,x+0.32,y+dy,__C.RVZ-19.74,0.025,0.12,0.025,PI/2,0,0);
    GV.add(L,'cyl',0xc8d0c8,x-0.3,y,__C.RVZ-19.74,0.03,0.42,0.03); GV.add(L,'box',iron,x-0.3,y+0.24,__C.RVZ-19.72,0.07,0.05,0.07); GV.add(L,'box',iron,x-0.3,y-0.24,__C.RVZ-19.72,0.07,0.05,0.07);
    GV.add(L,'box',soot,x,Y0+0.92,__C.RVZ-19.58,0.9,0.12,0.03); }
  for(const [sx,dir] of [[1.0,1],[-1.2,-1]]){ GV.add(L,'box',iron,sx+dir*0.5,Y0+3.35,__C.RVZ-12,1.1,0.05,0.06); GV.add(L,'cyl',0x2a2a2a,sx+dir*1.05,Y0+3.2,__C.RVZ-12,0.09,0.2,0.09); GV.add(L,'cylL',iron,sx+dir*1.05,Y0+3.0,__C.RVZ-12,0.012,0.4,0.012); }
  GV.add(L,'box',soot,0,Y0+2.73,__C.RVZ-17.9,8.62,0.04,1.82); for(let k=0;k<9;k++) GV.add(L,'box',soot,-3.8+k*0.95,Y0+2.2,__C.RVZ-18.82,0.12,1.0,0.02);
  GV.add(L,'half',0x5a5450,1.9,Y0,__C.RVZ-21.0,0.7,0.18,0.5); GV.add(L,'half',0x8a8478,1.7,Y0+0.02,__C.RVZ-21.1,0.35,0.1,0.3);
  GV.add(L,'cylL',iron,-3.3,Y0+0.9,__C.RVZ-19.9,0.025,1.9,0.025,0.25,0,0.15); GV.add(L,'cylL',iron,-3.0,Y0+0.9,__C.RVZ-19.95,0.025,1.9,0.025,0.25,0,-0.1); GV.add(L,'box',iron,-2.86,Y0+0.03,__C.RVZ-20.15,0.12,0.04,0.2);
  G36.mesh=GV.mesh(L); G36.mesh.userData.noAO=true; scene.add(G36.mesh); }
// cordwood: end grain only on the stick ends (the faces across x); bark and round log sides on every other face
function g36Logs(){ const m=__C.RVM.logs; if(!m||m.userData.g36l) return; m.userData.g36l=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r);
    sh.vertexShader='varying vec3 vWN36; varying vec3 vPW36;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vWN36=normalize(mat3(modelMatrix)*objectNormal); vPW36=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='varying vec3 vWN36; varying vec3 vPW36;\nfloat g36h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n if(abs(vWN36.x)<0.6){ vec3 q=mod(vPW36,1024.0); float a=abs(vWN36.y)>0.6?q.z:q.y; float li=floor(a/0.17); float f=fract(a/0.17); float c=sin(3.14159*f); float n=g36h(vec2(floor(q.x*6.0+li*3.1),li)); vec3 bark=vec3(0.34,0.25,0.17)*(0.55+0.5*c)*(0.8+0.35*n); bark=mix(bark,vec3(0.58,0.46,0.32),step(0.86,g36h(vec2(floor(q.x*2.0),li)))*0.6); diffuseColor.rgb=bark*smoothstep(0.0,0.12,c); }'); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g36l'; m.needsUpdate=true; }
function g36Build(){}
function g36Tick(){ if(typeof __C.RVM!=='undefined'&&__C.RVM.logs) g36Logs(); const on=g2OnRiver()&&typeof __C.RVG!=='undefined'&&__C.RVG.H; if(on&&!G36.mesh) g36Make(); if(G36.mesh){ G36.mesh.visible=!!on; if(on) G36.mesh.visible=gfxNear?Math.hypot(camera.position.x,camera.position.z-(__C.RVZ-15))<60:true; } }
gfxPass('boilers','Riveted boilers, try-cocks and water glass, valve weights, soot, ash and fire tools',g36Build,g36Tick,1);
GFXX.boilers=G36;

/* ---- Pass 37, a working boat's paint: the white of the cabin and decks greys toward the chimneys where cinders and soot
   fall on the hurricane roof and the texas; rain streaks run down from the rails and the window heads; the hull carries
   a band of river mud at the waterline; and the deck planks wear pale in the gangways and darken with tobacco and
   oil where men stand. ---- */
const G37={u:{uChim:{value:new THREE.Vector3(0,0,__C.RVZ-12)}},done:false};
function g37Build(){}
function g37Tick(){ if(typeof __C.RVM==='undefined'||!__C.RVM.paint) return; if(!G37.done){ G37.done=true;
    // the decks are single planes facing up; seen from the deck below they vanished and showed the cabin's furniture from underneath
    for(const dm of [__C.RVM.deck,__C.RVM.canvas]) if(dm){ dm.side=THREE.DoubleSide; dm.needsUpdate=true; }
    g2Patch(__C.RVM.paint,'g37p',G37.u,`{ vec2 cw=vPW.xz-uChim.xz; float dc=length(vec2(abs(cw.x)-1.7,cw.y))/14.0; float sootf=smoothstep(7.2,10.5,vPW.y)*(1.0-smoothstep(0.0,1.0,dc));
      float streak=g2n(vec2((vPW.x+vPW.z)*4.0,vPW.y*0.35)); float st=smoothstep(0.62,0.9,streak)*0.16; float grime=g2n(vPW.xz*0.6+vPW.y)*0.08;
      diffuseColor.rgb*=1.0-sootf*0.45-st-grime; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.0,0.97,0.9),0.35); }`);
    if(__C.RVM.hull) g2Patch(__C.RVM.hull,'g37h',{},`{ float wl=1.0-smoothstep(0.1,0.75,vPW.y); float n=g2n(vec2((vPW.x+vPW.z)*0.8,vPW.y*6.0)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.32,0.26,0.18),wl*(0.55+0.3*n)); }`);
    if(__C.RVM.deck) g2Patch(__C.RVM.deck,'g37d',{},`{ float gw=g2n(vec2(vPW.x*0.25,vPW.z*1.4)); float sp=step(0.86,g2n(vPW.xz*2.3)); diffuseColor.rgb*=0.9+0.2*gw; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.62,0.52,0.4),sp*0.5); }`); }
  if(typeof __C.RVG!=='undefined'&&__C.RVG.H&&__C.RVG.H.smoke&&__C.RVG.H.smoke.length){ const a=__C.RVG.H.smoke[0], b=__C.RVG.H.smoke[__C.RVG.H.smoke.length-1]; G37.u.uChim.value.set((a.x+b.x)/2,0,(a.z+b.z)/2); } }
gfxPass('boatwear','Soot near the chimneys, rain streaks, mud at the waterline, worn decks',g37Build,g37Tick,1);
GFXX.boatwear=G37;

/* ---- Pass 38, steam: the exhaust from the 'scape pipes leaves in soft white coughs timed to each stroke of the engines,
   the high-pressure western boat's signature, and spreads and thins astern; at the bank the boilers blow off steam in a
   roaring white plume every so often while the fires stay up. The old round steam puffs are hidden. ---- */
const G38={pool:null,lastT:0,blow:0,next:25};
function g38Build(){ G38.pool=g14Pool(600,0xf4f4f0,2.2,3.2,0.5); }
function g38Tick(dt){ const P=G38.pool; g14Step(P,dt,0.6); if(!g2OnRiver()||typeof __C.RVG==='undefined'||!__C.RVG.H) return; const H=__C.RVG.H;
  for(const m of (__C.RVG.steam||[])) if(m.visible) m.material.opacity=0;
  const t=__C.RVG.puffT; if(t<G38.lastT-1e-4){ for(const at of H.scape) g14Emit(P,at.x,at.y+0.2,at.z,0,3.2,0.6,1.1,6); } G38.lastT=t;
  if(__C.RVX.phase==='dock'){ G38.next-=dt; if(G38.next<0){ G38.blow=4+Math.random()*3; G38.next=30+Math.random()*40; } }
  if(G38.blow>0){ G38.blow-=dt; for(const at of H.scape) if(Math.random()<dt*30) g14Emit(P,at.x,at.y+0.4,at.z,(Math.random()-0.5)*0.6,6+Math.random()*2,(Math.random()-0.5)*0.6,1.6,1); } }
gfxPass('steam','Exhaust coughs timed to the engines, steam blown off at the bank',g38Build,g38Tick,1);
GFXX.steam=G38;

/* ---- Pass 39, lights on the water at night: every lamp aboard and the torch basket lay a broken, shivering path of
   light across the river toward you, and the torch basket burns with real flame, throwing sparks and dropping embers
   that wink out on the water. Harper's Weekly, 1866: western steamers carried a "torch basket" filled for landings
   and night freight work. ---- */
const G39={streaks:[],tex:null,fire:null,embers:null,mat:null};
function g39Build(){ G39.tex=ctex(64,256,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let y=0;y<h;y+=3){ const k=1-y/h; const a=(0.15+0.6*Math.random())*k; const ww=w*(0.25+0.5*Math.random())*(0.4+0.6*k); g.fillStyle='rgba(255,210,140,'+a.toFixed(2)+')'; g.fillRect(w/2-ww/2+(Math.random()-0.5)*8,y,ww,2); } }); G39.tex.wrapT=THREE.RepeatWrapping;
  G39.mat=new THREE.MeshBasicMaterial({map:G39.tex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});
  G39.fire=g14Pool(220,0xffa040,0.7,0.6,0.9); G39.fire.p.material.blending=THREE.AdditiveBlending; G39.embers=g14Pool(120,0xff8030,1.6,0.2,0.95); G39.embers.p.material.blending=THREE.AdditiveBlending; }
function g39Src(){ const H=__C.RVG.H, out=[]; for(const L of (H.lights||[])) out.push({o:L,k:0.6}); if(H.torch&&H.torch.L) out.push({o:H.torch.L,k:1.6,torch:true}); return out; }
function g39Tick(dt){ g14Step(G39.fire,dt,0.8); g14Step(G39.embers,dt,0.3); for(let i=0;i<G39.embers.N;i++){ if(G39.embers.age[i]<G39.embers.life){ G39.embers.vel[i*3+1]-=dt*6; if(G39.embers.pos[i*3+1]<0.05) G39.embers.age[i]=99; } }
  const on=g2OnRiver()&&typeof __C.RVG!=='undefined'&&__C.RVG.H; const n=typeof __C.nightF!=='undefined'?__C.nightF:0;
  if(on&&!G39.streaks.length){ for(const s of g39Src()){ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),G39.mat.clone()); m.rotation.order='YXZ'; m.userData.src=s; scene.add(m); G39.streaks.push(m); } }
  const v=new THREE.Vector3(), cp=camera.position; G39.tex.offset.y+=dt*0.7;
  for(const m of G39.streaks){ const s=m.userData.src; m.visible=!!on&&n>0.3; if(!m.visible) continue; s.o.getWorldPosition(v); const I=s.o.intensity>0?1:0; const dx=cp.x-v.x, dz=cp.z-v.z, d=Math.hypot(dx,dz)||1; const len=Math.min(d*0.8,8+v.y*3);
    m.position.set(v.x+dx/d*len*0.5,0.07,v.z+dz/d*len*0.5); m.rotation.set(-PI/2,Math.atan2(dx,dz),0); m.scale.set(0.6+v.y*0.12,len,1); m.material.opacity=I*s.k*clamp((n-0.3)/0.3,0,1)*(0.55+0.45*Math.sin(G2.t*5+v.x)); }
  if(on&&__C.RVG.H.torch&&__C.RVG.H.torch.f.visible){ const f=__C.RVG.H.torch.f; f.getWorldPosition(v); if(Math.random()<dt*40) g14Emit(G39.fire,v.x,v.y,v.z,(Math.random()-0.5)*0.4,1.6+Math.random(),(Math.random()-0.5)*0.4,0.35,1); if(Math.random()<dt*4) g14Emit(G39.embers,v.x,v.y,v.z,(Math.random()-0.5)*1.2,0.6,(Math.random()-0.5)*1.2,0.06,1); } }
gfxPass('nightwater','Light paths on the river at night; the torch basket in flame',g39Build,g39Tick,1);
GFXX.nightwater=G39;

/* ---- Pass 40, river fog: on still mornings in spring and fall a white fog lies on the Missouri and its bottoms, thick
   at sunrise, lifting off the water by mid morning; it drifts down with the current and frays in any wind. The
   fog seasons (March to May, September to November) and the hours are design figures; river fog on cool calm mornings
   over warmer water is ordinary weather. ---- */
const G40={pool:null,k:0,day:-1,want:0};
function g40Build(){ G40.pool=g14Pool(520,0xeef0ee,100,0,0.13); }
function g40Tick(dt){ const P=G40.pool, on=g2OnRiver(); const D=curDate(), m=D.getMonth()+1, h=curHour(), d=curDay();
  if(d!==G40.day){ G40.day=d; const r=mulberry32(d*7919+40); const season=(m>=3&&m<=5)||(m>=9&&m<=11); G40.want=season&&r()<0.55?0.6+r()*0.4:0; } if(G40.force) G40.want=G40.force;
  const calm=1-clamp(((typeof GW!=='undefined'?GW.speed:2)-3)/5,0,1); const tk=h<5?0.7:h<7.5?1:h<10?1-(h-7.5)/2.5:h>20?0.4:0; const want=on?G40.want*calm*tk:0; G40.k+=(want-G40.k)*Math.min(1,dt*0.2);
  P.p.visible=G40.k>0.01; if(!P.p.visible) return; const cp=camera.position;
  const F=GFXX.missouri.u.uFlow.value; if(!G40.lastF) G40.lastF=F.clone(); const vx=-(F.x-G40.lastF.x), vz=-(F.y-G40.lastF.y); G40.lastF.copy(F);
  for(let i=0;i<P.N;i++){ let x=P.pos[i*3], z=P.pos[i*3+2]; x+=vx+(GW.x*GW.speed*0.3)*dt; z+=vz+(GW.z*GW.speed*0.3)*dt; const dx=x-cp.x, dz=z-cp.z; if(P.sz[i]===0||dx*dx+dz*dz>200*200){ const a=Math.random()*PI*2, r=20+Math.sqrt(Math.random())*180; x=cp.x+Math.cos(a)*r; z=cp.z+Math.sin(a)*r; P.age[i]=8; P.sz[i]=9+Math.random()*12; P.pos[i*3+1]=0.8+Math.random()*3.5; }
    P.pos[i*3]=x; P.pos[i*3+2]=z; }
  const U=P.p.material.uniforms; U.uA.value=0.13*G40.k; U.uDay.value=1-(typeof __C.nightF!=='undefined'?__C.nightF:0)*0.85; P.p.geometry.attributes.position.needsUpdate=true; P.p.geometry.attributes.age.needsUpdate=true; P.p.geometry.attributes.sz.needsUpdate=true; }
gfxPass('riverfog','Morning fog on the river in spring and fall, lifting by mid morning',g40Build,g40Tick,1);
GFXX.riverfog=G40;

/* ---- Pass 41, birds of the river: American white pelicans pass over the Missouri in their migrations, wheeling in
   loose flocks on nine-foot wings with black tips (in Missouri from mid August, most in mid to late September, gone by
   mid November; again late March to May, per the Missouri Department of Conservation); great blue herons stand in the
   shallows at the bank and lift off with slow wingbeats when the boat comes near (April to October). ---- */
const G41={flock:[],herons:[],fc:new THREE.Vector3(),fa:0,ht:0};
function g41Bird(kind){ const g=new THREE.Group(), B=[], W1=[], W2=[]; const pel=kind==='pel';
  if(pel){ GV.add(B,'sphL',0xf4f2ec,0,0,0,0.28,0.24,0.75); GV.add(B,'sphL',0xf4f2ec,0,0.12,0.8,0.14,0.14,0.16); GV.add(B,'cone',0xe0a040,0,0.08,1.25,0.06,0.62,0.05,PI/2,0,0); GV.add(B,'box',0xf4f2ec,0,0,-0.75,0.3,0.04,0.25);
    for(const [L,s] of [[W1,1],[W2,-1]]){ GV.add(L,'box',0xf4f2ec,s*0.95,0,0.05,1.7,0.05,0.62); GV.add(L,'box',0x1a1a1a,s*2.05,0,-0.02,0.6,0.05,0.5); } }
  else { GV.add(B,'sphL',0x6a7a8a,0,0,0,0.18,0.2,0.42); GV.add(B,'cylL',0x8a9aa8,0,0.32,0.38,0.04,0.55,0.04,0.7,0,0); GV.add(B,'sphL',0xd8dce0,0,0.55,0.6,0.07,0.07,0.1); GV.add(B,'cone',0xc0a050,0,0.54,0.82,0.025,0.3,0.025,PI/2,0,0);
    for(const s of [-1,1]) GV.add(B,'cylL',0x3a3a30,s*0.06,-0.5,0,0.012,0.9,0.012); for(const [L,s] of [[W1,1],[W2,-1]]) GV.add(L,'box',0x5a6a7a,s*0.7,0,0,1.2,0.04,0.5); }
  const b=GV.mesh(B), w1=GV.mesh(W1), w2=GV.mesh(W2); g.add(b,w1,w2); g.userData={w1,w2,ph:Math.random()*6}; g.traverse(o=>o.userData.noAO=true); return g; }
function g41Build(){ for(let i=0;i<16;i++){ const b=g41Bird('pel'); b.visible=false; scene.add(b); G41.flock.push(b); } for(let i=0;i<4;i++){ const h=g41Bird('heron'); h.visible=false; h.userData.wing=h.userData.w1; h.userData.w1.visible=h.userData.w2.visible=false; G41.herons.push({g:h,st:'off'}); } }
function g41Season(){ const D=curDate(), m=D.getMonth()+1, d=D.getDate(); const md=m*100+d; return {pel:(md>=815&&md<=1115)||(md>=325&&md<=520),peak:md>=910&&md<=1005,her:m>=4&&m<=10}; }
function g41Tick(dt){ const on=g2OnRiver(), h=curHour(), day=h>6&&h<19, S=g41Season(); const cp=camera.position;
  const fl=on&&day&&S.pel; G41.fa+=dt*0.07; if(!fl) G41.fc.set(cp.x+200,60,cp.z-300); G41.fc.x+=((cp.x+Math.cos(G41.fa*0.3)*160)-G41.fc.x)*dt*0.02; G41.fc.z+=((cp.z-120+Math.sin(G41.fa*0.23)*160)-G41.fc.z)*dt*0.02;
  const n=S.peak?16:10; G41.flock.forEach((b,i)=>{ b.visible=fl&&i<n; if(!b.visible) return; const a=G41.fa*1.6+i*0.39, r=22+(i%5)*6; b.position.set(G41.fc.x+Math.cos(a)*r,G41.fc.y+Math.sin(i*1.3+G41.fa)*4+i*0.6,G41.fc.z+Math.sin(a)*r); b.rotation.set(0,-a+PI,Math.sin(a)*0.25); const U=b.userData; U.ph+=dt; const flap=(Math.sin(U.ph*0.35+i)>0.75)?Math.sin(U.ph*5)*0.45:0.04; U.w1.rotation.z=flap; U.w2.rotation.z=-flap; });
  // herons: placed on the bank ahead, standing until the boat is close
  for(const H of G41.herons){ const g=H.g; if(!on||!S.her||!day||!__C.RVB.root){ if(g.parent) g.parent.remove(g); H.st='off'; continue; }
    if(H.st==='off'){ const u=__C.RVX.U+200+Math.random()*600, s=Math.random()<0.5?-1:1; const E=g34Edge(u,s); g.position.set(E.x-E.lx*1.5,0.5,E.z-E.lz*1.5); g.rotation.set(0,Math.random()*6,0); g.userData.w1.visible=g.userData.w2.visible=false; g.visible=true; __C.RVB.root.add(g); H.st='stand'; H.vy=0; H.u=u; continue; }
    const wp=g.getWorldPosition(new THREE.Vector3()); const d=Math.hypot(wp.x,wp.z-__C.RVZ);
    if(H.st==='stand'&&d<70){ H.st='fly'; g.userData.w1.visible=g.userData.w2.visible=true; }
    if(H.st==='fly'){ g.position.y+=dt*1.6; g.translateZ(dt*7); const f=Math.sin(G2.t*4)*0.6; g.userData.w1.rotation.z=f; g.userData.w2.rotation.z=-f; if(g.position.y>40){ __C.RVB.root.remove(g); H.st='off'; } }
    if(H.st==='stand'&&(__C.RVX.U-H.u>300||d>900)){ __C.RVB.root.remove(g); H.st='off'; } } }
gfxPass('riverbirds','White pelicans in migration over the river, herons that lift off the bank',g41Build,g41Tick,1);
GFXX.riverbirds=G41;

/* ---- Pass 42, the deck crew at a landing: when the stage is down, the roustabouts work the freight, a file of men
   carrying sacks, boxes and bales down the stage and up the levee and coming back loaded, by day and by the torch
   basket's light at night. Harper's engravings of western landings show exactly this traffic over the stage. ---- */
const G42={crew:[]};
function g42Clear(){ for(const w of G42.crew){ w.dead=true; w.f.root.parent&&w.f.root.parent.remove(w.f.root); g2Dispose(w.f.root); } G42.crew=[]; }
function g42Dress(c){ g42Clear(); if(c.st.kind!=='land'&&c.st.kind!=='wood') return; const r=c.rnd, wood=c.st.kind==='wood'; const S=c.S;
  const act=()=>g2OnRiver()&&__C.RVX.phase==='dock'&&__C.RVG.set===S&&__C.RVG.stageT<0.15; const sx=-3, Y0=__C.RVY.main;
  const n=wood?6:7; for(let i=0;i<n;i++){ let px, pd; if(wood){ const k=(i%7); px=-14+k*2.4+(k>3?4:0); pd=5.0; } else { px=(r()-0.5)*40; pd=6+r()*12; if(Math.abs(px-sx)<3) px+=6; }
    const py=c.yAt(pd); const path=[[px,py,c.zAt(pd)],[sx+(r()-0.5)*1.2,c.yAt(1),c.zAt(1.2)],[sx,c.yAt(0)+0.2,c.zS+0.6],[sx,0.95,__C.RVZ-38],[sx+(r()-0.5)*3,Y0,__C.RVZ-31+r()*3]];
    const load=wood?'log':['sack','box','bale','sack'][i%4]; const w=g2Walker(scene,path,g2Look(r,'rouster'),{load,loadOut:wood?true:i%2===0,speed:1.1+r()*0.25,pause:1.2+r()*2,active:act,u:r()}); G42.crew.push(w); } }
function g42Build(){ G2.setFns.push(g42Dress); }
function g42Tick(){}
gfxPass('roustabouts','Roustabouts carrying freight over the stage at landings',g42Build,g42Tick,1);
GFXX.roustabouts=G42;

/* ---- Pass 43, the river towns from the boat: smoke rises from the kitchens and stoves behind Front Street at every
   landing town, heavier at mealtimes and in the cold months; a few oil lanterns on posts light the levee head after
   dark (St. Louis has gas, pass 51). Which chimneys smoke when is a design pattern after pass 17's stovepipes. ---- */
const G43={pool:null,src:[],S:null,lamps:null};
function g43Build(){ G43.pool=g14Pool(700,0x8a8682,9,8,0.24); G2.setFns.push(c=>{ G43.src=[]; G43.S=c.S; if(c.st.kind!=='land') return; const r=c.rnd, n=c.T.big?40:10+((c.T.st||1)>1?6:0);
    for(let i=0;i<n;i++){ const x=(r()-0.5)*c.W0*1.8, dd=44+r()*(c.T.big?60:25); G43.src.push([x,c.yAt(Math.min(dd,40))+(c.T.big?12+r()*8:6+r()*4)+(dd>50?c.T.bh*0.3:0),c.zAt(dd),r()]); }
    if(!c.stl){ const sp=[]; for(let x=-c.W0+18;x<c.W0-10;x+=26) sp.push([x,c.yAt(29),c.zAt(29),c.yAt(29)]); G43.lamps=g2LampSet(c.S.g,sp,{h:2.6,post:0x4a3a28,pool:7,lit:()=>__C.RVX.phase==='dock'||__C.RVX.phase==='round'}); } }); }
function g43Tick(dt){ const P=G43.pool; g14Step(P,dt,0.25); if(!g2OnRiver()||!G43.src.length||__C.RVG.set!==G43.S) return; const h=curHour(), cold=gfxCold?gfxCold():0; const meal=(h>5.5&&h<7.5)||(h>11&&h<12.8)||(h>17&&h<19)?1:0.25; const k=Math.max(meal,cold);
  const v=new THREE.Vector3(), M=G43.S.g.matrixWorld; for(const s of G43.src){ if(s[3]>k) continue; if(Math.random()<dt*1.5){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(P,v.x,v.y,v.z,0.2,1.0,0.2,1.6,1); } } }
gfxPass('landings','Kitchen and stove smoke over the river towns; lanterns at the levee head',g43Build,g43Tick,1);
GFXX.landings=G43;

/* ---- Pass 44, the other boats: packets lying at the St. Louis levee and at Kansas City keep steam up on banked fires,
   so a thin smoke curls from their chimneys and thickens now and then when a fireman feeds the furnace; the racing boat
   on the river pours smoke like your own. ---- */
const G44={pool:null,stl:[],S:null};
function g44Offs(){ const H=__C.RVG.H; return (H&&H.smoke||[]).map(a=>[a.x,a.y,a.z-__C.RVZ]); }
function g44Build(){ G44.pool=g14Pool(900,0x55524e,9,8,0.3); G2.setFns.push(c=>{ G44.stl=[]; G44.S=c.S; if(!c.stl) return; const o=g44Offs();
    for(const k of [-4,-3,-2,-1,1,2,3,4]){ const bx=k*24+(k>0?6:-6); if(Math.abs(bx)>c.W0-10) continue; const bz=__C.RVZ-3*Math.abs(k)%5; for(const q of o) G44.stl.push([bx+q[0],q[1],bz+q[2],Math.random()]); } }); }
function g44Emit(x,y,z,k,dt){ if(Math.random()<dt*2.2*k) g14Emit(G44.pool,x,y,z,0.2,1.2,0.2,1.3,1); }
function g44Tick(dt){ g14Step(G44.pool,dt,0.25); const t=G2.t; const v=new THREE.Vector3();
  if(g2OnRiver()&&__C.RVG.set===G44.S&&G44.stl.length){ const M=G44.S.g.matrixWorld; for(const s of G44.stl){ const k=0.35+0.65*Math.max(0,Math.sin(t*0.1+s[3]*20))**8; v.set(s[0],s[1],s[2]).applyMatrix4(M); g44Emit(v.x,v.y,v.z,k,dt); } }
  if(GFX.place==='kc'){ const o=g44Offs(); const boats=[]; if(__C.RVG.kcBoat) boats.push([-4,-48314,PI]); for(const b of (GFXX.kcboats&&GFXX.kcboats.at||[])) boats.push(b);
    for(const [bx,bz,ry] of boats) for(const q of o){ const c=Math.cos(ry), s=Math.sin(ry); g44Emit(bx+q[0]*c+q[2]*s,q[1],bz-q[0]*s+q[2]*c,0.5,dt); } }
  if(g2OnRiver()&&__C.RVG.racer&&__C.RVG.racer.visible&&__C.RVG.racerH){ const M=__C.RVG.racer.matrixWorld; for(const a of (__C.RVG.racerH.smoke||[])){ v.set(a.x,a.y,a.z-__C.RVZ).applyMatrix4(M); if(Math.random()<dt*20) g14Emit(G44.pool,v.x,v.y,v.z,0.3,2.2,1.5,1.4,1); } } }
gfxPass('otherboats','Banked-fire smoke from the boats at St. Louis and Kansas City; the racer smokes',g44Build,g44Tick,1);
GFXX.otherboats=G44;

/* ---- Pass 45, two rivers in one bed: below the mouth of the Missouri the Mississippi's clearer, greener water runs
   beside the brown for miles before they mix (33zq). Its surface now moves and glitters like the Missouri's, darker
   and smoother, with a ragged, swirling seam where the two waters meet. ---- */
const G45={done:null};
function g45Build(){}
function g45Tick(){ if(typeof __C.RVB==='undefined'||!__C.RVB.miss||G45.done===__C.RVB.miss) return; G45.done=__C.RVB.miss; const U=GFXX.missouri.u;
  g2Patch(__C.RVB.miss,'g45',U,`{ vec2 wp=vec2(vPW.x+uFlow.x,vPW.z+uFlow.y); float sw=g2n(wp*0.05+uT*0.01)*0.6+g2n(wp*0.21)*0.4; float ed=smoothstep(0.35,0.65,sw);
    diffuseColor.rgb=mix(diffuseColor.rgb*vec3(0.96,1.02,1.0),vec3(0.42,0.38,0.3),(1.0-ed)*0.35); diffuseColor.a*=mix(0.75,1.0,ed);
    vec3 V=normalize(cameraPosition-vPW); float fres=pow(1.0-max(V.y,0.0),4.0); diffuseColor.rgb+=uSky*fres*0.18*(1.0-uNight); float gl=pow(g2n(wp*3.1+uT*vec2(0.4,0.2)),12.0); diffuseColor.rgb+=uSunC*gl*0.6*(1.0-uNight); }`); }
gfxPass('mississippi','The Mississippi beside the Missouri: clearer water, a swirling seam',g45Build,g45Tick,1);
GFXX.mississippi=G45;

/* ---- Pass 46, freight on the St. Louis levee: the levee carries what the river trade brought and sent, piled in long
   blocks with lanes between for the drays: bales of cotton and hemp, hogsheads of tobacco, flour barrels, sacked grain,
   pigs of Missouri lead, crates and kegs, some under tarpaulins. The NPS museum at the Gateway Arch lists iron, lead,
   buffalo robes, furs, tobacco, hemp, cotton and sacked grain piled on the levee; engravings of the postwar levee show
   cotton bales and long lines of boats. ---- */
const G46={};
function g46Unit(kind){ const P=[]; if(kind==='cotton'){ GV.add(P,'box',0xd8d0bc,0,0.45,0,1.4,0.9,0.8); for(const x of [-0.45,0,0.45]) GV.add(P,'box',0x5a4a38,x,0.45,0,0.05,0.92,0.82); }
  else if(kind==='hemp'){ GV.add(P,'box',0xb8a47a,0,0.4,0,1.3,0.8,0.75); GV.add(P,'box',0x6a5a40,0,0.4,0,0.05,0.82,0.77); }
  else if(kind==='hogshead'){ GV.add(P,'cyl',0x8a6a44,0,0.7,0,0.62,1.4,0.62); for(const y of [0.15,0.7,1.25]) GV.add(P,'cyl',0x3a3632,0,y,0,0.635,0.06,0.635); }
  else if(kind==='barrel'){ GV.add(P,'cyl',0xa88a5a,0,0.42,0,0.3,0.84,0.3); for(const y of [0.12,0.72]) GV.add(P,'cyl',0x3a3632,0,y,0,0.31,0.05,0.31); }
  else if(kind==='sack'){ for(let k=0;k<6;k++) GV.add(P,'sph',0xc8b48a,(k%3-1)*0.62,0.22+(k>2?0.4:0),0,0.34,0.22,0.26); }
  else if(kind==='lead'){ for(let k=0;k<5;k++) GV.add(P,'box',0x4a4c50,0,0.06+k*0.12,0,0.6,0.11,0.9-k*0.08); }
  else if(kind==='tarp'){ GV.add(P,'half',0x6a6a4e,0,0,0,2.6,1.6,1.8); }
  else { GV.add(P,'box',0x9a7a52,0,0.35,0,0.9,0.7,0.7); GV.add(P,'box',0x6a5038,0,0.35,0.355,0.92,0.06,0.02); } return P; }
function g46Dress(c){ G46.cols=0; if(!c.stl) return; const r=c.rnd, m=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), v=new THREE.Vector3(), one=new THREE.Vector3(1,1,1); const B={};
  const add=(k,x,dd,ry,dy=0)=>{ (B[k]=B[k]||[]).push(new THREE.Matrix4().compose(v.set(x,c.yAt(dd)+dy,c.zAt(dd)),q.setFromEuler(e.set(0,ry,0)),one)); };
  for(let bx=-c.W0+12;bx<c.W0-12;bx+=30){ if(Math.abs(bx+3)<12) continue; const kinds=['cotton','cotton','hemp','hogshead','barrel','sack','lead','crate']; const k=kinds[(r()*kinds.length)|0];
    for(let row=0;row<3;row++){ const dd=7+row*5+r()*1.5; const sp=(k==='cotton'||k==='hemp'?1.5:k==='hogshead'?1.35:k==='barrel'?0.7:k==='sack'?2:1.0); g2Col(c.S,bx-4*sp-0.8,c.zAt(dd)-0.65,bx+4*sp+0.8,c.zAt(dd)+0.65); G46.cols=(G46.cols||0)+1; for(let i=0;i<9;i++){ const x=bx+(i-4)*(k==='cotton'||k==='hemp'?1.5:k==='hogshead'?1.35:k==='barrel'?0.7:k==='sack'?2:1.0); if(r()<0.12) continue;
      const tiers=k==='cotton'||k==='hemp'?1+(r()<0.6?1:0)+(r()<0.25?1:0):k==='barrel'||k==='crate'?1+(r()<0.5?1:0):1; for(let t=0;t<tiers;t++) add(k,x,dd,(r()-0.5)*0.08,t*(k==='cotton'?0.9:k==='hemp'?0.8:k==='barrel'?0.84:0.7)); }
      if(r()<0.25){ const tx=bx+(r()-0.5)*6; add('tarp',tx,dd,r()*3); g2Col(c.S,tx-1.4,c.zAt(dd)-1.4,tx+1.4,c.zAt(dd)+1.4); G46.cols++; } } }
  for(const k in B) g2Inst(c.S.g,g46Unit(k),B[k]); G46.count=Object.values(B).reduce((a,b)=>a+b.length,0); }
function g46Build(){ G2.setFns.push(g46Dress); }
gfxPass('stlfreight','Cotton, hemp, tobacco, flour, grain, lead and crates piled on the St. Louis levee',g46Build,null,1);
GFXX.stlfreight=G46;

/* ---- Pass 47, drays on the levee: low freight drays behind a mule or a horse grind down the lanes between the piles
   to the boats and back up to Front Street, a drayman walking at the head or riding the tail, stopping at the water to
   load. The levee was the drayman's ground; the number and routes here are a design pattern. ---- */
const G47={drays:[]};
function g47Make(c,x,r){ const g=new THREE.Group(), B=[], col=r()<0.5?0x5a3a22:0x8a6a48; GV.add(B,'box',0x6a5a44,0,0.75,0,1.5,0.12,4.0); for(const s of [-1,1]) GV.add(B,'box',0x4a3a2a,s*0.72,0.92,0,0.06,0.25,4.0);
  GV.add(B,'cyl',0x3a2a1a,0,0.55,-1.2,0.06,1.7,0.06,0,0,PI/2); GV.add(B,'cyl',0x3a2a1a,0,0.55,1.3,0.06,1.7,0.06,0,0,PI/2); GV.add(B,'box',0x4a3a2a,0,0.85,-3.2,0.08,0.08,2.6);
  GV.add(B,'sphL',col,0,1.25,-4.3,0.42,0.5,0.95); GV.add(B,'cylL',col,0,1.55,-5.25,0.18,0.7,0.2,0.9,0,0); GV.add(B,'sphL',col,0,1.75,-5.75,0.16,0.18,0.32); for(const s of [-0.07,0.07]) GV.add(B,'cone',col,s,1.98,-5.65,0.04,0.22,0.04);
  for(let k=0;k<(r()<0.6?6:0);k++) GV.add(B,'box',r()<0.5?0xd8d0bc:0x9a7a52,(k%2-0.5)*0.7,1.2+(k>3?0.6:0),-1.2+((k>>1)%2)*1.6,0.68,0.6,0.8);
  const body=GV.mesh(B); g.add(body); const wheels=[]; for(const s of [-1,1]) for(const z of [-1.2,1.3]){ const W=[]; GV.add(W,'tor',0x3a2a1a,0,0,0,0.5,0.5,0.5,0,PI/2,0); for(let k=0;k<6;k++) GV.add(W,'box',0x4a3a2a,0,0,0,0.04,0.9,0.05,k/6*PI,0,0); const w=GV.mesh(W); w.position.set(s*0.88,0.55,z); g.add(w); wheels.push(w); }
  const legs=[]; for(const [lx,lz] of [[-0.22,-3.85],[0.22,-3.85],[-0.22,-4.7],[0.22,-4.7]]){ const L=[]; GV.add(L,'cylL',col,0,-0.42,0,0.07,0.85,0.07); const l=GV.mesh(L); l.position.set(lx,1.0,lz); g.add(l); legs.push(l); }
  const man=__C.makePerson(g2Look(r,'rouster')); man.root.position.set(0.9,0,-4.4); g.add(man.root);
  g.position.set(x,c.yAt(32),c.zAt(32)); c.S.g.add(g); const dcol=g2Col(c.S,x-1,c.zAt(32)-2,x+1,c.zAt(32)+2); return {g,wheels,legs,man,x,u:r(),dir:r()<0.5?1:-1,wait:r()*6,c,col:dcol}; }
function g47Dress(c){ G47.drays=[]; if(!c.stl) return; const r=c.rnd; for(let x=-c.W0+27;x<c.W0-20;x+=30){ if(Math.abs(x+3)<10||r()<0.35) continue; G47.drays.push(g47Make(c,x,r)); } }
function g47Build(){ G2.setFns.push(g47Dress); }
function g47Tick(dt){ if(!g2OnRiver()) return; for(const d of G47.drays){ if(!g2Live(d.g)) continue; const c=d.c; if(d.wait>0){ d.wait-=dt; continue; }
    const pp=player.pos, front=d.g.position.z+(d.dir>0?6.5:-6.5); const block=Math.abs(pp.x-d.x)<2.2&&Math.abs(pp.z-front)<3.2; if(!block) d.u+=d.dir*dt*1.3/30; if(d.u>1||d.u<0){ d.u=clamp(d.u,0,1); d.dir*=-1; d.wait=6+Math.random()*10; }
    const dd=lerp(33,5,d.u); d.g.position.set(d.x,c.yAt(dd),c.zAt(dd)); { const z=c.zAt(dd); g2ColMove(d.col,d.x-1.05,d.dir>0?z-2.3:z-6.3,d.x+1.05,d.dir>0?z+6.3:z+2.3); } d.g.rotation.order='YXZ'; d.g.rotation.y=d.dir>0?PI:0; d.g.rotation.x=d.dir>0?-0.124:0.124;
    const ph=G2.t*5; for(const w of d.wheels) w.rotation.x-=dt*2.6; d.legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+(i%2?PI:0)+(i>1?PI/2:0))*0.45);
    d.man.root.visible=d.g.getWorldPosition(new THREE.Vector3()).distanceToSquared(camera.position)<60*60; const F=d.man; const a=Math.sin(ph*0.9); F.legs[0].rotation.x=a*0.5; F.legs[1].rotation.x=-a*0.5; F.arms[0].rotation.x=-a*0.35; F.arms[1].rotation.x=a*0.35; } }
gfxPass('stldrays','Drays and teams working the levee lanes between Front Street and the boats',g47Build,g47Tick,1);
GFXX.stldrays=G47;

/* ---- Pass 48, the levee underfoot: pass 28's granite setts are relaid as a working wharf looks, dark grey and brown
   blocks of uneven length, their edges rounded by iron tires and hooves, mud and straw packed in the joints, dung and
   spilled grain on the stones, and the lower levee dark and wet where the river last stood. The street above the levee
   gets wheel tracks and hoof-churned mud. ---- */
const G48={done:null};
function g48Setts(){ const t=__C.RVB.cobble&&__C.RVB.cobble.map; if(!t||!t.image||!t.image.getContext) return false; const c=t.image, g=c.getContext('2d'), w=c.width, h=c.height; const r=mulberry32(1870);
  g.fillStyle='#3a3530'; g.fillRect(0,0,w,h); const rows=18, bh=h/rows;
  for(let row=0;row<rows;row++){ let x=-(r()*30); while(x<w){ const bw=14+r()*26; const v=72+r()*58|0, br=r()*14-4; g.fillStyle=`rgb(${v+br|0},${v-2|0},${v-8-br|0})`; const inset=1.6+r()*1.2;
      g.beginPath(); const x0=x+inset, y0=row*bh+inset, x1=x+bw-inset, y1=row*bh+bh-inset, rr=2.5+r()*2; g.moveTo(x0+rr,y0); g.lineTo(x1-rr,y0); g.quadraticCurveTo(x1,y0,x1,y0+rr); g.lineTo(x1,y1-rr); g.quadraticCurveTo(x1,y1,x1-rr,y1); g.lineTo(x0+rr,y1); g.quadraticCurveTo(x0,y1,x0,y1-rr); g.lineTo(x0,y0+rr); g.quadraticCurveTo(x0,y0,x0+rr,y0); g.fill();
      const gr=g.createLinearGradient(0,y0,0,y1); gr.addColorStop(0,'rgba(255,250,240,0.10)'); gr.addColorStop(0.5,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,0.25)'); g.fillStyle=gr; g.fill();
      for(let k=0;k<4;k++){ g.fillStyle=`rgba(${r()<0.5?30:200},${r()<0.5?28:192},${r()<0.5?24:180},0.18)`; g.fillRect(x0+r()*(bw-6),y0+r()*(bh-6),1+r()*2.5,1+r()*2); } x+=bw; } }
  for(let i=0;i<220;i++){ const x=r()*w, y=r()*h; g.fillStyle=r()<0.6?'rgba(70,56,40,0.5)':r()<0.5?'rgba(190,170,110,0.45)':'rgba(40,34,26,0.45)'; g.beginPath(); g.ellipse(x,y,2+r()*7,1+r()*3,r()*3,0,7); g.fill(); }
  t.needsUpdate=true; const m=__C.RVB.cobble; if(m.normalMap&&typeof normalFromCanvas==='function'){ const n=normalFromCanvas(c,3.6); n.repeat.copy(m.normalMap.repeat); n.offset.copy(m.normalMap.offset); m.normalMap=n; m.needsUpdate=true; } return true; }
function g48Build(){}
function g48Tick(){ if(typeof __C.RVB==='undefined'||!__C.RVB.cobble||G48.done===__C.RVB.cobble) return; if(!(GFXX.river&&GFXX.river.setts)) return; if(!g48Setts()) return; G48.done=__C.RVB.cobble;
  g2Patch(__C.RVB.cobble,'g48',{},`{ float wet=smoothstep(-49.0,-44.5,vPW.z-(`+__C.RVZ.toFixed(1)+`)); float lane=g2n(vPW.xz*vec2(0.08,0.4)); diffuseColor.rgb*=1.0-wet*0.35; diffuseColor.rgb*=0.92+lane*0.12; }`,null,`roughnessFactor=mix(roughnessFactor,0.35,smoothstep(-49.0,-44.5,vPW.z-(`+__C.RVZ.toFixed(1)+`)));`); }
gfxPass('stlpaving','Worn granite setts, muddy joints and the wet lower levee at St. Louis',g48Build,g48Tick,1);
GFXX.stlpaving=G48;

/* ---- Pass 49, the Eads Bridge by the calendar: the bridge goes up across the Mississippi from the St. Louis levee as
   it did. In 1870 the two river piers rise out of the water inside their derricks and pontoons (the east pier reached
   bedrock February 28, 1870, the west April 1); the piers stand finished early in 1871; from the spring of 1873 the
   steel tube arches reach out from piers and abutments, hung from cables on tall timber towers (no falsework, so the
   channel stayed open), the east span closing in September and the others in December 1873; in the first months of
   1874 the roadway goes on, the towers come down, foot traffic crosses May 24, and on July 4, 1874 the bridge is
   opened. Three spans, the middle 520 feet. The two stand-in piers of 33zr are replaced. Sources: AISC Modern Steel
   (2011), Structure magazine, Missouri S&T Eads notes, Illinois State Museum RiverWeb. Distances are true to scale
   along the bridge; its place on the levee is the game's. ---- */
const G49={g:null,S:null,yk:null};
function g49Y(){ const D=curDate(); return D.getFullYear()+(D.getMonth()+D.getDate()/31)/12; }
function g49Dress(c){ G49.g=null; G49.S=c.S; if(!c.stl) return; const bx=-260*c.dn; g2Sink(c.S.g,bx-30,bx+30,-15,60,__C.RVZ-80,__C.RVZ+260,80,null,c.S.g); const g=new THREE.Group(); c.S.g.add(g); g.position.x=bx; G49.g=g; G49.c=c; G49.yk=null; }
function g49Make(){ const g=G49.g, c=G49.c; while(g.children.length){ const o=g.children.pop(); o.traverse(q=>q.geometry&&q.geometry.dispose()); } const Y=g49Y(); const L=[], T=[];
  const zA=c.zAt(6), z1=c.zS+150, z2=c.zS+310, zB=c.zS+470, deckY=21, gran=0xb8b2a6, granD=0x9a9488, steel=0x3a3e44, timber=0x8a6e4e;
  const pier=(z,fr)=>{ const h=-3+(deckY+3)*fr; GV.add(L,'box',granD,0,-3+(h+3)/2,z,14,h+3,22); if(fr>0.97){ GV.add(L,'box',gran,0,deckY-1.5,z,15,1.2,23); GV.add(L,'box',gran,0,deckY+0.6,z,12,3,8); for(const s of [-1,1]) GV.add(L,'cone',granD,0,-2.6,z+s*11.5,7,1.6,3,0,0,0); } return h; };
  // piers and abutment: rising through 1870, done early 1871
  const fr=clamp((Y-1870.15)/0.95,0.12,1); const h1=pier(z1,fr), h2=pier(z2,clamp((Y-1870.3)/0.85,0.1,1)); GV.add(L,'box',gran,0,c.yAt(6)+(deckY-c.yAt(6))/2,zA-6,16,deckY-c.yAt(6),14);
  if(Y<1871.2){ for(const [z,h] of [[z1,h1],[z2,h2]]){ for(const s of [-1,1]) GV.add(T,'box',timber,s*12,0.6,z,6,1.2,28); for(const s of [-1,1]){ GV.add(T,'cylL',timber,s*5,h+7,z-9,0.25,16,0.25,0,0,s*0.2); GV.add(T,'cylL',timber,s*5,h+7,z+9,0.25,16,0.25,0,0,s*0.2); GV.add(T,'cylL',timber,0,h+12,z,0.2,22,0.2,PI/2,0,0); } } }
  // the arches: four tubes per span, a parabola from springing (y 3) to crown (y 17)
  const spans=[[zA,z1,'west'],[z1,z2,'center'],[z2,zB,'east']]; const closeAt={west:1873.95,center:1873.95,east:1873.7};
  const ribs=[-6.5,-4.2,4.2,6.5]; const deckF=clamp((Y-1874.0)/0.38,0,1), towers=Y>=1873.25&&Y<1874.35, opened=Y>=1874.5;
  for(const [a,b,id] of spans){ const p=clamp((Y-1873.25)/(closeAt[id]-1873.25),0,1); if(p<=0) continue; const Ls=b-a; const yAt=z=>3+14*(1-Math.pow((z-(a+b)/2)/(Ls/2),2));
    for(const xo of ribs){ for(const [s0,s1] of [[0,p*0.5],[1-p*0.5,1]]){ const n=Math.max(2,Math.ceil((s1-s0)*24)); const pts=[]; for(let k=0;k<=n;k++){ const z=a+Ls*(s0+(s1-s0)*k/n); pts.push(new THREE.Vector3(xo,yAt(z),z)); }
        const tg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n*2,0.45,6,false); for(const at of Object.keys(tg.attributes)) if(at!=='position'&&at!=='normal') tg.deleteAttribute(at); const col=new THREE.Color(steel); const cc=new Float32Array(tg.attributes.position.count*3); for(let i=0;i<cc.length;i+=3){ cc[i]=col.r; cc[i+1]=col.g; cc[i+2]=col.b; } tg.setAttribute('color',new THREE.BufferAttribute(cc,3)); L.push(tg); } }
    for(let z=a+4;z<b-3;z+=8){ const s=(z-a)/Ls; if(!(s<p*0.5||s>1-p*0.5)) continue; GV.add(L,'box',steel,0,yAt(z),z,13,0.2,0.2); if(deckF>0&&(s<deckF*0.5||s>1-deckF*0.5)) for(const xo of [-5.4,5.4]) GV.add(L,'box',steel,xo,(yAt(z)+deckY)/2,z,0.25,deckY-yAt(z),0.25); }
    if(deckF>0){ for(const [u0,u1] of [[0,deckF*0.5],[1-deckF*0.5,1]]){ const za=a+Ls*u0, zb=a+Ls*u1; GV.add(L,'box',0x5a5048,0,deckY,(za+zb)/2,15,0.6,zb-za); if(opened||deckF>0.9) for(const s of [-1,1]) GV.add(L,'box',steel,s*7.4,deckY+0.7,(za+zb)/2,0.12,0.9,zb-za); } } }
  // the railway deck, the lower of the two: double track on a floor just over the arch crowns (RiverWeb: "the lower level double railroad tracks")
  if(deckF>0) for(const [a,b] of spans){ const Ls=b-a; for(const [u0,u1] of [[0,deckF*0.5],[1-deckF*0.5,1]]){ const za=a+Ls*u0, zb=a+Ls*u1, zm=(za+zb)/2, ln=zb-za; GV.add(L,'box',0x4a443c,0,deckY-3.6,zm,7.4,0.5,ln); for(const tx of [-2.6,-1.16,1.16,2.6]) GV.add(L,'box',0x2a2a2c,tx,deckY-3.28,zm,0.1,0.14,ln); for(const s of [-1,1]) GV.add(L,'box',steel,s*3.6,deckY-1.8,zm,0.2,3.4,ln*0.02+0.2); } }
  // the stone approach on the St. Louis side: masonry arches carrying the roadway inland over the levee and Front Street (RiverWeb: done by 1872)
  const nA=Math.ceil(clamp((Y-1871.4)/1.4,0,1)*6); for(let i=0;i<nA;i++){ const bay=12, z0=zA-13-i*bay, zc=z0-bay/2, ddc=(c.zS-zc), gy=c.yAt(Math.min(ddc,40)); const top=deckY-i*1.6, r=4.6, yc=gy+Math.max(3,top-gy-r-2.2);
    GV.add(L,'box',gran,0,(gy+yc)/2-0.5,z0,15,yc-gy+1,2.6); if(i===nA-1) GV.add(L,'box',gran,0,(gy+yc)/2-0.5,z0-bay,15,yc-gy+1,2.6);
    for(let t=0;t<=8;t++){ const a=PI*t/8; GV.add(L,'box',granD,0,yc+Math.sin(a)*r,zc+Math.cos(a)*r,15.2,0.9,1.9,-a+PI/2,0,0); }
    for(const s of [-1,1]) GV.add(L,'box',gran,0,yc+r*0.55,zc+s*(r*0.82+0.4),15,r*1.1,1.6); GV.add(L,'box',gran,0,(yc+r+top)/2,zc,15,Math.max(0.6,top-yc-r),bay); GV.add(L,'box',0x5a5048,0,top+0.35,zc,15,0.6,bay); for(const s of [-1,1]) GV.add(L,'box',granD,s*7.3,top+1.0,zc,0.5,0.9,bay); }
  if(towers){ for(const z of [zA,z1,z2]){ for(const s of [-1,1]){ GV.add(T,'box',timber,s*6,deckY+16,z,1.2,32,1.2); for(const d of [-1,1]) GV.add(T,'cylL',0x2a2a2a,s*6,deckY+12,z+d*30,0.05,62,0.05,d*1.02,0,0); } GV.add(T,'box',timber,0,deckY+32,z,13,1,1.2); } }
  const m=GV.mesh(L); if(m) g.add(m); const t=GV.mesh(T); if(t) g.add(t); G49.yk=Math.floor(Y*24); G49.made=true; }
function g49Build(){ G2.setFns.push(g49Dress); }
function g49Tick(){ if(!G49.g||!g2OnRiver()||__C.RVG.set!==G49.S) return; const k=Math.floor(g49Y()*24); if(k!==G49.yk) g49Make(); }
gfxPass('eads','The Eads Bridge rising across the Mississippi by the calendar, 1870 to July 4, 1874',g49Build,g49Tick,1);
GFXX.eads=G49;

/* ---- Pass 50, St. Louis smoke: the city burned soft Illinois coal in its houses, mills and foundries, and its smoke
   was a byword; the first smoke ordinance came in 1867. Dark plumes rise from chimneys and tall mill stacks behind the
   levee, and a brown-grey pall hangs over the city and settles in the air on the levee, worst on cold, still winter
   days. Counts and strengths are design figures. ---- */
const G50={pool:null,mill:null,src:[],stacks:[],S:null,k:0};
function g50Dress(c){ G50.src=[]; G50.stacks=[]; G50.S=c.S; if(!c.stl) return; const r=c.rnd; for(let i=0;i<70;i++){ const x=(r()-0.5)*c.W0*2.2, dd=46+r()*240; G50.src.push([x,c.yAt(40)+14+r()*10+(dd>60?c.T.bh*clamp((dd-60)/200,0,1):0),c.zAt(dd),r()]); }
  const L=[]; for(let i=0;i<7;i++){ const x=(r()-0.5)*c.W0*2.4, dd=70+r()*220, y=c.yAt(40)+(dd>60?c.T.bh*clamp((dd-60)/200,0,1):0), h=26+r()*14; GV.add(L,'cyl',0x7a4a3a,x,y+h/2,c.zAt(dd),1.3,h,1.3); GV.add(L,'cyl',0x3a2a24,x,y+h+0.4,c.zAt(dd),1.6,0.8,1.6); G50.stacks.push([x,y+h+0.8,c.zAt(dd)]); }
  const m=GV.mesh(L); m.userData.noAO=true; c.S.g.add(m); }
function g50Build(){ G50.pool=g14Pool(1100,0x3e3a36,14,9,0.3); G50.mill=g14Pool(500,0x2a2826,18,12,0.38); G2.setFns.push(g50Dress); }
function g50Tick(dt){ g14Step(G50.pool,dt,0.18); g14Step(G50.mill,dt,0.15); const here=g2OnRiver()&&__C.RVG.set===G50.S&&G50.src.length; const cold=gfxCold?gfxCold():0, h=curHour();
  const day=(h>5&&h<21)?1:0.5; const want=here?clamp(0.35+cold*0.65,0,1):0; G50.k+=(want-G50.k)*Math.min(1,dt*0.3); if(!here) return; const v=new THREE.Vector3(), M=G50.S.g.matrixWorld;
  for(const s of G50.src){ if(s[3]>0.3+cold*0.7) continue; if(Math.random()<dt*1.2*day){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(G50.pool,v.x,v.y,v.z,0.3,1.3,0.3,2.2,1); } }
  for(const s of G50.stacks){ if(Math.random()<dt*6*day){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(G50.mill,v.x,v.y,v.z,0.4,2.2,0.4,3.2,1); } }
  if(scene.fog){ const brown=new THREE.Color(0x8a8072); scene.fog.color.lerp(brown,0.35*G50.k); if(scene.fog.density!==undefined) scene.fog.density*=1+0.9*G50.k; else if(scene.fog.far) scene.fog.far*=1-0.35*G50.k; } }
gfxPass('stlsmoke','Soft-coal smoke from St. Louis chimneys and mill stacks, a pall over the city',g50Build,g50Tick,1);
GFXX.stlsmoke=G50;

/* ---- Pass 51, gas on the levee: St. Louis had gas street lighting (the St. Louis Gas-Light Company's letterheads of
   1866 and 1875 survive at the Missouri Historical Society; Laclede Gas Light was chartered in 1857). Iron lamp posts
   stand along the head of the levee and the Front Street walk; at dusk they light, each in its halo with a warm pool on
   the stones. The spacing is a design figure. ---- */
const G51={rec:null};
function g51Dress(c){ G51.rec=null; if(!c.stl) return; const sp=[]; for(let x=-c.W0+10;x<c.W0-8;x+=22){ if(Math.abs(x+3)<4) continue; sp.push([x,c.yAt(28.6),c.zAt(28.6),c.yAt(28.6)]); sp.push([x+11,c.yAt(38.6),c.zAt(38.6),c.yAt(38.6)]); }
  G51.rec=g2LampSet(c.S.g,sp,{h:3.4,pool:10}); G51.n=sp.length; }
function g51Build(){ G2.setFns.push(g51Dress); }
gfxPass('stlgas','Gas lamps along the St. Louis levee and Front Street, lit at dusk',g51Build,null,1);
GFXX.stlgas=G51;

/* ---- Pass 52, people on the levee: the St. Louis levee is crowded in daylight, merchants and clerks with their
   tally books by the piles, passengers with carpetbags and trunks waiting for a boat, idlers on the cotton bales,
   ladies under bonnets on their way to a cabin passage, and men walking the length of it on business. They thin out
   after dark. Who stands where is a design pattern. ---- */
const G52={crowd:[],walk:[]};
function g52Dress(c){ G52.crowd=[]; G52.walk=[]; if(!c.stl) return; const r=c.rnd;
  for(let i=0;i<16;i++){ const k=r(); const look=g2Look(r,k<0.18?'lady':k<0.45?'rouster':'town'); const f=__C.makePerson(look); const x=(r()-0.5)*c.W0*1.7, dd=3+r()*30; if(Math.abs(x+3)<3||(Math.abs(x)<6&&dd>25)) continue;
    const sit=look.coat&&!look.dress&&r()<0.3; f.root.position.set(x,c.yAt(dd)+(sit?0.55:0),c.zAt(dd)); f.root.rotation.y=r()*PI*2; if(sit){ f.legs[0].rotation.x=f.legs[1].rotation.x=-1.4; f.shins[0].rotation.x=f.shins[1].rotation.x=1.4; const P=[]; GV.add(P,'box',r()<0.5?0xd8d0bc:0x9a7a52,0,-0.28,-0.05,0.8,0.56,0.7); const seat=GV.mesh(P); f.root.add(seat); }
    if(!sit&&r()<0.4){ const P=[]; GV.add(P,r()<0.5?'box':'box',r()<0.5?0x5a3a2a:0x3a3a4a,0,0,0,0.5,0.32,0.22); const bag=GV.mesh(P); bag.position.set(0.35,0.18,0.25); f.root.add(bag); }
    c.S.g.add(f.root); const hw=sit?0.45:0.3; const pc=g2Col(c.S,x-hw,c.zAt(dd)-hw,x+hw,c.zAt(dd)+hw); G52.crowd.push({f,ph:r()*6,day:r()<0.75,col:pc,hw}); }
  for(let i=0;i<5;i++){ const x0=(r()-0.5)*c.W0*1.6, dd=20+r()*16, x1=x0+(r()<0.5?-1:1)*(30+r()*50); const w=g2Walker(c.S.g,[[x0,c.yAt(dd),c.zAt(dd)],[x1,c.yAt(dd),c.zAt(dd)]],g2Look(r,r()<0.2?'lady':'town'),{speed:1.2,pause:1+r()*3,active:()=>g2OnRiver()&&__C.RVG.set===c.S}); w.col=g2Col(c.S,x0-0.3,c.zAt(dd)-0.3,x0+0.3,c.zAt(dd)+0.3); G52.walk.push(w); } }
function g52Build(){ G2.setFns.push(g52Dress); }
function g52Tick(dt){ if(!g2OnRiver()||!G52.crowd.length) return; const h=curHour(), day=h>6.5&&h<20; const cp=camera.position, v=new THREE.Vector3(); for(const p of G52.crowd){ p.f.root.getWorldPosition(v); p.f.root.visible=(day||!p.day)&&v.distanceToSquared(cp)<70*70; p.ph+=dt; p.f.head.rotation.y=Math.sin(p.ph*0.4)*0.5; const q=p.f.root.position, k=(day||!p.day)?p.hw:0; g2ColMove(p.col,q.x-k,q.z-k,q.x+k,q.z+k); }
  for(const w of G52.walk){ if(!w.col) continue; const q=w.f.root.position; g2ColMove(w.col,q.x-0.3,q.z-0.3,q.x+0.3,q.z+0.3); } }
gfxPass('stlcrowd','Merchants, passengers, idlers and walkers on the St. Louis levee',g52Build,g52Tick,1);
GFXX.stlcrowd=G52;

/* ---- Pass 53, gas on Main Street, Kansas City: the gas company, incorporated in 1865, first lit the city on October 26,
   1867, with 317 street lamps on ten miles of pipe (the Jackson County history in the AHGP transcription). Iron lamp
   posts stand along both walks of Main Street on the bluff and light at dusk. The spacing is a design figure. ---- */
const G53={rec:null};
function g53Build(){}
function g53Tick(){ if(G53.rec||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root) return; const KZ0=-48000, sp=[];
  for(let z=-214;z<86;z+=28){ if(Math.abs(z+123)<8||Math.abs(z-67)<8) continue; for(const s of [-1,1]){ const x=70+s*9.3, zz=KZ0+z+(s>0?14:0); const y=floorH(x,zz); sp.push([x,y,zz,y]); } }
  G53.rec=g2LampSet(XT.kc.root,sp,{h:3.3,pool:9,keep:true,lit:()=>GFX.place==='kc'}); G53.n=sp.length; }
gfxPass('kcgas','Gas lamps along Main Street, Kansas City, lit since 1867',g53Build,g53Tick,1);
GFXX.kcgas=G53;

/* ---- Pass 54, the boats at the Kansas City levee: the two box-shaped stand-ins for steamboats on the levee across the
   river mouth give way to two packets built like the Hattie May (33zp's outside model), lying with their bows
   upstream, chimneys smoking on banked fires (pass 44). ---- */
const G54={at:[],done:false,sunk:0};
function g54Build(){}
function g54Tick(){ if(G54.done||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root||typeof __C.rvBoat!=='function') return; G54.done=true; const root=XT.kc.root, KZ0=-48000;
  for(const x of [140,220]) G54.sunk+=g2Sink(root,x-20,x+20,-3,16,KZ0-328,KZ0-316,80,null,root);
  if(typeof __C.rvMats==='function') __C.rvMats(); const keepF=__C.FR, keepB=__C.BATCH; for(const x of [140,220]){ const kg=new THREE.Group(); root.add(kg); __C.FR=new THREE.Matrix4().makeRotationY(-PI/2).setPosition(x,0,KZ0-322); __C.BATCH=new Map(); try{ const H=__C.rvBoat(kg,{lod:true}); if(H&&H.stage) H.stage.g.rotation.x=0.05; }catch(e){ console.warn('kc boat',e); } G54.at.push([x,KZ0-322,-PI/2]); }
  __C.FR=keepF; __C.BATCH=keepB; }
gfxPass('kcboats','Two proper packets at the Kansas City levee in place of the box stand-ins',g54Build,g54Tick,1);
GFXX.kcboats=G54;

/* ---- Pass 55, the bluff at Kansas City: the wall of rock and clay between the West Bottoms and Main Street shows what
   it is made of, ledges of grey limestone between bands of yellow-brown loess clay, gullies cut down its face by the
   rain, and raw fresh clay where the city has been grading its streets through the hills ("Hills and hollows
   transposed" is a chapter title in Whitney's Kansas City history). ---- */
const G55={done:false,n:0};
function g55Build(){}
function g55Tick(){ if(G55.done||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root) return; G55.done=true; const want=[0x9a8460,0x8a7656,0xa8946c]; const seen=new Set();
  XT.kc.root.traverse(o=>{ if(!o.isMesh||!o.material||!o.material.color||seen.has(o.material)) return; const h=o.material.color.getHex(); if(!want.includes(h)) return; seen.add(o.material); G55.n++;
    g2Patch(o.material,'g55',{},`{ float y=vPW.y; float band=g2n(vec2((vPW.x+vPW.z)*0.05,y*0.9)); float ledge=smoothstep(0.62,0.7,fract(y*0.33+g2n(vec2(vPW.z*0.03,0.0))*0.4));
      vec3 lime=vec3(0.62,0.6,0.55), clay=vec3(0.66,0.52,0.32); diffuseColor.rgb=mix(diffuseColor.rgb,mix(clay,lime,ledge)*(0.85+0.3*band),0.55);
      float gully=smoothstep(0.7,0.95,g2n(vec2(vPW.z*0.7,y*0.08)))*(1.0-smoothstep(10.0,22.0,y)); diffuseColor.rgb*=1.0-gully*0.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.4,0.42,0.24),smoothstep(17.0,25.0,y)*0.4); }`); }); }
gfxPass('kcbluff','Limestone ledges, loess clay and rain gullies on the Kansas City bluff',g55Build,g55Tick,1);
GFXX.kcbluff=G55;

/* ---- Pass 56, gas comes to Denver: Colonel Archer's Denver Gas Company began laying mains on September 20, 1870, and
   Denver "was first lighted with gas on the 22d of January, 1871" (History of the City of Denver, 1880); the gas went
   at first to the street lamps. From that night iron lamp posts light Larimer, Blake and Wazee in the business blocks;
   before it, the posts are not there. Which streets and the spacing are design figures. ---- */
const G56={rec:null,posts:null};
function g56Build(){}
function g56On(){ const D=curDate(); return D.getFullYear()>1871||(D.getFullYear()===1871&&(D.getMonth()>0||D.getDate()>=22)); }
function g56Tick(){ if(typeof __C.DV==='undefined'||!__C.DV.root) return; if(!G56.rec&&__C.DV.root.children.length){ const JZ0=typeof JZ!=='undefined'?JZ:-14000, sp=[];
    for(const k of ['larimer','blake','wazee']){ const c=__C.DV.st[k]; for(const bk of ['HG','GF','FE','ED']){ const [z0,z1]=__C.DV.blk[bk]; for(let z=z0+6;z<z1-4;z+=26) for(const s of [-1,1]) sp.push([c+s*(__C.DV.hw-0.9),0,JZ0+z+(s>0?13:0),0]); } }
    G56.rec=g2LampSet(__C.DV.root,sp,{h:3.3,pool:9,keep:true,lit:()=>GFX.place==='denver'}); G56.n=sp.length; }
  if(G56.rec) G56.rec.grp.visible=g56On(); }
gfxPass('dvgas','Gas lamps on Denver business streets from January 22, 1871',g56Build,g56Tick,1);
GFXX.dvgas=G56;

/* ---- Pass 57, Denver's chimneys: brick chimneys rise on the city's enterable buildings, and over every built frontage
   the stoves smoke at breakfast, dinner and supper and all day in the cold months. Denver burned pine from the
   foothills and, from 1871, coal from the Boulder field brought by the new railroad (History of the City of Denver),
   so the smoke runs greyer after 1871. Pass 17 left Denver out because the city slides with the depot; these ride
   with it. ---- */
const G57={pool:null,src:[],done:false};
function g57Build(){ G57.pool=g14Pool(900,0x7e7a74,10,8,0.24); }
function g57Make(){ G57.done=true; const r=mulberry32(5757), JZ0=typeof JZ!=='undefined'?JZ:-14000, L=[];
  for(const k of Object.keys(__C.DV.st)){ const c=__C.DV.st[k]; for(const bk of Object.keys(__C.DV.blk)){ const [z0,z1]=__C.DV.blk[bk]; for(let z=z0+4;z<z1-3;z+=__C.DVLOT*1.5){ for(const s of [-1,1]){ let taken=true; try{ taken=__C.dvTaken(k,s<0?'w':'e',z); }catch(e){} if(!taken||r()<0.35) continue; G57.src.push([c+s*(__C.DV.hw+9+r()*4),7+r()*6,JZ0+z,r()]); } } } }
  for(const b of BUILDINGS){ if(b.town!=='denver'||!b.M||!b.w) continue; const h=(b.h||4.2)+(b.upper?b.upper.U||3:0); const p=new THREE.Vector3(b.w*0.25,h+0.6,(b.d||8)*0.3).applyMatrix4(b.M); GV.add(L,'box',0x8a4a3a,p.x,p.y,p.z,0.7,1.6,0.7); GV.add(L,'box',0x5a3a2e,p.x,p.y+0.85,p.z,0.85,0.12,0.85); G57.src.push([p.x,p.y+1,p.z,-1]); }
  const m=GV.mesh(L); if(m){ m.userData.noAO=true; __C.DV.root.add(m); } }
function g57Tick(dt){ const P=G57.pool; g14Step(P,dt,0.25); if(typeof __C.DV==='undefined'||!__C.DV.root||GFX.place!=='denver') return; if(!G57.done&&__C.DV.root.children.length) g57Make();
  const h=curHour(), cold=gfxCold?gfxCold():0; const meal=(h>5.5&&h<7.5)||(h>11&&h<12.8)||(h>17&&h<19)?1:0.22; const k=Math.max(meal,cold); const y=curDate().getFullYear(); P.p.material.uniforms.uC.value.setHex(y>=1871?0x6e6a66:0x8a8680);
  const v=new THREE.Vector3(), M=__C.DV.root.matrixWorld; for(const s of G57.src){ if(s[3]>k) continue; if(Math.random()<dt*1.3){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(P,v.x,v.y,v.z,0.2,1.0,0.2,1.5,1); } } }
gfxPass('dvsmoke','Brick chimneys and stove smoke over Denver, greyer with Boulder coal from 1871',g57Build,g57Tick,1);
GFXX.dvsmoke=G57;

/* ---- Pass 58, the City Ditch running: the laterals of Denver's City Ditch (dug from 1865 to water the town's gardens
   and street trees) carry moving water along Lawrence and Arapahoe and their cross streets, catching the light,
   through the irrigation season; from November to March the channels stand dry or skimmed with ice. The season's
   dates are design figures. ---- */
const G58={m:null,mesh:null,done:false};
function g58Build(){}
function g58Make(){ G58.done=true; const JZ0=typeof JZ!=='undefined'?JZ:-14000; const tex=ctex(64,256,(g,w,h)=>{ g.fillStyle='#4a6a72'; g.fillRect(0,0,w,h); for(let i=0;i<160;i++){ g.fillStyle='rgba(200,220,225,'+(0.15+Math.random()*0.35).toFixed(2)+')'; g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,4+Math.random()*16); } }); tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  G58.tex=tex; G58.m=new THREE.MeshStandardMaterial({map:tex,color:0xffffff,roughness:0.15,metalness:0.1,transparent:true,opacity:0.9}); const P=[];
  const strip=(x0,z0,x1,z1)=>{ const g=new THREE.PlaneGeometry(0.42,Math.hypot(x1-x0,z1-z0)); g.rotateX(-PI/2); g.rotateY(Math.atan2(x1-x0,z1-z0)); g.translate((x0+x1)/2,0.05,(z0+z1)/2); const uv=g.attributes.uv; const L=Math.hypot(x1-x0,z1-z0); for(let i=0;i<uv.count;i++) uv.setY(i,uv.getY(i)*L/3); P.push(g); };
  for(const k of ['lawrence','arapahoe']){ const c=__C.DV.st[k]; for(const s of [-1,1]) strip(c+s*10.6,JZ0-510,c+s*10.6,JZ0+50); }
  for(const z of Object.values(__C.DV.xs)) for(const s of [-1,1]) strip(48,JZ0+z+s*10.6,424,JZ0+z+s*10.6);
  const g=mergeGeometries(P,false); P.forEach(x=>x.dispose()); G58.mesh=new THREE.Mesh(g,G58.m); G58.mesh.userData.noAO=true; __C.DV.root.add(G58.mesh); }
function g58Tick(dt){ if(typeof __C.DV==='undefined'||!__C.DV.root||GFX.place!=='denver') return; if(!G58.done&&__C.DV.root.children.length) g58Make(); if(!G58.mesh) return;
  const m=curDate().getMonth()+1, run=m>=4&&m<=10; G58.mesh.visible=run||m===3||m===11; G58.tex.offset.y-=dt*(run?0.35:0); G58.m.color.setHex(run?0xffffff:0xd8e4ea); G58.m.opacity=run?0.9:0.5; }
gfxPass('dvditch','Water running in the City Ditch laterals through the irrigation season',g58Build,g58Tick,1);
GFXX.dvditch=G58;

/* ---- Pass 59, the streets of every town: the dirt streets of Abilene, Hays, Kansas City, Denver, Cheyenne, Golden and
   Central City (one shared street surface in 33u1's town kit) get what Bluestem's Main Street got in pass 16: wheel
   tracks worn into the dirt both ways, hoof-churned ground, droppings, and after rain, standing puddles that shine and
   slowly dry. ---- */
const G59={u:{uWet:{value:0}},done:false};
function g59Build(){}
function g59Tick(){ if(typeof DVM==='undefined'||!DVM.street) return; if(!G59.done){ G59.done=true; for(const SM of [DVM.street,DVM.cross]) if(SM)
    g2Patch(SM,'g59',G59.u,`{ vec2 p=vPW.xz; float tx=exp(-pow(fract(p.x*0.42+g2n(p*0.05)*0.6)-0.5,2.0)/0.004); float tz=exp(-pow(fract(p.y*0.42+g2n(p.yx*0.05)*0.6)-0.5,2.0)/0.004);
      float track=max(tx*step(0.55,g2n(vec2(p.x*0.03,p.y*0.6))),tz*step(0.55,g2n(vec2(p.x*0.6,p.y*0.03))))*0.8; float churn=g2n(p*1.8)*g2n(p*0.4);
      float dung=step(0.93,g2n(p*3.7))*step(0.5,g2n(p*0.2)); float pud=smoothstep(0.66,0.72,g2n(p*0.11+3.0))*uWet;
      diffuseColor.rgb*=1.0-track*0.3; diffuseColor.rgb*=0.82+churn*0.36; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.24,0.2,0.14),dung*0.7);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.55,uWet*0.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.32,0.34,0.36),pud*0.6); }`,null,
      `roughnessFactor=mix(roughnessFactor,0.08,smoothstep(0.66,0.72,g2n(vPW.xz*0.11+3.0))*uWet);`); }
  const w=GFXX.weather&&GFXX.weather.wet!==undefined?GFXX.weather.wet:(typeof WEATHER!=='undefined'?WEATHER.k:0); G59.u.uWet.value=clamp(w,0,1); }
gfxPass('citystreets','Wheel tracks, churned ground, droppings and puddles in every town street',g59Build,g59Tick,1);
GFXX.citystreets=G59;

/* ---- Pass 60, fronts that read right: pass 16's peeling paint threw pale blotches over whole walls of the big depots
   in Kansas City and Denver; peeling now keeps to the low, splashed boards and under the sills, smaller and rarer,
   and the fading stays. Brick fronts in every town get what brick shows after a few years of stoves and weather:
   soot darkening toward the cornice, dark drip stains under the window heads, and pale efflorescence near the
   ground. ---- */
const G60={done:false,n:0};
function g60Build(){ // retune pass 16's peeling in place, for every material it patched
  for(const m of [M.white,M.red,M.green,M.ochre,M.blue,M.tan,M.sage,M.rose]){ if(!m||!m.userData.g16p) continue; const prev=m.onBeforeCompile; m.onBeforeCompile=function(sh,r){ prev.call(this,sh,r); sh.fragmentShader=sh.fragmentShader.replace('float peel=smoothstep(0.76-low*0.08,0.785-low*0.08,pe);','float peel=smoothstep(0.83-low*0.1,0.85-low*0.1,pe)*(0.35+0.65*low);').replace('peel*0.85);','peel*0.7);'); };
    const pk=m.customProgramCacheKey.bind(m); m.customProgramCacheKey=()=>pk()+'|g60'; m.needsUpdate=true; G60.n++; } }
function g60Tick(){ if(G60.done||typeof DVM==='undefined'||!DVM.brick) return; G60.done=true;
  for(const m of [DVM.brick,DVM.brickD,DVM.brickP]) g2Patch(m,'g60b',{},`{ vec3 w=mod(vPW,2048.0); float top=smoothstep(5.0,13.0,w.y); float drip=smoothstep(0.7,0.95,g2n(vec2((w.x+w.z)*2.2,w.y*0.25)))*(0.6+0.4*g2n(vec2((w.x+w.z)*0.5,0.0)));
    float efflo=(1.0-smoothstep(0.0,0.9,w.y))*smoothstep(0.5,0.8,g2n(vec2(w.x+w.z,w.y)*1.3)); diffuseColor.rgb*=1.0-top*0.22-drip*0.14; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.78,0.76,0.7),efflo*0.35); }`); }
gfxPass('facades','Peeling paint kept low and small; soot, drips and efflorescence on brick',g60Build,g60Tick,1);
GFXX.facades=G60;


return {};
};
