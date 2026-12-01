/* =================== batching / frames / colliders =================== */
const UNITBOX = new THREE.BoxGeometry(1,1,1).toNonIndexed();
const cylCache=new Map(), sphCache=new Map();
function cylGeo(ratio,seg){ const k=ratio.toFixed(3)+'_'+seg; let g=cylCache.get(k); if(!g){ g=new THREE.CylinderGeometry(ratio,1,1,seg).toNonIndexed(); cylCache.set(k,g);} return g; }
function sphGeo(seg){ let g=sphCache.get(seg); if(!g){ g=new THREE.SphereGeometry(1,seg,Math.max(4,seg*0.6|0)).toNonIndexed(); sphCache.set(seg,g);} return g; }
let BATCH = new Map();
let FR = new THREE.Matrix4(); const FSTACK=[];
const _m=new THREE.Matrix4(), _q=new THREE.Quaternion(), _e=new THREE.Euler(0,0,0,'YXZ'), _p=new V3(), _s=new V3();
function boxUV(g,s){ const p=g.attributes.position.array, n=g.attributes.normal.array, uv=g.attributes.uv.array; for(let i=0,j=0;i<p.length;i+=3,j+=2){ const ax=Math.abs(n[i]),ay=Math.abs(n[i+1]),az=Math.abs(n[i+2]); if(ay>=ax&&ay>=az){uv[j]=p[i]*s;uv[j+1]=p[i+2]*s;} else if(ax>=az){uv[j]=p[i+2]*s;uv[j+1]=p[i+1]*s;} else {uv[j]=p[i]*s;uv[j+1]=p[i+1]*s;} } }
function addGeo(geo, mat, m){ const g=geo.clone(); g.applyMatrix4(m); if(mat.map) boxUV(g, mat.userData.uvs||0.5); let a=BATCH.get(mat); if(!a){a=[];BATCH.set(mat,a);} a.push(g); }
function put(geo, mat, cx,cy,cz, sx,sy,sz, rx=0,ry=0,rz=0){ _e.set(rx,ry,rz,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(cx,cy,cz),_q,_s.set(sx,sy,sz)); _m.premultiply(FR); addGeo(geo,mat,_m); }
function boxC(w,h,d,cx,cy,cz,mat,rx=0,ry=0,rz=0){ put(UNITBOX,mat,cx,cy,cz,w,h,d,rx,ry,rz); }
function box(w,h,d,x,y,z,mat,ry=0){ put(UNITBOX,mat,x,y+h/2,z,w,h,d,0,ry,0); }
function cyl(r,h,x,y,z,mat,seg=10,rt=r){ put(cylGeo(rt/r,seg),mat,x,y+h/2,z,r,h,r); }
function cylC(r,len,cx,cy,cz,mat,rx=0,ry=0,rz=0,seg=10,rt=r){ put(cylGeo(rt/r,seg),mat,cx,cy,cz,r,len,r,rx,ry,rz); }
function sph(r,x,y,z,mat,seg=10,sx=1,sy=1,sz=1){ put(sphGeo(seg),mat,x,y,z,r*sx,r*sy,r*sz); }
function push(x,z,ry=0,y=0){ FSTACK.push(FR); FR=FR.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z)); }
function pop(){ FR=FSTACK.pop(); }
function flush(parent, cast=true, receive=true){ for(const [mat,arr] of BATCH){ const geo=mergeGeometries(arr,false); geo.computeBoundingSphere(); const mesh=new THREE.Mesh(geo,mat); mesh.castShadow=cast&&!mat.userData.noShadow; mesh.receiveShadow=receive; mesh.matrixAutoUpdate=false; parent.add(mesh); } BATCH=new Map(); }
function W(x,z,y=0){ return new V3(x,y,z).applyMatrix4(FR); }
const COLS=[], FLOORS=[];
let COLY=null, FLOORUP=false; // COLY=[y0,y1] in world height limits a collider to one storey; FLOORUP marks upper-storey floors
function col(x0,z0,x1,z1){ const a=W(x0,z0), b=W(x1,z1), c=W(x0,z1), d=W(x1,z0); const o={x0:Math.min(a.x,b.x,c.x,d.x), x1:Math.max(a.x,b.x,c.x,d.x), z0:Math.min(a.z,b.z,c.z,d.z), z1:Math.max(a.z,b.z,c.z,d.z)}; if(COLY){ o.y0=COLY[0]; o.y1=COLY[1]; } COLS.push(o); }
function floorRect(x0,z0,x1,z1,h){ const a=W(x0,z0), b=W(x1,z1); FLOORS.push({x0:Math.min(a.x,b.x),x1:Math.max(a.x,b.x),z0:Math.min(a.z,b.z),z1:Math.max(a.z,b.z),h,up:FLOORUP}); }
function floorH(x,z,y){ let h=terrainH(x,z); const top=y===undefined?null:y+0.55; for(const f of FLOORS){ if(x>=f.x0&&x<=f.x1&&z>=f.z0&&z<=f.z1&&f.h>h){ if(top===null?f.up:f.h>top) continue; h=f.h; } } return h; }
function faceTo(x,z,tx,tz){ return Math.atan2(tx-x, tz-z); }
