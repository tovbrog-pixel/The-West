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
  if(typeof riverZ==='function'&&typeof RANGE!=='undefined'){ for(let x=RANGE.x0;x<RANGE.x1;x+=1.2){ const z=riverZ(x); for(const s of [-1,1]) if(rnd()<0.5&&gfxNoise(x*0.05,s)>0.4) edge(x,z+s*10.6); } }
  const im=new THREE.InstancedMesh(geo,G10.reedMat,pts.length); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); pts.forEach(([x,z],i)=>{ const s=0.7+rnd()*0.6; m.compose(new THREE.Vector3(x,terrainH(x,z)-0.05,z),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.15,rnd()*6.3,(rnd()-0.5)*0.15)),new THREE.Vector3(s,s,s)); im.setMatrixAt(i,m); });
  im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G10.reeds=im; }
function g10Build(){ g10Scan(); g10Reeds(); }
const _g10v=new THREE.Vector3();
function g10Tick(dt){ G10.uWT.value+=dt; _g10v.copy(sun.position).sub(sun.target.position).normalize(); G10.uWSun.value.copy(_g10v); G10.uWSunC.value.copy(sun.color).multiplyScalar(Math.min(1.5,sun.intensity*0.5));
  if(SKY.dome){ const U=SKY.dome.material.uniforms; G10.uWSky.value.copy(U.top.value); G10.uWHor.value.copy(U.hor.value); }
  G10.uWIce.value=inMD(1205,228)?1:0; G10.uWRain.value=typeof WEATHER!=='undefined'?WEATHER.k:0;
  if(G10.reedMat){ const d=seasDoy(); const k=d<95||d>320?1:d>250?(d-250)/70:0; G10.reedMat.color.setRGB(lerp(1,1.55,k),lerp(1,1.15,k),lerp(1,0.85,k)); }
  G10.scanT-=dt; if(G10.place!==GFX.place){ G10.place=GFX.place; G10.scanT=Math.min(G10.scanT,0.4); } if(G10.scanT<0){ G10.scanT=4; g10Scan(); } }
gfxPass('water','Moving water with sky reflection and glints, cattails',g10Build,g10Tick,1);
GFXX.water=G10;
