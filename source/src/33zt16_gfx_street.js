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
