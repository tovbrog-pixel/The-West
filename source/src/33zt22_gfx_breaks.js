/* ---- Pass 22, the Smoky Hill breaks: ledges of cream limestone (the Fort Hays member of the Niobrara chalk, the rock
   of the Hays country's bluffs) break out along the slopes; soapweed yucca stands in clumps on the dry hillsides, with
   its tall stalk of creamy bells in late May and June; and eastern red cedars, the one native evergreen of these
   breaks, grow dark in the draws. (Steep ground everywhere now shows bare soil, from pass 8.) ---- */
const G22={yucca:null,stalks:null,cedars:null,ledges:null};
function g22Slope(x,z){ const e=1.5; const a=terrainH(x+e,z)-terrainH(x-e,z), b=terrainH(x,z+e)-terrainH(x,z-e); return Math.hypot(a,b)/(2*e); }
function g22Build(){ const rnd=mulberry32(2222); const inBreaks=(x,z)=>z<-150&&z>-600&&Math.hypot(x-HIDE.x,z-HIDE.z)>14&&!inBuilding(x,z)&&clearAt(x,z);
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
function g22Tick(dt){ if(!G22.stalks) return; const d=seasDoy(); const b=d>=140&&d<=185?clamp(Math.min((d-140)/10,(185-d)/10),0,1):0; const n=Math.floor(G22.stalks.userData.max*b); if(G22.stalks.count!==n) G22.stalks.count=n; G22.stalks.visible=n>0; }
gfxPass('breaks','Limestone ledges, soapweed yucca, red cedars in the draws',g22Build,g22Tick,1);
GFXX.breaks=G22;
