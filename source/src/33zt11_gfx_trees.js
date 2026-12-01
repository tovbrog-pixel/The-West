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
  if(typeof riverZ==='function'&&typeof RANGE!=='undefined') for(let i=0;i<14;i++){ const x=RANGE.x0+60+rnd()*(RANGE.x1-RANGE.x0-120); spots.push([x,riverZ(x)+(rnd()<0.5?-1:1)*(13+rnd()*4),0.85+rnd()*0.45]); }
  for(const [x,z,s] of spots){ if(inBuilding(x,z)) continue; g11Tree(x,z,s,rnd,trunks,cards); }
  if(trunks.length){ const tg=mergeGeometries(trunks,false); trunks.forEach(g=>g.dispose()); const tm=new THREE.Mesh(tg,G11.barkMat); tm.castShadow=true; tm.receiveShadow=true; scene.add(tm); G11.trunks=tm; for(const t of G11.trees) col(t.x-0.5,t.z-0.5,t.x+0.5,t.z+0.5); }
  const per=9, N=cards.length*per; const pg=new THREE.PlaneGeometry(1.7,1.7); const im=new THREE.InstancedMesh(pg,G11.leafMat,N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); let k=0;
  for(const [p,s] of cards) for(let j=0;j<per;j++){ const o=new THREE.Vector3((rnd()-0.5)*2.6*s,(rnd()-0.4)*1.8*s,(rnd()-0.5)*2.6*s).add(p); q.setFromEuler(new THREE.Euler(rnd()*6.3,rnd()*6.3,rnd()*6.3)); const sc=(0.8+rnd()*0.6)*s; m.compose(o,q,new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k,m); c.setRGB(0.85+rnd()*0.3,0.85+rnd()*0.3,0.8+rnd()*0.3); im.setColorAt(k,c); k++; }
  im.count=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G11.cards=im; }
const _g11c=new THREE.Color(), _g11y=new THREE.Color(0xd8b830), _g11v=new THREE.Vector3();
function g11Tick(dt){ G11.uT.value+=dt; _g11v.copy(sun.position).sub(sun.target.position).normalize(); G11.uSunB.value.copy(_g11v); G11.uBack.value.copy(sun.color).multiplyScalar(Math.min(1.2,sun.intensity*0.45));
  if(!G11.cards) return; const d=seasDoy(); // leaves: out April 25 to May 15, yellow from October 5, gone by November 5
  let cover=d<115?0:d<135?(d-115)/20:d<278?1:d<309?1-(d-278)/31:0; const yel=clamp((d-272)/14,0,1)*(d<315?1:0);
  const L=seasLeaf?seasLeaf():null; _g11c.copy(L&&L.col?L.col:new THREE.Color(0x86a04a)); if(d>=115&&d<140) _g11c.lerp(new THREE.Color(0xa8c860),0.6); _g11c.lerp(_g11y,yel);
  G11.leafMat.color.copy(_g11c); G11.cards.visible=cover>0.02; G11.leafMat.alphaTest=lerp(0.92,0.5,cover); }
gfxPass('trees','Leafy canopies and plains cottonwoods',g11Build,g11Tick,1);
GFXX.trees=G11;
