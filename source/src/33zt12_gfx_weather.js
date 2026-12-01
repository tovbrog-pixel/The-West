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
function g12Tick(dt){ const ts=Math.max(1,(SPEEDS[speedIdx]||1)); const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const inB=GL3.inB;
  // wetting and drying: soaked in about ten game minutes of hard rain, dry in a few hours of sun
  const gdt=dt*ts/60; if(rain>0.15) G12.wet=Math.min(1,G12.wet+gdt*rain*0.1); else G12.wet=Math.max(0,G12.wet-gdt*(0.004+0.008*(1-nightF)));
  for(const e of G12.mats){ e.m.roughness=lerp(e.r,0.22,G12.wet*0.85); e.m.color.copy(e.c).lerp(_g12d.copy(e.c).multiplyScalar(0.62),G12.wet); }
  G12.uSnow.value=typeof WINTER!=='undefined'?clamp(WINTER.cover*1.2,0,1):0;
  // rain slant and splashes
  if(WEATHER.rain&&WEATHER.rain.visible){ const a=WEATHER.rain.geometry.attributes.position.array; const sx=GW.x*GW.speed*0.9, sz=GW.z*GW.speed*0.9; for(let i=0;i<a.length;i+=6){ a[i]-=sx*0.5; a[i+2]-=sz*0.5; a[i+3]+=sx*0.5; a[i+5]+=sz*0.5; } WEATHER.rain.geometry.attributes.position.needsUpdate=true; }
  const S=G12.splash; if(S){ if(rain>0.2&&!inB){ S.acc+=dt*rain*260; const p=player.pos; while(S.acc>1){ S.acc--; const i=S.i=(S.i+1)%S.N; const x=p.x+(Math.random()-0.5)*26, z=p.z+(Math.random()-0.5)*26; S.pos[i*3]=x; S.pos[i*3+1]=Math.max(terrainH(x,z),inBuilding(x,z)?-99:0)+0.03; S.pos[i*3+2]=z; S.age[i]=0; } }
    for(let i=0;i<S.N;i++) if(S.age[i]<1) S.age[i]+=dt; S.sp.geometry.attributes.position.needsUpdate=true; S.sp.geometry.attributes.age.needsUpdate=true; }
  // lightning: a bolt with each flash
  if(WEATHER.flash>0.1&&G12.lastFlash<=0.1&&!inB){ const a=Math.random()*PI*2, d=350+Math.random()*700; const bx=camera.position.x+Math.cos(a)*d, bz=camera.position.z+Math.sin(a)*d; const arr=G12.bolt.geometry.attributes.position.array; let x=bx, y=420, z=bz, k=0;
    for(let s=0;s<32&&k<arr.length-5;s++){ const nx=x+(Math.random()-0.5)*40, ny=y-12-Math.random()*16, nz=z+(Math.random()-0.5)*40; arr[k++]=x; arr[k++]=y; arr[k++]=z; arr[k++]=nx; arr[k++]=Math.max(ny,0); arr[k++]=nz; x=nx; y=ny; z=nz; if(y<=0) break; } for(;k<arr.length;k++) arr[k]=arr[k%6]; G12.bolt.geometry.attributes.position.needsUpdate=true; G12.boltT=0.22; }
  G12.lastFlash=WEATHER.flash; if(G12.boltT>0){ G12.boltT-=dt; G12.bolt.material.opacity=(G12.boltT>0.12||Math.random()<0.5)?1:0.2; } else G12.bolt.material.opacity=0;
  // breath: the player's own, and the people near you
  const cold=gfxCold(); if(cold>0.5&&!inB){ G12.playerBreath-=dt; if(G12.playerBreath<0){ G12.playerBreath=(PLAYER_SPEED>3?1.6:3.4)+Math.random(); camera.getWorldDirection(_g12v); gvapPuff(camera.position.x+_g12v.x*0.32,camera.position.y-0.12,camera.position.z+_g12v.z*0.32,_g12v.x*0.6,_g12v.z*0.6,0.22,4); }
    G12.breathT-=dt; if(G12.breathT<0){ G12.breathT=0.35; for(const n of GM6.near){ if(Math.random()>0.12||!n.f||!n.f.head) continue; n.f.head.updateWorldMatrix(true,false); _g12v.set(0,0.09,0.13).applyMatrix4(n.f.head.matrixWorld); const fy=n.g.rotation.y; gvapPuff(_g12v.x,_g12v.y,_g12v.z,Math.sin(fy)*0.4,Math.cos(fy)*0.4,0.18,3); } } }
  // morning fog in the hollows: calm, clear, spring or fall, sunrise to about nine
  const h=curHour(), md=seasMD(); const fogDay=(md>=320&&md<=531)||(md>=901&&md<=1115); const calm=GW.speed<0.45&&rain<0.1&&GSKY.cov<0.5; const want=G12.forceFog?1:fogDay&&calm&&h>4.5&&h<9.5&&(gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='river')?clamp((9.5-h)/2,0,1)*clamp((h-4.5)/0.7,0,1):0;
  G12.fogK+=(want-G12.fogK)*Math.min(1,dt*0.5); const F=G12.fog; F.visible=G12.fogK>0.01&&!inB; if(F.visible){ F.position.set(player.pos.x,terrainH(player.pos.x,player.pos.z),player.pos.z); F.children.forEach((pl,i)=>{ pl.material.opacity=G12.fogK*0.55*pl.material.userData.o; pl.material.map.offset.x+=dt*0.004*(i+1); pl.material.color.setScalar(lerp(0.45,1,1-nightF)); }); } }
gfxPass('weather','Wet sheen, rain slant and splashes, lightning, roof snow, breath, morning fog',g12Build,g12Tick,1);
GFXX.weather=G12;
GFXX.setRain=k=>{ WEATHER.target=k; WEATHER.k=k; }; GFXX.setWet=k=>{ G12.wet=k; };
