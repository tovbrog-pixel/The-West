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
function g25Road(){ const pts=[[78,HOZ+40],[86,HOZ+200],[70,HOZ+380],[40,HOZ+600],[66,HOZ+820],[52,HOZ+1000],[60,HOZ+1090]]; const pos=[], uv=[], idx=[]; let run=0;
  const groundAt=(x,z)=>(z>RANGE.z0?rangeH(x,z):0), drawn=(x,z)=>(z>RANGE.z0?Math.max(gfxGroundY(x,z),rangeH(x,z)):0);
  const U=[-1.6,-0.8,0,0.8,1.6], C=U.length;
  for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], L=Math.hypot(x1-x0,z1-z0), dx=(x1-x0)/L, dz=(z1-z0)/L, px=-dz, pz=dx; const steps=Math.ceil(L/1.0); const base=pos.length/3;
    for(let k=0;k<=steps;k++){ const s=k/steps*L, x=x0+dx*s, z=z0+dz*s;
      for(let c=0;c<C;c++){ const u=U[c], vx=x+px*u, vz=z+pz*u; pos.push(vx,drawn(vx,vz)+0.05,vz); uv.push((u+1.6)/3.2,(run+s)/6); }
      if(k<steps) for(let c=0;c<C-1;c++){ const a=base+k*C+c, b=a+C; idx.push(a,a+1,b, a+1,b+1,b); } }
    run+=L; }
  // the original slabs of 33o_range float where the drawn ground dips between height samples: sink them under the ribbon
  const segD=(x,z)=>{ let best=1e9; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], ex=x1-x0, ez=z1-z0, t=Math.max(0,Math.min(1,((x-x0)*ex+(z-z0)*ez)/(ex*ex+ez*ez))); best=Math.min(best,Math.hypot(x-x0-ex*t,z-z0-ez*t)); } return best; };
  let sunk=0; const wv=new THREE.Vector3(); scene.traverse(o=>{ if(!o.isMesh||o.material!==M.dirtFloor||!o.geometry?.attributes?.position) return; const P=o.geometry.attributes.position; o.updateMatrixWorld(); let ch=false;
    for(let i=0;i<P.count;i++){ wv.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(o.matrixWorld); if(wv.z<HOZ+30||wv.z>HOZ+1100||wv.x<20||wv.x>100) continue; if(segD(wv.x,wv.z)<3.3){ P.setY(i,P.getY(i)-0.5); ch=true; sunk++; } }
    if(ch){ P.needsUpdate=true; o.geometry.computeBoundingSphere(); } }); G25.sunk=sunk;
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  const t=T.dirt.clone(); t.repeat.set(1,1); t.needsUpdate=true; const m=new THREE.MeshStandardMaterial({map:t,color:0xb4a080,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n { float u=vMapUv.x; float r=exp(-pow((u-0.27)/0.06,2.0))+exp(-pow((u-0.73)/0.06,2.0)); float e=smoothstep(0.0,0.12,u)*smoothstep(1.0,0.88,u); float mid=exp(-pow((u-0.5)/0.09,2.0)); diffuseColor.rgb*=1.0-r*0.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.24,0.22,0.09),mid*0.5); diffuseColor.a=1.0; diffuseColor.rgb=mix(vec3(0.30,0.27,0.12),diffuseColor.rgb,e); }'); };
  const me=new THREE.Mesh(g,m); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); G25.road=me; }

function g25Build(){ g25Road(); const hg=g25HideGeo(); const hmat=new THREE.MeshStandardMaterial({color:0xd8c49a,roughness:0.9,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); const stake=new THREE.MeshStandardMaterial({color:0x8a6a44,roughness:1});
  const lay=(x,y,z,ry,sc)=>{ const m=new THREE.Mesh(hg,hmat); m.position.set(x,y+0.045,z); m.rotation.y=ry; m.scale.setScalar(sc); m.receiveShadow=true; scene.add(m); };
  if(typeof RANGE!=='undefined'&&RANGE.camp){ const C=RANGE.camp, y=rangeH(C.x,C.z); for(let i=0;i<8;i++) lay(C.x-12+(i%4)*3.2,y,C.z-10-Math.floor(i/4)*3.0,0.2+PI/2,1.22); }
  if(typeof HAYS!=='undefined'&&HAYS.camp){ const C=HAYS.camp; for(let i=0;i<9;i++) lay(C.x+24+(i%3)*4.2,0,C.z+8+Math.floor(i/3)*4.4,PI/2,1.3); }
  // skeletons on the range
  const P=[]; const W=0xe0dace, G=0xcac2ae; GV.add(P,'sphL',W,0,0.18,0.95,0.17,0.14,0.26); for(const s of [-1,1]) GV.add(P,'cone',0x2a2420,s*0.2,0.24,0.92,0.04,0.22,0.04,0,0,s*1.25);
  GV.add(P,'cylL',G,0,0.12,0.05,0.05,1.6,0.05,PI/2,0,0); for(let r=0;r<9;r++){ const z=0.5-r*0.12; for(const s of [-1,1]) GV.add(P,'cylL',W,s*0.16,0.14,z,0.018,0.42,0.018,0,0,s*(1.1+r*0.04)); }
  GV.add(P,'sphL',G,0,0.1,-0.75,0.22,0.08,0.16); for(const [x,z,a] of [[0.35,0.4,0.6],[-0.4,-0.2,-1.2],[0.2,-1.1,0.3],[-0.3,-1.25,2.1]]) GV.add(P,'cylL',W,x,0.04,z,0.03,0.55,0.03,PI/2,a,0);
  const geo=mergeGeometries(P,false); P.forEach(g=>g.dispose()); const N=150; const im=new THREE.InstancedMesh(geo,GV.material(),N); const rnd=mulberry32(2525); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0;
  const spots=g8Spots((x,z)=>z>HOZ+360); for(let i=0;i<N*3&&k<N&&spots.length;i++){ const s=spots[(rnd()*spots.length)|0]; if(Math.hypot(s[0]-RANGE.camp.x,s[2]-RANGE.camp.z)<25) continue; const sc=0.85+rnd()*0.3; m.compose(new THREE.Vector3(s[0],gfxGroundY(s[0],s[2])-0.02,s[2]),q.setFromEuler(new THREE.Euler((rnd()-0.5)*0.15,rnd()*6.3,(rnd()-0.5)*0.15)),new THREE.Vector3(sc,sc,sc)); im.setMatrixAt(k++,m); }
  im.count=0; G25.maxBones=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G25.bones=im; }
function g25Tick(dt){ if(!G25.bones) return; G25.t=(G25.t||0)-dt; if(G25.t<0){ G25.t=1; const y=curDate().getFullYear(); const n={1870:0,1871:5,1872:30,1873:80,1874:120,1875:90,1876:50,1877:25}[y]??(y<1870?0:15); G25.bones.count=Math.min(G25.maxBones,n); G25.bones.visible=n>0&&(GFX.place==='range'); }
  // a running herd raises dust
  if(GFX.place==='range'&&typeof RANGE!=='undefined'&&RANGE.herd&&RANGE.herd.an){ const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&(typeof WINTER==='undefined'||WINTER.cover<0.1); if(!dry) return; G25.acc=(G25.acc||0)+dt; if(G25.acc<0.08) return; G25.acc=0; const an=RANGE.herd.an;
    for(let j=0;j<24;j++){ const A=an[(Math.random()*an.length)|0]; if(!A||A.dead||!(A.v>4)) continue; g14Emit(G14.dust,A.x,rangeH(A.x,A.z)+0.2,A.z,-Math.sin(A.h)*1.5,0.6,-Math.cos(A.h)*1.5,3.2,2); } } }
gfxPass('range','Pegged hides flesh side up, stampede dust, the bones of the slaughter',g25Build,g25Tick,1);
GFXX.range=G25;
