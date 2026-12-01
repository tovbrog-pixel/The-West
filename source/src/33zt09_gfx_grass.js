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
function g9Key(K){ const d=seasDoy(); for(let i=1;i<K.length;i++){ if(K[i][0]>=d){ const a=K[i-1], b=K[i], t=(d-a[0])/Math.max(1,b[0]-a[0]); return Array.isArray(a[1])?a[1].map((v,j)=>lerp(v,b[1][j],t)):lerp(a[1],b[1],t); } } return K[K.length-1][1]; }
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
function g9Flowers(){ const rnd=mulberry32(6033); const spots=g8Spots((x,z)=>z>-600&&z<HOZ+2600&&gfxNoise(x*0.04+3,z*0.04)>0.6);
  for(const [name,col,kind,f0,p0,p1,f1,h,ct] of G9_FL){ const parts=[]; const stemC=0x5a6a32;
    GV.add(parts,'cylL',stemC,0,0.5,0,0.008,1,0.008);
    if(kind==='daisy'){ for(let p=0;p<7;p++){ const a=p/7*PI*2; GV.add(parts,'box',col,Math.cos(a)*0.05,0.99,Math.sin(a)*0.05,0.06,0.006,0.022,0,-a,name==='pale coneflower'?-0.6:-0.15); } GV.add(parts,'sphL',0x4a2a12,0,1.01,0,0.026,0.026,0.026); }
    else if(kind==='cup'){ GV.add(parts,'cone',col,0,1.03,0,0.06,0.08,0.06,PI,0,0); }
    else if(kind==='flat'){ GV.add(parts,'sphL',col,0,1.0,0,0.1,0.035,0.1); }
    else if(kind==='spike'){ GV.add(parts,'cylL',col,0,0.86,0,0.035,0.34,0.035); GV.add(parts,'cone',col,0,1.06,0,0.035,0.08,0.035); }
    else { GV.add(parts,'cone',col,0.03,0.95,0,0.06,0.28,0.06,0,0,0.4); GV.add(parts,'cone',col,-0.03,0.9,0.02,0.05,0.22,0.05,0,0,-0.4); }
    const geo=mergeGeometries(parts,false); parts.forEach(p=>p.dispose()); const N=1800; const im=new THREE.InstancedMesh(geo,GV.material(),N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0, cs=null, cn=0;
    for(let i=0;i<N*3&&k<N&&spots.length;i++){ if(cn<=0){ cs=spots[(rnd()*spots.length)|0]; cn=5+((rnd()*10)|0); } cn--; const s=cs; const x=s[0]+(rnd()-0.5)*2.6, z=s[2]+(rnd()-0.5)*2.6; if(inBuilding(x,z)) continue; const sc=h*(0.7+rnd()*0.6); m.compose(new THREE.Vector3(x,terrainH(x,z),z),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.2,rnd()*6.3,(rnd()-0.5)*0.2)),new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k++,m); }
    im.count=0; im.userData.max=k; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G9.flowers.push({name,im,f0,p0,p1,f1,ct:ct.split(',')}); } }
function g9Tick(dt){ const ct=G9_CT[gfxCountry()]||1; const h=g9Key(G9_H); const md=seasMD(); G9.uGH.value=h*ct; const d=seasDoy(); G9.uSeed.value=clamp((d-215)/20,0,1)*clamp((345-d)/30,0,1)*(gfxCountry()==='short'||gfxCountry()==='plains'?0.3:1);
  const t=g9Key(G9_TIP); G9.uTip.value.setRGB(t[0],t[1],t[2]); const w=GW.speed*(0.6+0.4*GW.gust); G9.uLean.value.set(GW.x*w*0.5,GW.z*w*0.5); G9.uWS.value=w;
  if(SKY.grassMat&&SKY.grassMat.userData.shader&&SKY.grassMat.userData.shader.uniforms.uTime) {} // the existing sway clock keeps running
  for(const F of G9.flowers){ let b=0; if(d>=F.f0&&d<=F.f1) b=d<F.p0?(d-F.f0)/Math.max(1,F.p0-F.f0):d>F.p1?(F.f1-d)/Math.max(1,F.f1-F.p1):1; if(!F.ct.includes(gfxCountry())&&gfxCountry()!=='river') b*=0.15; const n=Math.floor(F.im.userData.max*clamp(b,0,1)); if(F.im.count!==n) F.im.count=n; F.im.visible=n>0; } }
gfxPass('grass','Growing grass, seed heads, wind lean and wildflowers',g9Build,g9Tick,1);
GFXX.grass=G9;
