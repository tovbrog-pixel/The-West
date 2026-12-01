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
function g31Tick(dt){ if(typeof RVB==='undefined'||!RVB.wmat) return; const U=G31.u; if(G31.done!==RVB.wmat){ G31.done=RVB.wmat; if(RVB.wmat.isMeshStandardMaterial){ RVB.wmat.roughness=0.5; g2Patch(RVB.wmat,'g31',U,G31_FRAG,G31_EMIS); } }
  if(!g2OnRiver()) return; U.uT.value+=dt; const o=RVB.wtex.offset; U.uFlow.value.set(o.x*31.82,-o.y*31.82); const ph=typeof RVX!=='undefined'?RVX.PHI:0; const fl=RVX.dir==='down'?1:-1; U.uDir.value.set(Math.sin(ph)*fl+1e-4,-Math.cos(ph)*fl);
  if(scene.fog&&scene.fog.color) U.uSky.value.copy(scene.fog.color).lerp(new THREE.Color(0.45,0.6,0.85),0.4).multiplyScalar(0.7); U.uRain.value=typeof WEATHER!=='undefined'?clamp(WEATHER.k,0,1):0; U.uNight.value=typeof nightF!=='undefined'?nightF:0;
  U.uSunD.value.copy(sun.position).sub(sun.target.position).normalize(); U.uSunC.value.copy(sun.color).multiplyScalar(Math.min(1.4,sun.intensity*0.45)); }
gfxPass('missouri','The Missouri moving: boils, seams, glitter, sky and rain rings',g31Build,g31Tick,1);
GFXX.missouri=G31;
