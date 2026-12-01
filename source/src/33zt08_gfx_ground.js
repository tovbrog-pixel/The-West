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
  const rnd=mulberry32(87011); const buff=(x,z)=>z>HOZ-330||(z<-160&&z>-600);
  const spots=g8Spots(buff); for(let i=0;i<spots.length&&G8.wallows.length<140;i++){ const s=spots[(rnd()*spots.length)|0]; if(G8.wallows.some(w=>Math.hypot(w.x-s[0],w.z-s[2])<14)) continue; const r=1.6+rnd()*1.9;
    const d=g8Decal(s[0],s[2],r,wm); d.rotation.y=rnd()*6; const wet=rnd()<0.35?g8Decal(s[0],s[2],r*0.55,G8.wet,14,0.05):null; G8.wallows.push({x:s[0],z:s[2],r,d,wet}); }
  // buffalo trails down to the Saline, single file, two or three side by side
  if(typeof riverZ==='function'){ const tm=new THREE.MeshStandardMaterial({color:0x9a8460,roughness:1,transparent:true,opacity:0.45,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
    const rs=g8Spots((x,z)=>z>HOZ+400); const pos=[], idx=[]; let vi=0;
    for(let t=0;t<34&&rs.length;t++){ const s=rs[(rnd()*rs.length)|0]; const lanes=1+((rnd()*2)|0); for(let l=0;l<lanes;l++){ let x=s[0]+l*1.5, z=s[2]; const dir=Math.sign(riverZ(x)-z)||1; let ph=rnd()*6;
      for(let k=0;k<150;k++){ const tz=riverZ(x); if(Math.abs(tz-z)<6) break; const ang=Math.sin(ph+k*0.11)*0.5; const dx=Math.sin(ang)*1.2, dz=dir*Math.cos(ang)*1.2; const nx=x+dx, nz=z+dz; const L=Math.hypot(dx,dz), px=-dz/L*0.14, pz=dx/L*0.14;
        for(const [a,b] of [[x,z],[nx,nz]]){ pos.push(a+px,Math.max(gfxGroundY(a+px,b+pz),terrainH(a+px,b+pz))+0.05,b+pz, a-px,Math.max(gfxGroundY(a-px,b-pz),terrainH(a-px,b-pz))+0.05,b-pz); } idx.push(vi,vi+1,vi+2, vi+1,vi+3,vi+2); vi+=4; x=nx; z=nz; } } }
    if(pos.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); const me=new THREE.Mesh(g,tm); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); G8.trails=me; } } }
function g8Tick(dt){ const A=G8_AIR[gfxCountry()]||G8_AIR.mixed; const md=seasMD(); const late=(md>=720&&md<=1031)?0.15:0; G8.uDry.value+=(A[0]+late-G8.uDry.value)*Math.min(1,dt); G8.uBare.value+=(A[1]-G8.uBare.value)*Math.min(1,dt);
  G8.uSnow.value=typeof WINTER!=='undefined'?clamp(WINTER.cover*1.3,0,1):0;
  // water stands in some wallows after rain and through the wet weeks of spring (April 20 to June 15); ice in a hard frost
  if(G8.wet){ const wetT=(typeof WEATHER!=='undefined'?WEATHER.k:0)>0.3||(md>=420&&md<=615)?0.85:0; G8.wet.opacity+=(wetT-G8.wet.opacity)*Math.min(1,dt*0.2); G8.wet.color.setHex(G8.uSnow.value>0.2?0xb8c4cc:0x5a5a48); }
  G8.scanT-=dt; if(G8.place!==GFX.place){ G8.place=GFX.place; G8.scanT=Math.min(G8.scanT,0.3); } if(G8.scanT<0){ G8.scanT=3; g8Scan(); } }
gfxPass('ground','Ground variation, buffalo wallows and trails',g8Build,g8Tick,1);
GFXX.ground=G8;
